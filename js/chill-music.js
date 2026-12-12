/* =====================================================================
   Heliora — Nhạc nền chill (lo-fi) tự sinh bằng Web Audio (v10)
   - Không dùng file nhạc nào: hợp âm, bass, trống, giai điệu đều được
     tổng hợp trực tiếp trong trình duyệt → không vướng bản quyền, 0 KB tải.
   - 3 "phòng nghe": Chiều hè · Mưa đêm · Thư viện. Có tiếng mưa, tiếng đĩa than.
   - Trình duyệt chặn tự phát nhạc: chỉ phát sau khi học sinh bấm.
     Nếu lần trước đang bật, nhạc tự tiếp tục ở lần chạm đầu tiên trên trang.
   - Lưu lựa chọn ở localStorage 'edu_music'.
   ===================================================================== */
(function () {
  'use strict';
  if (window.EduMusic) return;
  var LS = 'edu_music';
  var pref = { on: false, vol: 0.55, mood: 'chieu', rain: false };
  try { var s = JSON.parse(localStorage.getItem(LS) || '{}'); for (var k in s) pref[k] = s[k]; } catch (e) {}
  function save() { try { localStorage.setItem(LS, JSON.stringify(pref)); } catch (e) {} }

  // ---------------- Bản nhạc ----------------
  // Hợp âm viết bằng số MIDI. Mỗi hợp âm kéo dài 1 ô nhịp (4 phách).
  var MOODS = {
    chieu: { name: 'Chiều hè', emoji: '🌇', bpm: 78, swing: 0.58,
      chords: [[53, 57, 60, 64, 67], [52, 55, 59, 62, 66], [50, 53, 57, 60, 64], [48, 52, 55, 59, 62]], // Fmaj9 Em9 Dm9 Cmaj9
      bass: [41, 40, 38, 36], scale: [72, 74, 76, 79, 81, 84], drums: 1 },
    mua: { name: 'Mưa đêm', emoji: '🌧️', bpm: 70, swing: 0.6,
      chords: [[57, 60, 64, 67, 71], [50, 53, 57, 60, 64], [55, 59, 62, 65, 69], [48, 52, 55, 59, 64]], // Am9 Dm9 G9 Cmaj7
      bass: [45, 38, 43, 36], scale: [69, 72, 74, 76, 79, 81], drums: 0.75, rain: true },
    thuvien: { name: 'Thư viện', emoji: '📚', bpm: 74, swing: 0.55,
      chords: [[51, 55, 58, 62, 65], [48, 51, 55, 58, 62], [53, 56, 60, 63, 67], [46, 50, 53, 56, 60]], // Ebmaj9 Cm9 Fm9 Bb9
      bass: [39, 36, 41, 34], scale: [70, 72, 75, 77, 79, 82], drums: 0.6 }
  };
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  // Ngẫu nhiên có hạt giống → giai điệu lặp lại có chủ đích, nghe như được "viết"
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  var ctx = null, master, music, tape, crackleG, rainG, noiseBuf, timer = null;
  var playing = false, step = 0, nextT = 0, motif = [], bar = 0;

  function makeNoise() {
    var len = ctx.sampleRate * 2, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0), last = 0;
    for (var i = 0; i < len; i++) { var w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } // nhiễu hồng nhẹ
    return b;
  }
  function makeCrackle() {
    var len = ctx.sampleRate * 3, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * 0.012;
      if (Math.random() < 0.00035) { var a = (Math.random() * 0.5 + 0.2) * (Math.random() < 0.5 ? -1 : 1); for (var j = 0; j < 40 && i + j < len; j++) d[i + j] += a * Math.exp(-j / 6); }
    }
    return b;
  }
  function loopSrc(buf, dest) { var s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.connect(dest); s.start(); return s; }

  function init() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.25;
    tape = ctx.createBiquadFilter(); tape.type = 'lowpass'; tape.frequency.value = 4200; tape.Q.value = 0.4;
    music = ctx.createGain(); music.gain.value = 0.9;
    // "wow & flutter": cao độ dao động rất nhẹ như băng cát-xét
    music.connect(tape); tape.connect(comp); comp.connect(master); master.connect(ctx.destination);
    noiseBuf = makeNoise();
    crackleG = ctx.createGain(); crackleG.gain.value = 0.5; crackleG.connect(master); loopSrc(makeCrackle(), crackleG);
    rainG = ctx.createGain(); rainG.gain.value = 0;
    var rf = ctx.createBiquadFilter(); rf.type = 'bandpass'; rf.frequency.value = 1400; rf.Q.value = 0.35;
    var rf2 = ctx.createBiquadFilter(); rf2.type = 'highpass'; rf2.frequency.value = 400;
    rf.connect(rf2); rf2.connect(rainG); rainG.connect(master); loopSrc(noiseBuf, rf);
    return true;
  }

  // ---------------- Nhạc cụ ----------------
  function keys(t, notes, dur, vel) { // Electric piano mềm (sine + tam giác, tremolo)
    var g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 1500; f.Q.value = 0.6;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07 * vel, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.035 * vel, t + 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    var trem = ctx.createOscillator(), tg = ctx.createGain(); trem.frequency.value = 4.2; tg.gain.value = 0.012;
    trem.connect(tg); tg.connect(g.gain);
    g.connect(f); f.connect(music);
    notes.forEach(function (m, i) {
      var d = (i % 2 ? 4 : -4);
      [['sine', 0], ['triangle', d]].forEach(function (o) {
        var osc = ctx.createOscillator(); osc.type = o[0]; osc.frequency.value = hz(m); osc.detune.value = o[1];
        var og = ctx.createGain(); og.gain.value = o[0] === 'sine' ? 0.6 : 0.25;
        osc.connect(og); og.connect(g); osc.start(t + i * 0.012); osc.stop(t + dur + 0.05);
      });
    });
    trem.start(t); trem.stop(t + dur + 0.05);
  }
  function bass(t, m, dur) {
    var o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'triangle'; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = 380;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(music); o.start(t); o.stop(t + dur + 0.05);
  }
  function bell(t, m, vel) { // giai điệu kiểu vibraphone / hộp nhạc
    var o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = hz(m); o2.type = 'sine'; o2.frequency.value = hz(m) * 4.01;
    var g2 = ctx.createGain(); g2.gain.value = 0.08;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05 * vel, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(music);
    o.start(t); o2.start(t); o.stop(t + 1.5); o2.stop(t + 1.5);
  }
  function kick(t, v) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5 * v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(g); g.connect(music); o.start(t); o.stop(t + 0.35);
  }
  function noiseHit(t, type, freq, dur, v) {
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = 0.8;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(music); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.02);
  }

  // ---------------- Bộ lập lịch ----------------
  function newMotif() {
    var M = MOODS[pref.mood], r = rng(7 + bar * 31 + pref.mood.length);
    motif = [];
    for (var i = 0; i < 16; i++) motif.push(r() < 0.22 ? M.scale[Math.floor(r() * M.scale.length)] : 0);
  }
  function schedule() {
    var M = MOODS[pref.mood], spb = 60 / M.bpm, s8 = spb / 2;
    while (nextT < ctx.currentTime + 0.2) {
      var i = step % 8, b = Math.floor(step / 8);
      var t = nextT + (i % 2 ? (M.swing - 0.5) * 2 * s8 * 0.5 : 0);
      var ci = b % 4, D = M.drums;
      if (i === 0) {
        if (b % 8 === 0) { bar = b; newMotif(); }
        keys(t, M.chords[ci], spb * 4.1, 0.9 + Math.random() * 0.15);
        bass(t, M.bass[ci], spb * 1.6);
      }
      if (i === 5) bass(t, M.bass[ci] + (b % 2 ? 7 : 12), spb * 0.9);
      if (D) {
        if (i === 0 || (i === 5 && b % 2)) kick(t, D);
        if (i === 2 || i === 6) noiseHit(t, 'bandpass', 1800, 0.16, 0.09 * D);
        if (i % 2 === 0 || Math.random() < 0.3) noiseHit(t, 'highpass', 7500, 0.035, (i % 2 ? 0.018 : 0.03) * D);
      }
      var mi = (b % 2) * 8 + i, n = motif[mi];
      if (n && (b % 8) > 1) bell(t + (Math.random() - 0.5) * 0.02, n, 0.8 + Math.random() * 0.3);
      nextT += s8; step++;
    }
  }
  function applyAmb() {
    if (!ctx) return;
    var want = (pref.rain || MOODS[pref.mood].rain) ? 0.16 : 0;
    rainG.gain.setTargetAtTime(playing ? want : 0, ctx.currentTime, 0.6);
    crackleG.gain.setTargetAtTime(playing ? 0.55 : 0, ctx.currentTime, 0.4);
  }
  function play() {
    if (!init()) { toast('Trình duyệt này không hỗ trợ phát nhạc.'); return; }
    if (ctx.state === 'suspended') ctx.resume();
    if (playing) return;
    playing = true; step = 0; nextT = ctx.currentTime + 0.08;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(pref.vol * 0.9, ctx.currentTime, 0.8);
    timer = setInterval(schedule, 25); schedule();
    pref.on = true; save(); applyAmb(); ui();
  }
  function pause(keepPref) {
    if (!playing) return;
    playing = false;
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
    clearInterval(timer); timer = null;
    if (!keepPref) { pref.on = false; save(); }
    applyAmb(); ui();
  }
  function setVol(v) { pref.vol = v; save(); if (ctx && playing) master.gain.setTargetAtTime(v * 0.9, ctx.currentTime, 0.1); }
  function setMood(m) { if (!MOODS[m]) return; pref.mood = m; save(); step = 0; if (ctx) nextT = ctx.currentTime + 0.1; newMotif(); applyAmb(); ui(); }

  // ---------------- Giao diện mini player ----------------
  var root, panelOpen = false;
  function toast(msg) { if (window.showToast) try { window.showToast(msg); return; } catch (e) {} console.info(msg); }
  function icon() { return window.EduIcons ? window.EduIcons.svg('music') : '🎧'; }
  function css() {
    var st = document.createElement('style'); st.id = 'eduMusicCss';
    st.textContent = [
      '#eduMusic{position:fixed;left:calc(14px + var(--rail,0px));bottom:calc(14px + var(--botbar,0px));z-index:60;font-family:"Supreme","Be Vietnam Pro",system-ui,sans-serif;color:#2a2342}',
      '#eduMusic .em-pill{display:flex;align-items:center;gap:8px;padding:7px 12px 7px 8px;border-radius:999px;border:1px solid rgba(124,92,255,.25);background:rgba(255,252,246,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 10px 30px -10px rgba(76,52,160,.45);cursor:pointer;font:700 12px/1 inherit;transition:transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .3s}',
      '#eduMusic .em-pill:hover{transform:translateY(-2px) scale(1.03)}#eduMusic .em-pill:active{transform:scale(.95)}',
      '#eduMusic .em-ico{width:26px;height:26px;display:grid;place-items:center;border-radius:50%;background:linear-gradient(135deg,#efeaff,#ffe9f0)}#eduMusic .em-ico svg{width:18px;height:18px}',
      '#eduMusic .em-eq{display:flex;gap:2px;align-items:flex-end;height:12px}#eduMusic .em-eq i{width:3px;height:3px;border-radius:2px;background:#7c5cff;display:block}',
      '#eduMusic.on .em-eq i{animation:emEq 1s ease-in-out infinite}#eduMusic.on .em-eq i:nth-child(2){animation-delay:-.3s;background:#ff7aa2}#eduMusic.on .em-eq i:nth-child(3){animation-delay:-.6s;background:#ffb547}',
      '@keyframes emEq{0%,100%{height:3px}50%{height:12px}}',
      '#eduMusic .em-panel{position:absolute;left:0;bottom:calc(100% + 10px);width:248px;padding:12px;border-radius:20px;background:rgba(255,252,246,.96);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(124,92,255,.22);box-shadow:0 24px 50px -18px rgba(53,34,120,.55);transform-origin:bottom left;transform:scale(.85) translateY(8px);opacity:0;pointer-events:none;transition:transform .45s cubic-bezier(.34,1.56,.64,1),opacity .2s}',
      '#eduMusic.open .em-panel{transform:none;opacity:1;pointer-events:auto}',
      '#eduMusic .em-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}#eduMusic .em-t{font:700 15px/1.1 "Pally","Supreme",system-ui,sans-serif}#eduMusic .em-sub{font-size:11px;color:#7b7194;margin-top:2px}',
      '#eduMusic .em-play{width:42px;height:42px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(135deg,#7c5cff,#ff7aa2);color:#fff;font-size:16px;box-shadow:0 8px 18px -6px rgba(124,92,255,.7);transition:transform .3s cubic-bezier(.34,1.56,.64,1)}#eduMusic .em-play:active{transform:scale(.9)}',
      '#eduMusic .em-moods{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}',
      '#eduMusic .em-mood{border:1px solid rgba(124,92,255,.18);background:#fff;border-radius:12px;padding:7px 2px;font:600 11px/1.2 inherit;cursor:pointer;color:#3b3355;transition:transform .3s cubic-bezier(.34,1.56,.64,1),background .2s}',
      '#eduMusic .em-mood b{display:block;font-size:17px;margin-bottom:2px}#eduMusic .em-mood:hover{transform:translateY(-2px)}#eduMusic .em-mood.sel{background:#efeaff;border-color:#7c5cff;color:#4b2fd6}',
      '#eduMusic .em-row{display:flex;align-items:center;gap:8px;font-size:11.5px;color:#5b5275;margin-top:6px}#eduMusic input[type=range]{flex:1;accent-color:#7c5cff}',
      '#eduMusic .em-note{font-size:10px;color:#9a91b2;margin-top:8px;line-height:1.35}',
      'html[data-theme="dark"] #eduMusic{color:#ece8ff}html[data-theme="dark"] #eduMusic .em-pill,html[data-theme="dark"] #eduMusic .em-panel{background:rgba(30,26,58,.92);border-color:rgba(196,181,253,.25)}',
      'html[data-theme="dark"] #eduMusic .em-mood{background:#2a2550;color:#ece8ff;border-color:rgba(196,181,253,.2)}html[data-theme="dark"] #eduMusic .em-mood.sel{background:#3d3480}html[data-theme="dark"] #eduMusic .em-ico{background:#3a3270}',
      'body.in-exam #eduMusic .em-lbl{display:none}',
      '@media (max-width:640px){#eduMusic{left:10px;bottom:calc(10px + var(--botbar,0px))}#eduMusic .em-lbl{display:none}}',
      '@media print{#eduMusic{display:none}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function mount() {
    if (document.getElementById('eduMusic') || !document.body) return;
    css();
    root = document.createElement('div'); root.id = 'eduMusic';
    root.innerHTML =
      '<div class="em-panel" role="dialog" aria-label="Nhạc nền học bài">' +
        '<div class="em-h"><div><div class="em-t">Nhạc học bài</div><div class="em-sub" id="emSub"></div></div>' +
        '<button type="button" class="em-play" id="emPlay" aria-label="Phát/Tạm dừng">▶</button></div>' +
        '<div class="em-moods">' + Object.keys(MOODS).map(function (k) { return '<button type="button" class="em-mood" data-mood="' + k + '"><b>' + MOODS[k].emoji + '</b>' + MOODS[k].name + '</button>'; }).join('') + '</div>' +
        '<div class="em-row"><span>Âm lượng</span><input type="range" id="emVol" min="0" max="1" step="0.01"></div>' +
        '<label class="em-row"><input type="checkbox" id="emRain"> Thêm tiếng mưa rơi</label>' +
        '<div class="em-note">Nhạc lo-fi được máy tự sáng tác ngay trên trình duyệt (không dùng nhạc có bản quyền).</div>' +
      '</div>' +
      '<button type="button" class="em-pill" id="emPill" aria-label="Mở nhạc nền học bài"><span class="em-ico">' + icon() + '</span><span class="em-lbl">Lo-fi</span><span class="em-eq"><i></i><i></i><i></i></span></button>';
    document.body.appendChild(root);
    var $ = function (id) { return document.getElementById(id); };
    $('emPill').onclick = function (e) { e.stopPropagation(); panelOpen = !panelOpen; root.classList.toggle('open', panelOpen); };
    $('emPlay').onclick = function () { playing ? pause() : play(); };
    $('emVol').value = pref.vol; $('emVol').oninput = function () { setVol(+this.value); };
    $('emRain').checked = !!pref.rain; $('emRain').onchange = function () { pref.rain = this.checked; save(); applyAmb(); };
    root.querySelectorAll('[data-mood]').forEach(function (b) { b.onclick = function () { setMood(b.dataset.mood); if (!playing) play(); }; });
    document.addEventListener('click', function (e) { if (panelOpen && !root.contains(e.target)) { panelOpen = false; root.classList.remove('open'); } });
    ui();
    // Tiếp tục nhạc ở lần chạm đầu tiên nếu lần trước đang bật
    if (pref.on) {
      var resume = function (e) {
        if (root.contains(e.target)) return cleanup();
        cleanup(); play();
      };
      var cleanup = function () { document.removeEventListener('pointerdown', resume, true); document.removeEventListener('keydown', resume, true); };
      document.addEventListener('pointerdown', resume, true); document.addEventListener('keydown', resume, true);
    }
  }
  function ui() {
    if (!root) return;
    root.classList.toggle('on', playing);
    var p = document.getElementById('emPlay'); if (p) p.textContent = playing ? '❚❚' : '▶';
    var sub = document.getElementById('emSub'); if (sub) sub.textContent = (playing ? 'Đang phát · ' : (pref.on ? 'Chạm bất kì để tiếp tục · ' : 'Đang tắt · ')) + MOODS[pref.mood].name;
    root.querySelectorAll('[data-mood]').forEach(function (b) { b.classList.toggle('sel', b.dataset.mood === pref.mood); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  window.EduMusic = { play: play, pause: pause, setMood: setMood, setVolume: setVol, get playing() { return playing; } };
})();
