/* =====================================================================
 *  app.js — Casio fx-580VN X & fx-880BTG / PLUS Photo-Accurate Controller
 *  Bao gồm: VPAM templates thông minh, HOME theo mạch kiến thức PLUS,
 *  QR Code ISO-18004 thật, Bảng tuần hoàn 118 nguyên tố, Tuần hoàn 0,(abc)
 * ===================================================================== */
(function () {
  'use strict';
  var Core = window.CalcCore, TOK = Core.TOK, Modes = window.CalcModes;
  var $ = function (id) { return document.getElementById(id); };
  var calcEl = $('calc'), inputEl = $('input'), resultEl = $('result'), statusEl = $('status');
  var screenEl = $('screen'), panelEl = $('panel'), overlayEl = $('overlay'), keysEl = $('keys');
  var modelNameEl = $('modelName'), modelSwitchEl = $('modelSwitch');
  var LS_KEY = 'mt580x_v1';

  // ------------------------------------------------------------------
  // Cài đặt & bộ nhớ
  // ------------------------------------------------------------------
  var DEF_S = {
    model: '580', angle: 'D', fmt: 'Norm1', n: 2, exact: true,
    cplx: 'abi', mixed: false, freq: false, tableG: true, radix: 10,
    decComma: true, theme: 'modern'
  };
  var S = JSON.parse(JSON.stringify(DEF_S));
  var M = {
    vars: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, x: 0, y: 0, z: 0, M: 0 },
    ans: 0, preans: 0, mats: {}, vcts: {}, modes: {}, mode: 'calc'
  };

  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (d) {
        if (d.S) for (var k in d.S) S[k] = d.S[k];
        if (d.M) for (var k2 in d.M) M[k2] = d.M[k2];
      }
      if (S.model !== '580' && S.model !== '880') S.model = '580';
    } catch (e) { /* bỏ qua */ }
  }
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(LS_KEY, JSON.stringify({ S: S, M: M })); } catch (e) { /* bỏ qua */ }
    }, 150);
  }
  load();

  function toCx(v) { if (v instanceof Core.Cx) return v; if (v && typeof v === 'object') return Core.cx(v.re, v.im); return Core.cx(+v || 0); }
  function fromCx(z) { return z.im ? { re: z.re, im: z.im } : z.re; }

  // ------------------------------------------------------------------
  // Trạng thái
  // ------------------------------------------------------------------
  var st = {
    mode: M.mode || 'calc', tokens: [], cur: 0, view: 'edit',
    result: null, lastTokens: null, decimal: false, eng: null, dms: false, polar: null,
    factView: false, recView: false, mixedView: S.mixed,
    err: null, errPos: 0, shift: false, alpha: false, sto: false, overwrite: false, note: '',
    hist: [], hIdx: -1, prompt: null, overlay: null, ovIdx: -1, homeView: 'grid'
  };

  var MODES_ALL = [
    ['calc', 'P.tính thường', 'Calculate', 'alg'],
    ['stat', 'Thống kê', 'Stats / Ghép nhóm', 'prob'],
    ['dist', 'Phân phối', 'Dist / Bayes PLUS', 'prob'],
    ['sheet', 'Bảng tính', 'Spreadsheet', 'func'],
    ['table', 'Bảng giá trị', 'f(x), g(x) Table', 'func'],
    ['eqn', 'Phương trình', 'Equation / Hệ PT', 'alg'],
    ['ineq', 'Bất PT', 'Inequality', 'alg'],
    ['cplx', 'Số phức', 'Complex', 'func'],
    ['base', 'Cơ số N', 'Base-N', 'alg'],
    ['matrix', 'Ma trận', 'Matrix', 'geo'],
    ['vector', 'Vectơ', 'Vector', 'geo'],
    ['ratio', 'Tỉ lệ', 'Ratio', 'alg'],
    ['verify', 'Kiểm tra Đ/S', 'Verify True/False', 'alg'],
    ['mathbox', 'Math Box', 'Xúc xắc / Đ.tròn ĐV', 'prob'],
    ['geom', 'Hình học PLUS', 'Tam giác / Oxyz', 'geo'],
    ['__ptable', 'Bảng tuần hoàn', '118 Nguyên tố Hóa', 'tool']
  ];
  var MODE_ICON = {
    calc: '×÷', cplx: 'a+bi', base: 'HEX', matrix: '[▦]',
    vector: '<span style="position:relative;display:inline-block;font-style:italic;padding-top:3px">v<span style="position:absolute;top:-4px;left:-1px;font-size:9px;font-style:normal">→</span></span>',
    stat: 'x̄σ', dist: '∿', sheet: '▤', table: 'f(x)', eqn: 'XY=0', ineq: '≥', ratio: 'A:B',
    verify: '✓✗', mathbox: '⚅', geom: '△₃D', __ptable: 'H₂O'
  };
  var PANEL_MODES = { stat: 1, dist: 1, sheet: 1, table: 1, eqn: 1, ineq: 1, ratio: 1, verify: 1, geom: 1, mathbox: 1 };

  function availableModes() {
    return S.model === '880' ? MODES_ALL : MODES_ALL.filter(function (m) {
      return m[0] !== 'mathbox' && m[0] !== 'geom';
    });
  }

  function ctx(extra) {
    var vars = {};
    for (var k in M.vars) vars[k] = toCx(M.vars[k]);
    var c = {
      settings: S, angle: S.angle, complex: st.mode === 'cplx', base: st.mode === 'base',
      vars: vars, ans: toCx(M.ans), preans: toCx(M.preans), mats: M.mats, vcts: M.vcts, over: {}
    };
    if (extra) for (var e in extra) c[e] = extra[e];
    return c;
  }

  // ------------------------------------------------------------------
  // BỐ CỤC BÀN PHÍM CHÍNH XÁC THEO ẢNH 2 MÁY THẬT
  // ------------------------------------------------------------------
  var K = function (m, s, a, extra) {
    var o = { m: m, s: s, a: a };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  };
  var BX = '<i class="kbx"></i>', BXS = '<i class="kbx s"></i>';
  var I_HOME = '<svg class="kw-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2.5 7.5L8 2.8l5.5 4.7V13.5h-4v-3.8h-3v3.8h-4z"/></svg>';
  var I_SET = '<svg class="kw-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="2.5" y1="4.5" x2="13.5" y2="4.5"/><line x1="2.5" y1="8" x2="13.5" y2="8"/><line x1="2.5" y1="11.5" x2="13.5" y2="11.5"/><circle cx="5.5" cy="4.5" r="1.4" fill="currentColor"/><circle cx="10.5" cy="8" r="1.4" fill="currentColor"/><circle cx="6.5" cy="11.5" r="1.4" fill="currentColor"/></svg>';
  var I_BOOK = '<svg class="kw-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 3.2h4.2a1.3 1.3 0 011.3 1.3v8.3H3.2a.7.7 0 01-.7-.7V3.2zm11 0H9.3A1.3 1.3 0 008 4.5v8.3h4.8a.7.7 0 00.7-.7V3.2z"/></svg>';
  var I_VAR = '<svg class="kw-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="3" width="11" height="10" rx="2"/><path d="M6 6l4 4m0-4l-4 4"/></svg>';
  var I_FMT = '<svg class="kw-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7a5 5 0 018.8-2.3M13 9a5 5 0 01-8.8 2.3"/><path d="M12.2 2.4v2.6H9.6M3.8 13.6V11h2.6"/></svg>';

  // --- CASIO fx-580VN X (khớp ảnh 1: nút tròn bạc, DEL/AC xanh dương, numpad trắng) ---
  var WINGS_580_L = [
    K(['SHIFT', 'c:shift'], ['SHIFT', 'c:shift'], null, { cls: 'k-shift' }),
    K(['ALPHA', 'c:alpha'], null, ['ALPHA', 'c:alpha'], { cls: 'k-alpha' })
  ];
  var WINGS_580_R = [
    K(['MENU', 'c:menu'], ['SETUP', 'c:setup'], null, { cls: 'k-menu' }),
    K(['ON', 'c:ac'], ['OFF', 'c:off'], null, { cls: 'k-menu' })
  ];
  var ROWS_FN_580 = [
    [
      K(['OPTN', 'c:optn'], null, null),
      K(['CALC', 'c:calc'], ['SOLVE', 'c:solve'], ['=', 'i:eq']),
      K(['∫<sub>' + BXS + '</sub><sup>' + BXS + '</sup>', 'i:f_integ'], ['d/dx', 'i:f_deriv'], [':', 'i:colon']),
      K(['x', 'i:var_x'], ['Σ', 'i:f_sum'], ['Π', 'i:f_prod']),
      K(['x<sup>−1</sup>', 'i:inv'], ['x!', 'i:fact'], null, { b: ['C', 'i:hC'], bLabel: 'C' }),
      K(['|' + BX + '|', 'i:f_abs'], ['Int', 'i:f_int'], null)
    ],
    [
      K(['<span class="kfr"><i></i><i></i></span>', 'i:f_frac'], ['÷R', 'i:divr'], null),
      K(['√' + BX, 'i:f_sqrt'], ['∛' + BX, 'i:f_cbrt'], null),
      K(['x<sup>2</sup>', 'i:sq'], ['x<sup>3</sup>', 'i:cube'], null, { b: ['DEC', 'c:radix10'], bLabel: 'DEC' }),
      K(['x<sup>' + BXS + '</sup>', 'i:pow'], ['<sup>' + BXS + '</sup>√' + BX, 'i:xroot'], null, { b: ['HEX', 'c:radix16'], bLabel: 'HEX' }),
      K(['log<sub>' + BXS + '</sub>' + BXS, 'i:f_log'], ['10<sup>' + BXS + '</sup>', 'i:f_pow10'], null, { b: ['BIN', 'c:radix2'], bLabel: 'BIN' }),
      K(['ln', 'i:f_ln'], ['e<sup>' + BXS + '</sup>', 'i:f_exp'], null, { b: ['OCT', 'c:radix8'], bLabel: 'OCT' })
    ],
    [
      K(['(−)', 'i:sub'], ['∠', 'i:angle'], ['A', 'i:var_A'], { b: ['A', 'i:hA'], bLabel: 'A' }),
      K(['° ′ ″', 'c:dms'], ['FACT', 'c:fact'], ['B', 'i:var_B'], { b: ['B', 'i:hB'], bLabel: 'B' }),
      K(['hyp', 'c:hyp'], ['DRG▸', 'c:drg'], ['C', 'i:var_C']),
      K(['sin', 'i:f_sin'], ['sin⁻¹', 'i:f_asin'], ['D', 'i:var_D'], { b: ['D', 'i:hD'], bLabel: 'D' }),
      K(['cos', 'i:f_cos'], ['cos⁻¹', 'i:f_acos'], ['E', 'i:var_E'], { b: ['E', 'i:hE'], bLabel: 'E' }),
      K(['tan', 'i:f_tan'], ['tan⁻¹', 'i:f_atan'], ['F', 'i:var_F'], { b: ['F', 'i:hF'], bLabel: 'F' })
    ],
    [
      K(['STO', 'c:sto'], ['RCL', 'c:rcl'], null),
      K(['ENG', 'c:eng'], ['←', 'c:engl'], null, { x: ['i', 'i:i'], xLabel: 'i' }),
      K(['(', 'i:lp'], ['%', 'i:pct'], null),
      K([')', 'i:rp'], [',', 'i:comma'], ['y', 'i:var_y']),
      K(['S⇔D', 'c:sd'], ['a<sup>b</sup>⁄<sub>c</sub>⇔<sup>d</sup>⁄<sub>c</sub>', 'c:mixed'], ['z', 'i:var_z']),
      K(['M+', 'c:mplus'], ['M−', 'c:mminus'], ['M', 'i:var_M'])
    ]
  ];
  var ROWS_NUM_580 = [
    [
      K(['7', 'i:7'], ['CONST', 'c:const']),
      K(['8', 'i:8'], ['CONV', 'c:conv']),
      K(['9', 'i:9'], ['RESET', 'c:reset']),
      K(['DEL', 'c:del'], ['INS', 'c:ins'], null, { cls: 'k-del' }),
      K(['AC', 'c:ac'], ['OFF', 'c:off'], null, { cls: 'k-del' })
    ],
    [
      K(['4', 'i:4'], ['GCD', 'i:f_gcd']),
      K(['5', 'i:5'], ['LCM', 'i:f_lcm']),
      K(['6', 'i:6'], ['Intg', 'i:f_intg']),
      K(['×', 'i:mul'], ['nPr', 'i:npr']),
      K(['÷', 'i:div'], ['nCr', 'i:ncr'])
    ],
    [
      K(['1', 'i:1'], ['Rnd', 'i:f_rnd']),
      K(['2', 'i:2'], ['RanInt', 'i:f_ranint']),
      K(['3', 'i:3'], ['Ran#', 'i:ran']),
      K(['+', 'i:add'], ['Pol', 'i:f_pol']),
      K(['−', 'i:sub'], ['Rec', 'i:f_rec'])
    ],
    [
      K(['0', 'i:0'], ['<', 'i:lt'], ['>', 'i:gt']),
      K(['.', 'i:.'], ['≤', 'i:le'], ['≥', 'i:ge']),
      K(['×10<sup>x</sup>', 'i:E'], ['π', 'i:pi'], ['e', 'i:e']),
      K(['Ans', 'i:ans'], ['PreAns', 'i:preans'], ['≠', 'i:ne']),
      K(['=', 'c:eq'], ['≈', 'c:approx'], ['QR', 'c:qr'], { cls: 'k-eq' })
    ]
  ];

  // --- CASIO fx-880BTG (khớp 100% ảnh 2!) ---
  var WINGS_880_L = [
    K(['ON', 'c:ac'], ['OFF', 'c:off'], null),
    K([I_HOME + 'HOME', 'c:menu'], null, null),
    K([I_SET + 'SETTING', 'c:setup'], ['RESET', 'c:reset'], null),
    K(['↩', 'c:back'], null, null)
  ];
  var BAR_880 = [
    K(['⬆', 'c:shift'], null, null, { cls: 'k-shift' }),
    K([I_VAR + 'VAR', 'c:vars'], ['RCL', 'c:rcl'], null),
    K(['𝑓(𝑥)', 'c:fxmenu'], ['SOLVE', 'c:solve'], null),
    K([I_BOOK + 'CAT', 'c:catalog'], null, null),
    K(['•••', 'c:tools'], ['P.Table', 'c:ptable'], null)
  ];
  var ROWS_FN_880 = [
    [
      K(['𝑥', 'i:var_x'], ['QR', 'c:qr'], null),
      K(['<span class="kfr"><i></i><i></i></span>', 'i:f_frac'], ['÷R', 'i:divr'], null),
      K(['√' + BX, 'i:f_sqrt'], ['<sup>' + BXS + '</sup>√' + BX, 'i:xroot'], null),
      K([BX + '<sup>' + BXS + '</sup>', 'i:pow'], ['e<sup>' + BXS + '</sup>', 'i:f_exp'], null, { b: ['HEX', 'c:radix16'], bLabel: 'HEX' }),
      K([BX + '<sup>2</sup>', 'i:sq'], ['10<sup>' + BXS + '</sup>', 'i:f_pow10'], null, { b: ['DEC', 'c:radix10'], bLabel: 'DEC' }),
      K(['log<sub>' + BXS + '</sub>' + BXS, 'i:f_log'], ['ln', 'i:f_ln'], null, { b: ['BIN', 'c:radix2'], bLabel: 'BIN' })
    ],
    [
      K(['Ans', 'i:ans'], ['PreAns', 'c:preans'], null, { b: ['OCT', 'c:radix8'], bLabel: 'OCT' }),
      K(['sin', 'i:f_sin'], ['sin⁻¹', 'i:f_asin'], null),
      K(['cos', 'i:f_cos'], ['cos⁻¹', 'i:f_acos'], null),
      K(['tan', 'i:f_tan'], ['tan⁻¹', 'i:f_atan'], null),
      K(['(', 'i:lp'], ['|' + BX + '|', 'i:f_abs'], null),
      K([')', 'i:rp'], [',', 'i:comma'], null)
    ]
  ];
  var ROWS_NUM_880 = [
    [
      K(['7', 'i:7'], ['π', 'i:pi'], ['CONST', 'c:const']),
      K(['8', 'i:8'], ['i', 'i:i'], ['CONV', 'c:conv']),
      K(['9', 'i:9'], ['∠', 'i:angle']),
      K(['⌫', 'c:del'], ['INS', 'c:ins'], null, { cls: 'k-del' }),
      K(['AC', 'c:ac'], ['OFF', 'c:off'], null, { cls: 'k-del' })
    ],
    [
      K(['4', 'i:4'], ['A', 'i:var_A'], null, { b: ['A', 'i:hA'], bLabel: 'A' }),
      K(['5', 'i:5'], ['B', 'i:var_B'], null, { b: ['B', 'i:hB'], bLabel: 'B' }),
      K(['6', 'i:6'], ['C', 'i:var_C'], null, { b: ['C', 'i:hC'], bLabel: 'C' }),
      K(['×', 'i:mul'], ['∫', 'i:f_integ']),
      K(['÷', 'i:div'], ['d/dx', 'i:f_deriv'])
    ],
    [
      K(['1', 'i:1'], ['D', 'i:var_D'], null, { b: ['D', 'i:hD'], bLabel: 'D' }),
      K(['2', 'i:2'], ['E', 'i:var_E'], null, { b: ['E', 'i:hE'], bLabel: 'E' }),
      K(['3', 'i:3'], ['F', 'i:var_F'], null, { b: ['F', 'i:hF'], bLabel: 'F' }),
      K(['+', 'i:add'], ['° ′ ″', 'c:dms']),
      K(['−', 'i:sub'], ['(−)', 'i:sub'])
    ],
    [
      K(['0', 'i:0'], ['x', 'i:var_x'], null),
      K(['.', 'i:.'], ['y', 'i:var_y'], null),
      K(['×10<sup>x</sup>', 'i:E'], ['z', 'i:var_z'], null),
      K([I_FMT + ' FORMAT', 'c:format'], ['aᵇ⁄c', 'c:mixed'], null, { cls: 'k-fmt' }),
      K(['EXE', 'c:eq'], ['≈', 'c:approx'], null, { cls: 'k-exe' })
    ]
  ];

  var KEYMAP = {};
  function lbl(s) {
    if (S.decComma) { if (s === '.') return ','; if (s === ',') return ';'; }
    return s;
  }
  function keyHtml(k, id) {
    KEYMAP[id] = k;
    var top = '<span class="kl">' + (k.s ? '<span class="ls">' + lbl(k.s[0]) + '</span>' : '') + (k.a ? '<span class="la">' + k.a[0] + '</span>' : '') + '</span>';
    var extra = '';
    if (k.bLabel) extra += '<span class="lb">' + k.bLabel + '</span>';
    if (k.xLabel) extra += '<span class="lx">' + k.xLabel + '</span>';
    return '<div class="kw ' + (k.cls || '') + '">' + top + '<button type="button" class="key" data-key="' + id + '">' + lbl(k.m[0]) + extra + '</button></div>';
  }
  function buildKeys() {
    KEYMAP = {};
    var is880 = S.model === '880';
    KEYMAP['d_up'] = { m: ['▲', 'c:up'] };
    KEYMAP['d_down'] = { m: ['▼', 'c:down'] };
    KEYMAP['d_left'] = { m: ['◀', 'c:left'] };
    KEYMAP['d_right'] = { m: ['▶', 'c:right'] };
    KEYMAP['d_ok'] = { m: [is880 ? 'OK' : '↻', 'c:ok'] };
    KEYMAP['pg_up'] = { m: ['︽', 'c:pgup'] };
    KEYMAP['pg_down'] = { m: ['︾', 'c:pgdown'] };

    var h = '';
    if (!is880) {
      h += '<div class="top-580"><div class="wing-2">';
      WINGS_580_L.forEach(function (k, i) { h += keyHtml(k, 'wl' + i); });
      h += '</div><div class="dpad">' +
        '<button type="button" class="dp-btn dp-up" data-key="d_up" title="Lên">▲</button>' +
        '<button type="button" class="dp-btn dp-left" data-key="d_left" title="Trái">◀</button>' +
        '<button type="button" class="dp-ok" data-key="d_ok" title="Thực thi">↻</button>' +
        '<button type="button" class="dp-btn dp-right" data-key="d_right" title="Phải">▶</button>' +
        '<button type="button" class="dp-btn dp-down" data-key="d_down" title="Xuống">▼</button>' +
        '</div><div class="wing-2">';
      WINGS_580_R.forEach(function (k, i) { h += keyHtml(k, 'wr' + i); });
      h += '</div></div><div class="row-fn">';
      ROWS_FN_580.forEach(function (r, ri) { r.forEach(function (k, i) { h += keyHtml(k, 'f' + ri + '_' + i); }); });
      h += '</div><div class="row-num">';
      ROWS_NUM_580.forEach(function (r, ri) { r.forEach(function (k, i) { h += keyHtml(k, 'n' + ri + '_' + i); }); });
      h += '</div>';
    } else {
      h += '<div class="top-880"><div class="wing-880-l">';
      WINGS_880_L.forEach(function (k, i) { h += keyHtml(k, 'wl' + i); });
      h += '</div><div class="dpad">' +
        '<button type="button" class="dp-btn dp-up" data-key="d_up" title="Lên">▲</button>' +
        '<button type="button" class="dp-btn dp-left" data-key="d_left" title="Trái">◀</button>' +
        '<button type="button" class="dp-ok" data-key="d_ok" title="OK / Chọn">OK</button>' +
        '<button type="button" class="dp-btn dp-right" data-key="d_right" title="Phải">▶</button>' +
        '<button type="button" class="dp-btn dp-down" data-key="d_down" title="Xuống">▼</button>' +
        '</div><div class="page-rocker">' +
        '<button type="button" class="pg-btn" data-key="pg_up" title="Trang trước">︽</button>' +
        '<button type="button" class="pg-btn" data-key="pg_down" title="Trang sau">︾</button>' +
        '</div></div><div class="bar-880">';
      BAR_880.forEach(function (k, i) { h += keyHtml(k, 'b' + i); });
      h += '</div><div class="row-fn">';
      ROWS_FN_880.forEach(function (r, ri) { r.forEach(function (k, i) { h += keyHtml(k, 'f' + ri + '_' + i); }); });
      h += '</div><div class="row-num">';
      ROWS_NUM_880.forEach(function (r, ri) { r.forEach(function (k, i) { h += keyHtml(k, 'n' + ri + '_' + i); }); });
      h += '</div>';
    }
    keysEl.innerHTML = h;
  }

  // ------------------------------------------------------------------
  // Ô nhập đang focus (Bảng / Trình soạn thảo)
  // ------------------------------------------------------------------
  function targetInput() {
    var el = document.activeElement;
    return (el && el.classList && el.classList.contains('kp') && calcEl.contains(el) && el.offsetParent !== null) ? el : null;
  }
  function insertText(el, text) {
    var s = el.selectionStart == null ? el.value.length : el.selectionStart, e = el.selectionEnd == null ? s : el.selectionEnd;
    el.value = el.value.slice(0, s) + text + el.value.slice(e);
    var p = s + text.length;
    try { el.setSelectionRange(p, p); } catch (er) { /* */ }
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function routeToInput(el, act) {
    var kind = act.slice(0, 2), name = act.slice(2);
    if (kind === 'i:') {
      var t = TOK[name] ? TOK[name].t.trim() : '';
      if (name === 'f_frac' || name === 'frac') t = '/';
      if (name === 'f_log') t = 'log(';
      if (name === 'E') t = 'ᴇ';
      if (name === 'sub') t = '-';
      if (name === 'dms') t = '°';
      if (S.decComma && name === '.') t = ',';
      if (S.decComma && name === 'comma') t = ';';
      insertText(el, t);
      return true;
    }
    var s = el.selectionStart || 0;
    switch (name) {
      case 'del': {
        var e = el.selectionEnd || s;
        if (e > s) { el.value = el.value.slice(0, s) + el.value.slice(e); el.setSelectionRange(s, s); }
        else if (s > 0) { el.value = el.value.slice(0, s - 1) + el.value.slice(s); el.setSelectionRange(s - 1, s - 1); }
        el.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      }
      case 'ac': el.value = ''; el.dispatchEvent(new Event('input', { bubbles: true })); return true;
      case 'left': el.setSelectionRange(Math.max(0, s - 1), Math.max(0, s - 1)); return true;
      case 'right': el.setSelectionRange(Math.min(el.value.length, s + 1), Math.min(el.value.length, s + 1)); return true;
      case 'up': case 'down': {
        var scope = el.closest('.overlay') || el.closest('.panel');
        var list = Array.prototype.slice.call(scope.querySelectorAll('input.kp')).filter(function (x) { return x.offsetParent !== null; });
        var i = list.indexOf(el), cols = el.closest('tr') ? el.closest('tr').querySelectorAll('input.kp').length : 1;
        var j = name === 'up' ? i - cols : i + cols;
        if (list[j]) list[j].focus();
        return true;
      }
      case 'eq': case 'approx': case 'ok': {
        var ev = new CustomEvent('kpenter', { bubbles: true, cancelable: true });
        var notCancelled = el.dispatchEvent(ev);
        if (notCancelled) {
          var form = el.closest('.pform') || el.closest('.overlay') || el.closest('.panel');
          var btn = form && form.querySelector('.primary');
          if (btn) btn.click();
        }
        return true;
      }
      case 'eng': if (st.mode === 'cplx') { insertText(el, 'i'); } return true;
      case 'dms': insertText(el, '°'); return true;
    }
    return false;
  }

  // ------------------------------------------------------------------
  // Khung mẫu thông minh VPAM
  // ------------------------------------------------------------------
  var TMPLS = {
    f_log: { toks: ['f_log', 'comma', 'rp'], cur: 1 },
    f_integ: { toks: ['f_integ', 'comma', 'comma', 'rp'], cur: 1 },
    f_deriv: { toks: ['f_deriv', 'comma', 'rp'], cur: 1 },
    f_sum: { toks: ['f_sum', 'comma', 'comma', 'rp'], cur: 1 },
    f_prod: { toks: ['f_prod', 'comma', 'comma', 'rp'], cur: 1 },
    pow: { toks: ['pow', 'rp'], cur: 1 },
    xroot: { toks: ['xroot', 'rp'], cur: 1 },
    f_sqrt: { toks: ['f_sqrt', 'rp'], cur: 1 },
    f_cbrt: { toks: ['f_cbrt', 'rp'], cur: 1 },
    f_abs: { toks: ['f_abs', 'rp'], cur: 1 },
    f_pow10: { toks: ['f_pow10', 'rp'], cur: 1 },
    f_exp: { toks: ['f_exp', 'rp'], cur: 1 }
  };
  var BOX_OPEN = {
    f_frac: 1, f_log: 1, f_integ: 1, f_deriv: 1, f_sum: 1, f_prod: 1,
    pow: 1, xroot: 1, f_sqrt: 1, f_cbrt: 1, f_abs: 1, f_pow10: 1, f_exp: 1
  };
  function isGroupOpener(t) {
    if (!t) return false;
    if (t === 'lp') return true;
    var tk = TOK[t];
    return !!(tk && (tk.k === 'fn' || tk.k === 'powk'));
  }

  function prevAtomStart(toks, cur) {
    var j = cur - 1;
    if (j < 0) return -1;
    while (j >= 0 && TOK[toks[j]] && TOK[toks[j]].k === 'post') j--;
    if (j < 0) return -1;
    var t = toks[j], tk = TOK[t];
    if (t === 'rp') {
      var dep = 1; j--;
      while (j >= 0 && dep > 0) {
        if (toks[j] === 'rp') dep++;
        else if (isGroupOpener(toks[j])) dep--;
        if (dep > 0) j--;
      }
      if (j < 0) return -1;
      if ((toks[j] === 'pow' || toks[j] === 'xroot') && j > 0) {
        var b = prevAtomStart(toks, j);
        return b >= 0 ? b : j;
      }
      return j;
    }
    if (tk && tk.k === 'd') {
      while (j > 0) {
        var prv = toks[j - 1], ptk = TOK[prv];
        if (ptk && ptk.k === 'd') { j--; continue; }
        if ((prv === 'sub' || prv === 'add') && j >= 2 && toks[j - 2] === 'E') { j -= 2; continue; }
        break;
      }
      if (j > 0 && TOK[toks[j - 1]] && TOK[toks[j - 1]].k === 'bp') j--;
      return j;
    }
    if (tk && tk.k === 'v') return j;
    return -1;
  }

  function insertFracBox() {
    if (st.view === 'error') { st.view = 'edit'; st.err = null; st.tokens = []; st.cur = 0; }
    if (st.view === 'result') {
      var r = st.result, pre = 'ans';
      if (r && r.t === 'mat') pre = 'matAns'; else if (r && r.t === 'vec') pre = 'vctAns';
      if (r && r.t !== 'bool' && r.t !== 'solve') {
        st.tokens = ['f_frac', pre, 'comma', 'rp']; st.cur = 3;
      } else { st.tokens = ['f_frac', 'comma', 'rp']; st.cur = 1; }
      st.view = 'edit'; st.note = ''; return;
    }
    if (st.tokens.length >= 195) return;
    var a0 = prevAtomStart(st.tokens, st.cur);
    if (a0 >= 0) {
      var atom = st.tokens.slice(a0, st.cur);
      if (atom.length >= 2 && atom[0] === 'lp' && atom[atom.length - 1] === 'rp') {
        var dep = 0, wraps = true;
        for (var i = 0; i < atom.length - 1; i++) {
          if (isGroupOpener(atom[i])) dep++; else if (atom[i] === 'rp') dep--;
          if (dep === 0) { wraps = false; break; }
        }
        if (wraps) atom = atom.slice(1, -1);
      }
      var rep = ['f_frac'].concat(atom).concat(['comma', 'rp']);
      Array.prototype.splice.apply(st.tokens, [a0, st.cur - a0].concat(rep));
      st.cur = a0 + 1 + atom.length + 1;
    } else {
      st.tokens.splice(st.cur, 0, 'f_frac', 'comma', 'rp');
      st.cur = st.cur + 1;
    }
  }

  function findEnclosingGroup(toks, cur) {
    var stack = [];
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i];
      if (isGroupOpener(t)) stack.push({ open: i, t: t, commas: [] });
      else if (t === 'comma' && stack.length) stack[stack.length - 1].commas.push(i);
      else if (t === 'rp' && stack.length) {
        var top = stack.pop();
        if (cur > top.open && cur <= i) { top.close = i; return top; }
      }
    }
    for (var s = stack.length - 1; s >= 0; s--) {
      if (cur > stack[s].open) { stack[s].close = toks.length; return stack[s]; }
    }
    return null;
  }

  function templateNav(down) {
    var g = findEnclosingGroup(st.tokens, st.cur);
    if (g && (g.t === 'f_frac' || g.t === 'f_log' || g.t === 'f_deriv' || g.t === 'f_integ' || g.t === 'f_sum' || g.t === 'f_prod') && g.commas.length >= 1) {
      var slots = [g.open + 1].concat(g.commas.map(function (c) { return c + 1; }));
      var curSlot = 0;
      for (var i = 0; i < g.commas.length; i++) if (st.cur > g.commas[i]) curSlot = i + 1;
      if (g.t === 'f_frac' || g.t === 'f_log' || g.t === 'f_deriv') {
        if (down && curSlot === 0) { st.cur = slots[1]; return true; }
        if (!down && curSlot === 1) { st.cur = slots[0]; return true; }
      } else if (slots.length >= 3) {
        if (down && curSlot !== 1) { st.cur = slots[1]; return true; }
        if (!down && curSlot !== 2) { st.cur = slots[2]; return true; }
      }
    }
    return fracNav(down);
  }

  function smartDelete() {
    if (st.overwrite && st.cur < st.tokens.length) { st.tokens.splice(st.cur, 1); return; }
    if (st.cur <= 0) return;
    var prev = st.tokens[st.cur - 1];
    if (prev === 'comma' || (prev === 'rp' && isBoxCloseAt(st.cur - 1))) {
      var g = findGroupByToken(st.tokens, st.cur - 1);
      if (g && isTemplateEmpty(st.tokens, g.open, g.close)) {
        st.tokens.splice(g.open, g.close - g.open + 1);
        st.cur = g.open;
        return;
      }
      st.cur--; return;
    }
    if (BOX_OPEN[prev]) {
      var g2 = findGroupByToken(st.tokens, st.cur - 1);
      if (g2 && isTemplateEmpty(st.tokens, g2.open, g2.close)) {
        st.tokens.splice(g2.open, g2.close - g2.open + 1);
        st.cur = g2.open;
        return;
      }
    }
    st.tokens.splice(st.cur - 1, 1);
    st.cur--;
  }
  function findGroupByToken(toks, pos) {
    var stack = [];
    for (var i = 0; i < toks.length; i++) {
      if (isGroupOpener(toks[i])) stack.push({ open: i, close: toks.length - 1 });
      else if (toks[i] === 'rp' && stack.length) {
        var top = stack.pop(); top.close = i;
        if (pos >= top.open && pos <= top.close && (pos === top.open || pos === top.close || toks[pos] === 'comma')) return top;
      }
    }
    return stack.length ? stack[stack.length - 1] : null;
  }
  function isBoxCloseAt(pos) {
    var dep = 1, j = pos - 1;
    while (j >= 0 && dep > 0) {
      if (st.tokens[j] === 'rp') dep++;
      else if (isGroupOpener(st.tokens[j])) dep--;
      if (dep > 0) j--;
    }
    return j >= 0 && !!BOX_OPEN[st.tokens[j]];
  }
  function isTemplateEmpty(toks, lo, hi) {
    for (var i = lo + 1; i < hi; i++) if (toks[i] !== 'comma' && toks[i] !== 'rp') return false;
    return true;
  }

  // ------------------------------------------------------------------
  // Xử lý phím bấm
  // ------------------------------------------------------------------
  function press(id) {
    var k = KEYMAP[id];
    if (!k) return;
    var def = k.m;
    if (st.shift && k.s) def = k.s;
    else if (st.alpha && k.a) def = k.a;
    else if (st.mode === 'base' && k.b) def = k.b;
    else if (st.mode === 'cplx' && k.x) def = k.x;
    var act = def[1];

    if (act !== 'c:shift' && act !== 'c:alpha') { st.shift = false; st.alpha = false; }

    if (st.sto && act !== 'c:shift' && act !== 'c:alpha') {
      var vn = null;
      if (k.a && /^i:var_/.test(k.a[1])) vn = k.a[1].slice(6);
      else if (k.s && /^i:var_/.test(k.s[1])) vn = k.s[1].slice(6);
      else if (/^i:var_/.test(k.m[1])) vn = k.m[1].slice(6);
      st.sto = false;
      if (vn) { doStore(vn); render(); return; }
      if (act === 'c:ac' || act === 'c:back') { render(); return; }
    }

    var el = targetInput();
    if (el && act !== 'c:shift' && act !== 'c:alpha' && !/^c:(menu|setup|optn|catalog|tools|format|vars|fxmenu|const|conv|ptable|qr|hyp|drg|reset|off|back|pgup|pgdown)$/.test(act)) {
      if (routeToInput(el, act)) { render(); return; }
    }

    if (st.overlay && act !== 'c:shift' && act !== 'c:alpha') {
      if (overlayKey(act)) { render(); return; }
    }

    if (PANEL_MODES[st.mode] && !st.overlay) {
      if (act.indexOf('i:') === 0 || /^c:(eq|ok|del|left|right|up|down)$/.test(act)) {
        var first = panelEl.querySelector('input.kp');
        if (first) { first.focus(); if (act.indexOf('i:') === 0 || act === 'c:eq' || act === 'c:ok') routeToInput(first, act); }
        render(); return;
      }
    }

    if (st.prompt && (st.prompt.kind === 'calcDone' || st.prompt.kind === 'solveDone')) {
      if (act === 'c:eq' || act === 'c:ok' || (act === 'c:calc' && st.prompt.kind === 'calcDone') || (act === 'c:solve' && st.prompt.kind === 'solveDone')) {
        var saved = st.prompt.saved, kind = st.prompt.kind;
        st.prompt = null; st.tokens = saved.slice(); st.cur = st.tokens.length; st.view = 'edit';
        if (kind === 'calcDone') startCalc(); else startSolve();
        render(); return;
      }
      st.prompt = null;
    }

    if (act.indexOf('i:') === 0) insert(act.slice(2));
    else cmd(act.slice(2));
    render();
  }

  var CONT = {
    add: 1, sub: 1, mul: 1, div: 1, pow: 1, sq: 1, cube: 1, inv: 1, fact: 1, pct: 1,
    frac: 1, f_frac: 1, npr: 1, ncr: 1, divr: 1, dot: 1, xroot: 1, and: 1, or: 1, xor: 1, xnor: 1,
    toPolar: 1, toRect: 1, unitD: 1, unitR: 1, unitG: 1
  };
  function insert(id) {
    if (id === 'f_frac') { insertFracBox(); return; }
    if (!TOK[id]) return;
    if (st.view === 'error') { st.view = 'edit'; st.err = null; st.tokens = []; st.cur = 0; }
    if (st.view === 'result') {
      var r = st.result, pre = 'ans';
      if (r && r.t === 'mat') pre = 'matAns'; else if (r && r.t === 'vec') pre = 'vctAns';
      var cont = (CONT[id] || /^cv\d+[fr]$/.test(id)) && r && r.t !== 'bool' && r.t !== 'solve';
      st.tokens = cont ? [pre] : [];
      st.cur = st.tokens.length; st.view = 'edit'; st.note = '';
    }
    if (st.tokens.length >= 195) return;
    if (id === 'frac' && st.view !== 'prompt') {
      var pv = st.tokens[st.cur - 1], pk = pv && TOK[pv] ? TOK[pv].k : null;
      var atomEnd = pv && (pk === 'd' || pk === 'v' || pk === 'post' || pv === 'rp');
      if (!atomEnd) { st.tokens.splice(st.cur, 0, 'frac'); return; }
    }
    var tp = TMPLS[id];
    if (tp && !st.overwrite) {
      Array.prototype.splice.apply(st.tokens, [st.cur, 0].concat(tp.toks));
      st.cur += tp.cur;
      return;
    }
    if (st.overwrite && st.cur < st.tokens.length && st.view !== 'prompt') st.tokens[st.cur] = id;
    else st.tokens.splice(st.cur, 0, id);
    st.cur++;
  }

  function toEdit(atStart) {
    if (st.view === 'result' || st.view === 'error') {
      var pos = st.view === 'error' ? st.errPos : null;
      st.tokens = (st.lastTokens || st.tokens).slice();
      st.view = 'edit';
      st.cur = pos !== null ? Math.min(pos, st.tokens.length) : (atStart ? 0 : st.tokens.length);
      st.err = null;
      return true;
    }
    return false;
  }

  function cmd(c) {
    switch (c) {
      case 'shift': st.shift = !st.shift; st.alpha = false; return;
      case 'alpha': st.alpha = !st.alpha; st.shift = false; return;
      case 'ac':
        st.tokens = []; st.cur = 0; st.view = 'edit'; st.err = null; st.prompt = null; st.sto = false; st.note = ''; st.hIdx = -1;
        closeOverlay(); return;
      case 'back':
        if (st.overlay) { closeOverlay(); return; }
        if (st.prompt) { st.prompt = null; st.view = 'edit'; st.tokens = (st.lastTokens || []).slice(); st.cur = st.tokens.length; return; }
        if (st.view === 'result' || st.view === 'error') { toEdit(false); return; }
        if (st.mode !== 'calc') { openMenu(); return; }
        return;
      case 'off': st.tokens = []; st.cur = 0; st.view = 'edit'; st.prompt = null; st.note = ''; closeOverlay(); return;
      case 'left':
        if (toEdit(false)) return;
        st.cur = st.cur > 0 ? st.cur - 1 : st.tokens.length; return;
      case 'right':
        if (toEdit(true)) return;
        st.cur = st.cur < st.tokens.length ? st.cur + 1 : 0; return;
      case 'up': case 'down':
        if (st.view === 'edit' && st.tokens.length && templateNav(c === 'down')) return;
        history(c === 'up' ? -1 : 1); return;
      case 'pgup': case 'pgdown': {
        var b = overlayEl && !overlayEl.hidden ? overlayEl.querySelector('.ov-body') : (panelEl && !panelEl.hidden ? panelEl.querySelector('.pbox') : null);
        if (b) b.scrollTop += c === 'pgup' ? -140 : 140;
        else history(c === 'pgup' ? -1 : 1);
        return;
      }
      case 'del':
        if (toEdit(false)) return;
        smartDelete(); return;
      case 'ins': st.overwrite = !st.overwrite; return;
      case 'eq': case 'ok':
        if (st.view === 'prompt') promptEnter(); else evaluate({}); return;
      case 'approx': if (st.view === 'prompt') promptEnter(); else evaluate({ decimal: true }); return;
      case 'calc': startCalc(); return;
      case 'solve': startSolve(); return;
      case 'sto':
        if (st.view === 'edit' && st.tokens.length) { if (!evaluate({ silentHist: false })) return; }
        if (S.model === '880') { openVarManager('store'); return; }
        st.sto = true; return;
      case 'rcl': openRcl(); return;
      case 'mplus': case 'mminus': memAdd(c === 'mplus' ? 1 : -1); return;
      case 'sd':
        if (st.view === 'result') { st.decimal = !st.decimal; st.eng = null; st.factView = false; st.recView = false; }
        else if (st.view === 'edit' && st.tokens.length) evaluate({});
        return;
      case 'mixed': if (st.view === 'result') { st.decimal = false; st.factView = false; st.recView = false; st.mixedView = !st.mixedView; } return;
      case 'eng':
        if (st.view === 'result' && isRealResult()) { st.recView = false; st.eng = st.eng === null ? 0 : st.eng - 1; }
        return;
      case 'engl':
        if (st.view === 'result' && isRealResult()) { st.recView = false; st.eng = st.eng === null ? 0 : st.eng + 1; }
        return;
      case 'dms':
        if (st.view === 'result' && isRealResult()) { st.dms = !st.dms; return; }
        insert('dms'); return;
      case 'fact':
        if (st.view === 'result' && isRealResult()) {
          var x = st.result.re;
          if (!Number.isInteger(x) || x < 2 || x >= 1e10) { showError({ type: Core.ERR.MATH }); return; }
          st.factView = !st.factView; st.recView = false;
        }
        return;
      case 'radix10': case 'radix16': case 'radix2': case 'radix8':
        S.radix = +c.slice(5); save();
        if (st.view === 'result' && st.result instanceof Core.Cx) {
          var txt = Core.formatBase(st.result.re, S.radix).replace('−', '-');
          var tk = [];
          txt.split('').forEach(function (ch) { tk.push(ch === '-' ? 'sub' : (/[A-F]/.test(ch) ? 'h' + ch : ch)); });
          st.lastTokens = tk; st.tokens = tk.slice(); st.cur = tk.length;
        }
        return;
      case 'menu': openMenu(); return;
      case 'setup': openSetup(); return;
      case 'optn': openOptn(); return;
      case 'catalog': openCatalog(); return;
      case 'tools': openTools(); return;
      case 'format': openFormat(); return;
      case 'vars': openVarManager('insert'); return;
      case 'fxmenu': openFxMenu(); return;
      case 'const': openConst(); return;
      case 'conv': openConv(); return;
      case 'ptable': openPeriodicTable(''); return;
      case 'qr': openQR(); return;
      case 'hyp': openList('Hyperbolic', [['sinh(', 'i:f_sinh'], ['cosh(', 'i:f_cosh'], ['tanh(', 'i:f_tanh'], ['sinh⁻¹(', 'i:f_asinh'], ['cosh⁻¹(', 'i:f_acosh'], ['tanh⁻¹(', 'i:f_atanh']]); return;
      case 'drg': openList('Đơn vị góc', [['° (độ)', 'i:unitD'], ['ʳ (radian)', 'i:unitR'], ['ᵍ (grad)', 'i:unitG']]); return;
      case 'reset': openReset(); return;
    }
  }

  var STOP_NAV = { add: 1, sub: 1, mul: 1, div: 1, eq: 1, lt: 1, gt: 1, le: 1, ge: 1, ne: 1, comma: 1, colon: 1 };
  function fracNav(down) {
    var j;
    if (down) {
      for (j = st.cur; j < st.tokens.length && !STOP_NAV[st.tokens[j]]; j++) if (st.tokens[j] === 'frac') { st.cur = j + 1; return true; }
    } else {
      for (j = st.cur - 1; j >= 0 && !STOP_NAV[st.tokens[j]]; j--) if (st.tokens[j] === 'frac') { st.cur = j; return true; }
    }
    return false;
  }
  function isRealResult() { return st.result instanceof Core.Cx && st.result.im === 0; }

  // ------------------------------------------------------------------
  // Tính toán
  // ------------------------------------------------------------------
  function parseTokens(toks) { return Core.parse(toks, { base: st.mode === 'base', radix: S.radix }); }
  function isPureDmsAst(n) {
    if (!n) return false;
    if (n.k === 'num') return !!n.dms;
    if (n.k === 'neg') return isPureDmsAst(n.a);
    if (n.k === 'bin' && (n.op === 'add' || n.op === 'sub')) return isPureDmsAst(n.a) || isPureDmsAst(n.b);
    return false;
  }

  function evaluate(o) {
    o = o || {};
    var toks = (st.view === 'result' && st.lastTokens) ? st.lastTokens : st.tokens;
    if (!toks.length) return false;
    try {
      var ast = parseTokens(toks), polar = null, root2 = ast;
      if (root2.k === 'post' && root2.op === 'toPolar') polar = true;
      if (root2.k === 'post' && root2.op === 'toRect') polar = false;
      var autoDms = S.angle === 'D' && st.mode === 'calc' && isPureDmsAst(ast);
      var v = Core.evaluate(ast, ctx());
      commit(v, toks, { decimal: !!o.decimal, polar: polar, dms: autoDms });
      return true;
    } catch (e) { showError(e); return false; }
  }

  function commit(v, toks, o) {
    if (v instanceof Core.Cx) { M.preans = M.ans; M.ans = fromCx(v); }
    else if (v && v.t === 'pair') { M.vars.x = v.vals[0]; M.vars.y = v.vals[1]; M.preans = M.ans; M.ans = v.vals[0]; }
    else if (v && v.t === 'divr') { M.preans = M.ans; M.ans = v.q; }
    else if (v && v.t === 'mat') M.mats.Ans = v.m;
    else if (v && v.t === 'vec') M.vcts.Ans = v.v;
    st.result = v; st.lastTokens = toks.slice(); st.tokens = toks.slice(); st.cur = toks.length;
    st.view = 'result'; st.err = null; st.note = '';
    st.decimal = !!o.decimal; st.eng = null; st.dms = !!o.dms; st.polar = o.polar;
    st.factView = false; st.recView = false; st.mixedView = S.mixed;
    if (!o.noHist) {
      st.hist.push({ tokens: toks.slice(), value: v, mode: st.mode });
      if (st.hist.length > 40) st.hist.shift();
    }
    st.hIdx = -1;
    save();
  }

  function showError(e) {
    if (!(e instanceof Core.CalcError) && !(e && e.type)) { console.error(e); e = { type: Core.ERR.MATH }; }
    st.view = 'error'; st.err = e.type; st.errPos = e.pos != null ? e.pos : st.tokens.length;
    if (st.prompt && st.prompt.saved) { st.lastTokens = st.prompt.saved.slice(); st.errPos = st.lastTokens.length; }
    else st.lastTokens = st.tokens.slice();
    st.prompt = null;
  }

  function history(dir) {
    var list = st.hist.filter(function (h) { return h.mode === st.mode; });
    if (!list.length) return;
    if (st.hIdx < 0) st.hIdx = dir < 0 ? list.length - 1 : 0;
    else st.hIdx = Math.max(0, Math.min(list.length - 1, st.hIdx + dir));
    var h = list[st.hIdx];
    st.tokens = h.tokens.slice(); st.lastTokens = h.tokens.slice(); st.cur = st.tokens.length;
    st.result = h.value; st.view = 'result'; st.decimal = false; st.eng = null; st.dms = false; st.factView = false; st.recView = false; st.err = null; st.prompt = null;
  }

  function doStore(name) {
    var v = toCx(M.ans);
    if (st.view !== 'result') { st.result = v; st.lastTokens = ['ans']; st.tokens = ['ans']; }
    M.vars[name] = fromCx(v);
    st.view = 'result'; st.note = 'Ans → ' + name; save();
  }

  function memAdd(sign) {
    if (st.view === 'edit' && st.tokens.length) { if (!evaluate({})) return; }
    var v = toCx(M.ans), m = toCx(M.vars.M);
    try {
      var r = sign > 0 ? Core.Cm.add(m, v) : Core.Cm.sub(m, v);
      M.vars.M = fromCx(Core.cx(Core.r15(r.re), Core.r15(r.im)));
      if (st.view !== 'result') { st.result = v; st.view = 'result'; st.lastTokens = ['ans']; }
      st.note = sign > 0 ? 'M+' : 'M−';
      save();
    } catch (e) { showError(e); }
  }

  // --- CALC & SOLVE ---
  function startCalc() {
    var toks = (st.view === 'result' && st.lastTokens) ? st.lastTokens : st.tokens;
    if (!toks.length) return;
    var ast;
    try { ast = parseTokens(toks); } catch (e) { showError(e); return; }
    var assignVar = null, body = ast;
    if (ast.k === 'cmp' && ast.op === 'eq' && ast.a.k === 'val' && TOK[ast.a.id].varName) { assignVar = TOK[ast.a.id].varName; body = ast.b; }
    var vars = Core.varsIn(body);
    st.prompt = { kind: 'calc', saved: toks.slice(), body: body, assignVar: assignVar, vars: vars, idx: 0 };
    if (!vars.length) { finishCalc(); return; }
    beginEntry();
  }
  function beginEntry() { st.tokens = []; st.cur = 0; st.view = 'prompt'; st.err = null; }
  function promptEnter() {
    var P = st.prompt;
    if (!P) return;
    var name = P.vars[P.idx];
    if (st.tokens.length) {
      try {
        var v = Core.evaluate(parseTokens(st.tokens), ctx());
        if (!(v instanceof Core.Cx)) throw new Core.CalcError(Core.ERR.SYN);
        M.vars[name] = fromCx(v);
      } catch (e) { showError(e); return; }
    }
    P.idx++;
    if (P.idx < P.vars.length) { beginEntry(); return; }
    if (P.kind === 'calc') finishCalc(); else finishSolve();
  }
  function finishCalc() {
    var P = st.prompt;
    try {
      var v = Core.evaluate(P.body, ctx());
      if (P.assignVar) { if (!(v instanceof Core.Cx)) throw new Core.CalcError(Core.ERR.SYN); M.vars[P.assignVar] = fromCx(v); }
      st.prompt = null;
      commit(v, P.saved, {});
      st.note = P.assignVar ? P.assignVar + ' =' : '';
      st.prompt = { kind: 'calcDone', saved: P.saved };
    } catch (e) { showError(e); }
  }
  function startSolve() {
    if (st.mode !== 'calc') { showError({ type: Core.ERR.SYN }); return; }
    var toks = (st.view === 'result' && st.lastTokens) ? st.lastTokens : st.tokens;
    if (!toks.length) return;
    var ast;
    try { ast = parseTokens(toks); } catch (e) { showError(e); return; }
    var g;
    if (ast.k === 'cmp') { if (ast.op !== 'eq') { showError({ type: Core.ERR.SYN }); return; } g = { k: 'bin', op: 'sub', a: ast.a, b: ast.b }; }
    else g = ast;
    var vars = Core.varsIn(g);
    if (!vars.length) { showError({ type: Core.ERR.SYN }); return; }
    var sv = vars.indexOf('x') >= 0 ? 'x' : vars[0];
    var others = vars.filter(function (v) { return v !== sv; });
    st.prompt = { kind: 'solve', saved: toks.slice(), g: g, sv: sv, vars: others.concat([sv]), idx: 0, guessIdx: others.length };
    beginEntry();
  }
  function finishSolve() {
    var P = st.prompt;
    try {
      var c0 = ctx();
      var f = function (t) { var c = ctx({ over: {} }); c.over[P.sv] = Core.cx(t); return Core.real(Core.evaluate(P.g, c)); };
      var x0 = Core.real(c0.vars[P.sv]);
      var r = Core.solve(f, x0);
      M.vars[P.sv] = r.x;
      st.result = { t: 'solve', name: P.sv, x: r.x, lr: r.lr };
      st.lastTokens = P.saved.slice(); st.tokens = P.saved.slice(); st.cur = st.tokens.length;
      st.view = 'result'; st.decimal = false; st.eng = null; st.dms = false; st.factView = false; st.recView = false;
      st.prompt = { kind: 'solveDone', saved: P.saved };
      save();
    } catch (e) {
      if (e && e.type === undefined && e.message === "Can't Solve") e = { type: "Can't Solve" };
      showError(e);
    }
  }

  // ------------------------------------------------------------------
  // Hiển thị tự nhiên VPAM
  // ------------------------------------------------------------------
  var DIGIT_RE = /^([0-9.E]|h[A-F])$/;
  function dch(t) {
    if (t === '.') return S.decComma ? ',' : '.';
    if (t === 'comma') return S.decComma ? ';' : ',';
    return null;
  }
  function tokText(id) {
    var d = dch(id);
    if (d !== null) return d;
    var t = TOK[id] ? TOK[id].t : '?';
    return Core.esc(t);
  }
  var OPCLS = { add: 1, sub: 1, mul: 1, div: 1, eq: 1, lt: 1, gt: 1, le: 1, ge: 1, ne: 1, npr: 1, ncr: 1, divr: 1, dot: 1, angle: 1, and: 1, or: 1, xor: 1, xnor: 1 };
  var CUR_HTML = function () { return '<span class="cur' + (st.overwrite ? ' ow' : '') + '"></span>'; };
  var PH = '<span class="ph"></span>';

  function renderTokens(toks, cur, showCur) {
    var html;
    try { html = renderMath(toks, cur, showCur); }
    catch (e) { html = renderLinear(toks, cur, showCur); }
    return '<span class="expr">' + html + '</span>';
  }
  function renderLinear(toks, cur, showCur) {
    var h = '';
    for (var i = 0; i <= toks.length; i++) {
      if (showCur && i === cur) h += CUR_HTML();
      if (i < toks.length) h += '<span class="t">' + tokText(toks[i]) + '</span>';
    }
    return h;
  }
  function renderMath(toks, cur, showCur) {
    var L = toks.slice();
    if (showCur) L.splice(cur, 0, '__CUR');
    var i = 0;
    function seq(inGroup) {
      var out = [];
      while (i < L.length) {
        var t = L[i];
        if (t === 'rp') { i++; if (inGroup) return { items: out, closed: true }; out.push({ k: 'tok', t: t }); continue; }
        var tk = TOK[t];
        if (t === 'lp' || (tk && (tk.k === 'fn' || tk.k === 'powk'))) { i++; var g = seq(true); out.push({ k: 'grp', t: t, items: g.items, closed: g.closed }); continue; }
        out.push(t === '__CUR' ? { k: 'cur' } : { k: 'tok', t: t });
        i++;
      }
      return { items: out, closed: false };
    }
    return renderSeq(seq(false).items);
  }
  function content(items) {
    if (!items || !items.length) return PH;
    if (items.length === 1 && items[0].k === 'cur') return '<span class="phc">' + CUR_HTML() + '</span>';
    return renderSeq(items);
  }
  function splitComma(items) {
    var parts = [[]];
    items.forEach(function (n) { if (n.k === 'tok' && n.t === 'comma') parts.push([]); else parts[parts.length - 1].push(n); });
    return parts;
  }
  function closer(g) { return g.closed ? ')' : '<span class="ghost">)</span>'; }

  function renderGroup(g) {
    var f = g.t, items = g.items;
    if (f === 'lp') return '(' + content(items) + closer(g);
    if (f === 'f_sqrt') return '<span class="rad"><span class="rs">√</span><span class="ri">' + content(items) + '</span></span>';
    if (f === 'f_cbrt') return '<span class="rad"><sup class="ridx">3</sup><span class="rs">√</span><span class="ri">' + content(items) + '</span></span>';
    if (f === 'f_abs') return '<span class="absv">' + content(items) + '</span>';
    if (f === 'f_pow10') return '10<sup>' + content(items) + '</sup>';
    if (f === 'f_exp') return 'e<sup>' + content(items) + '</sup>';
    if (f === 'pow') return '<sup>' + content(items) + '</sup>';
    var parts = splitComma(items);
    if (f === 'f_frac') return '<span class="fr"><span class="fn">' + content(parts[0]) + '</span><span class="fd">' + content(parts[1]) + '</span></span>';
    if (f === 'f_integ') return '<span class="bigop"><span class="bo-sup">' + content(parts[2]) + '</span><span class="bo-sym int">∫</span><span class="bo-sub">' + content(parts[1]) + '</span></span>(' + content(parts[0]) + ')<span class="dx">dx</span>';
    if (f === 'f_sum' || f === 'f_prod') return '<span class="bigop"><span class="bo-sup">' + content(parts[2]) + '</span><span class="bo-sym">' + (f === 'f_sum' ? 'Σ' : 'Π') + '</span><span class="bo-sub">x=' + content(parts[1]) + '</span></span>(' + content(parts[0]) + ')';
    if (f === 'f_deriv') return '<span class="fr sm"><span class="fn">d</span><span class="fd">dx</span></span>(' + content(parts[0]) + ')<span class="evalbar">|<sub>x=' + content(parts[1]) + '</sub></span>';
    if (f === 'f_log') return parts.length >= 2 ? 'log<sub>' + content(parts[0]) + '</sub>(' + content(parts[1]) + closer(g) : '<span class="fname">log</span>(' + content(parts[0]) + closer(g);
    if (f === 'f_log10') return '<span class="fname">log</span>(' + content(parts[0]) + closer(g);
    var name = Core.esc(TOK[f].t.replace(/\($/, ''));
    var inner = parts.map(function (p) { return content(p); }).join('<span class="sep">' + tokText('comma') + '</span>');
    return '<span class="fname">' + name + '</span>(' + inner + closer(g);
  }

  function renderSeq(items) {
    var E = [], j = 0;
    while (j < items.length) {
      var n = items[j];
      if (n.k === 'tok' && DIGIT_RE.test(n.t)) {
        var run = [];
        while (j < items.length) {
          var m = items[j];
          if (m.k === 'tok' && DIGIT_RE.test(m.t)) { run.push(m); j++; continue; }
          if (m.k === 'tok' && (m.t === 'sub' || m.t === 'add') && run.length && run[run.length - 1].t === 'E') { run.push(m); j++; continue; }
          if (m.k === 'cur' && j + 1 < items.length && items[j + 1].k === 'tok' && DIGIT_RE.test(items[j + 1].t)) { run.push(m); j++; continue; }
          break;
        }
        E.push({ atom: true, html: numHtml(run) });
        continue;
      }
      if (n.k === 'grp' && n.t === 'pow') {
        var prev = E.length && E[E.length - 1].atom ? E.pop().html : PH;
        E.push({ atom: true, html: prev + renderGroup(n) });
        j++; continue;
      }
      if (n.k === 'grp' && n.t === 'xroot') {
        var idx = E.length && E[E.length - 1].atom ? E.pop().html : PH;
        E.push({ atom: true, html: '<span class="rad"><sup class="ridx">' + idx + '</sup><span class="rs">√</span><span class="ri">' + content(n.items) + '</span></span>' });
        j++; continue;
      }
      if (n.k === 'grp') { E.push({ atom: true, html: renderGroup(n) }); j++; continue; }
      if (n.k === 'cur') { E.push({ cur: true, html: CUR_HTML() }); j++; continue; }
      var tk = TOK[n.t];
      if (tk && tk.k === 'post') {
        var ptxt = n.t === 'sq' ? '<sup>2</sup>' : n.t === 'cube' ? '<sup>3</sup>' : n.t === 'inv' ? '<sup>−1</sup>' : tokText(n.t);
        if (E.length && E[E.length - 1].atom) E[E.length - 1].html += ptxt;
        else E.push({ atom: true, html: ptxt });
        j++; continue;
      }
      if (tk && (tk.k === 'v' || tk.k === 'pre')) { E.push({ atom: true, html: '<span class="var">' + tokText(n.t) + '</span>' }); j++; continue; }
      if (n.t === 'frac') { E.push({ frac: true }); j++; continue; }
      E.push({ html: OPCLS[n.t] ? '<span class="op">' + tokText(n.t) + '</span>' : tokText(n.t) });
      j++;
    }
    for (var k = 0; k < E.length; k++) {
      if (!E[k].frac) continue;
      var numH = '', from = k, to = k;
      if (k > 0 && E[k - 1].cur) { numH = E[k - 1].html; from = k - 1; if (k > 1 && E[k - 2].atom) { numH = E[k - 2].html + numH; from = k - 2; } }
      else if (k > 0 && E[k - 1].atom) { numH = E[k - 1].html; from = k - 1; }
      var denH = '';
      if (k + 1 < E.length && E[k + 1].cur) { denH = E[k + 1].html; to = k + 1; if (k + 2 < E.length && E[k + 2].atom) { denH += E[k + 2].html; to = k + 2; } }
      else if (k + 1 < E.length && E[k + 1].atom) { denH = E[k + 1].html; to = k + 1; }
      if (numH === CUR_HTML()) numH = '<span class="phc">' + numH + '</span>';
      if (denH === CUR_HTML()) denH = '<span class="phc">' + denH + '</span>';
      var fr = '<span class="fr"><span class="fn">' + (numH || PH) + '</span><span class="fd">' + (denH || PH) + '</span></span>';
      E.splice(from, to - from + 1, { atom: true, html: fr });
      k = from;
    }
    return E.map(function (e) { return e.html; }).join('');
  }
  function numHtml(run) {
    var h = '', sup = false;
    run.forEach(function (m) {
      if (m.k === 'cur') { h += CUR_HTML(); return; }
      if (m.t === 'E') { h += '<span class="x10">×10</span><sup>'; sup = true; return; }
      h += m.t === 'sub' ? '−' : m.t === 'add' ? '+' : tokText(m.t);
    });
    if (sup) h += (/<sup>$/.test(h) ? PH : '') + '</sup>';
    return h;
  }
  function sOpts() { var o = {}; for (var k in S) o[k] = S[k]; o.mixed = st.mixedView; return o; }

  function resultHtml() {
    var v = st.result, s = sOpts();
    if (!v) return '';
    if (v.t === 'solve') {
      return '<div class="solve-res"><div>' + v.name + ' = <b>' + Core.fmtReal(v.x, s, { decimal: st.decimal }) + '</b></div><div class="lr">L−R = ' + Core.fmtDecimal(v.lr, s) + '</div></div>';
    }
    if (st.mode === 'base' && v instanceof Core.Cx) {
      var main = Core.formatBase(v.re, S.radix);
      var all = [['DEC', 10], ['HEX', 16], ['BIN', 2], ['OCT', 8]].map(function (b) { return '<span>' + b[0] + ' ' + Core.formatBase(v.re, b[1]) + '</span>'; }).join('');
      return '<div class="bres">' + main + '</div><div class="ball">' + all + '</div>';
    }
    if (st.factView && isRealResult()) {
      var f = Core.factorize(v.re);
      if (f) return '<span class="res-flow">' + f.map(function (p) { return p[0] + (p[1] > 1 ? '<sup>' + p[1] + '</sup>' : ''); }).join('×') + '</span>';
    }
    var formatted = Core.format(v, s, { decimal: st.decimal || S.exact === false, recurring: st.recView, eng: st.eng, dms: st.dms, polar: st.polar === null ? undefined : st.polar });
    return (v && (v.t === 'mat' || v.t === 'pair' || v.t === 'divr')) ? formatted : '<span class="res-flow">' + formatted + '</span>';
  }

  function renderStatus() {
    var b = [];
    if (st.shift) b.push('<span class="st-pill st-s">S</span>');
    if (st.alpha && S.model === '580') b.push('<span class="st-pill st-a">A</span>');
    if (st.sto) b.push('<span class="st-pill st-sto">STO</span>');
    var mv = toCx(M.vars.M); if (mv.re || mv.im) b.push('<span class="st-pill">M</span>');
    if (st.mode === 'base') b.push('<span class="st-pill">' + { 10: 'Dec', 16: 'Hex', 2: 'Bin', 8: 'Oct' }[S.radix] + '</span>');
    else b.push('<span class="st-pill">' + { D: 'D', R: 'R', G: 'G' }[S.angle] + '</span>');
    if (S.fmt === 'Fix') b.push('<span class="st-pill">FIX</span>');
    if (S.fmt === 'Sci') b.push('<span class="st-pill">SCI</span>');
    if (st.mode === 'cplx') b.push('<span class="st-pill">CMPLX</span><span class="st-pill">' + (S.cplx === 'polar' ? 'r∠θ' : 'a+bi') + '</span>');
    var modeInd = { stat: 'STAT', dist: 'STAT', matrix: 'MAT', vector: 'VCT', eqn: 'EQN', table: 'TABLE' }[st.mode];
    if (modeInd) b.push('<span class="st-pill">' + modeInd + '</span>');
    if (st.overwrite) b.push('<span class="st-pill">OVR</span>');
    if (st.dms) b.push('<span class="st-pill">DMS</span>');
    if (st.recView) b.push('<span class="st-pill">0,(x)</span>');
    b.push('<span class="st-pill">' + ((S.exact && !st.decimal) ? 'Math▲' : 'Dec▼') + '</span>');
    var mname = MODES_ALL.filter(function (m) { return m[0] === st.mode; })[0] || MODES_ALL[0];
    statusEl.innerHTML = '<span class="st-l">' + b.join('') + '</span><span class="st-r">' + (S.model === '880' ? '880•' : '') + mname[1] + '</span>';
  }

  function render() {
    renderStatus();
    calcEl.classList.toggle('shift-on', st.shift);
    calcEl.classList.toggle('alpha-on', st.alpha && S.model === '580');
    calcEl.classList.toggle('mode-base', st.mode === 'base');
    calcEl.classList.toggle('mode-cplx', st.mode === 'cplx');

    var panelMode = !!PANEL_MODES[st.mode];
    screenEl.hidden = panelMode;
    panelEl.hidden = !panelMode;
    if (panelMode) return;

    if (st.view === 'prompt') {
      var P = st.prompt, name = P.vars[P.idx];
      var label = (P.kind === 'solve' && P.idx === P.guessIdx) ? '<div class="plabel">Giải phương trình — Giá trị đầu ' + name + '</div>' : '';
      inputEl.innerHTML = label + '<span class="pname">' + name + ' =</span>' + renderTokens(st.tokens, st.cur, true);
      resultEl.innerHTML = '<span class="pcur">' + Core.format(toCx(M.vars[name]), sOpts(), {}) + '</span>';
      resultEl.className = 'result small';
      return;
    }
    if (st.view === 'error') {
      inputEl.innerHTML = renderTokens(st.lastTokens || [], -1, false);
      resultEl.innerHTML = '<div class="errbox"><b>' + Core.esc(st.err) + '</b><div>[AC] : Hủy &nbsp;&nbsp; [◀][▶] : Đến chỗ lỗi</div></div>';
      resultEl.className = 'result';
      return;
    }
    if (st.view === 'result') {
      inputEl.innerHTML = renderTokens(st.lastTokens || st.tokens, -1, false) + (st.note ? '<span class="note">' + Core.esc(st.note) + '</span>' : '');
      resultEl.innerHTML = resultHtml();
      resultEl.className = 'result' + ((st.result && (st.result.t === 'mat' || st.result.t === 'vec')) ? ' mres' : '');
      fitResult();
      return;
    }
    inputEl.innerHTML = renderTokens(st.tokens, st.cur, true);
    resultEl.innerHTML = '';
    resultEl.className = 'result';
    var c = inputEl.querySelector('.cur');
    if (c) {
      var left = c.offsetLeft - inputEl.offsetLeft;
      if (left < inputEl.scrollLeft + 8 || left > inputEl.scrollLeft + inputEl.clientWidth - 20) {
        inputEl.scrollLeft = Math.max(0, left - inputEl.clientWidth * 0.65);
      }
    }
  }
  function fitResult() {
    resultEl.style.fontSize = '';
    var tries = 0;
    while (resultEl.scrollWidth > resultEl.clientWidth + 2 && tries < 8) {
      var fs = parseFloat(getComputedStyle(resultEl).fontSize);
      resultEl.style.fontSize = (fs * 0.88) + 'px';
      tries++;
    }
  }

  // ------------------------------------------------------------------
  // Lớp phủ & Hệ thống menu / QR / Bảng tuần hoàn Hóa học
  // ------------------------------------------------------------------
  function openOverlay(kind, html, items) {
    st.overlay = { kind: kind, items: items || [] };
    st.ovIdx = items && items.length ? 0 : -1;
    overlayEl.innerHTML = '<div class="ov-head"><span>' + html.title + '</span><button type="button" class="ov-x" data-ov="close">✕</button></div><div class="ov-body">' + html.body + '</div>';
    overlayEl.hidden = false;
    overlayEl.scrollTop = 0;
    highlightOvItem();
  }
  function highlightOvItem() {
    if (!st.overlay) return;
    var els = overlayEl.querySelectorAll('.ov-item, .mtile');
    els.forEach(function (el) { el.classList.remove('cur-item'); });
    if (st.ovIdx >= 0 && els[st.ovIdx]) {
      els[st.ovIdx].classList.add('cur-item');
      els[st.ovIdx].scrollIntoView({ block: 'nearest' });
    }
  }
  function closeOverlay() { st.overlay = null; st.ovIdx = -1; overlayEl.hidden = true; overlayEl.innerHTML = ''; }
  function overlayKey(act) {
    if (act === 'c:ac' || act === 'c:back') { closeOverlay(); return true; }
    if (act === 'c:up' || act === 'c:down' || act === 'c:left' || act === 'c:right') {
      var els = overlayEl.querySelectorAll('.ov-item, .mtile');
      if (els.length) {
        var step = (act === 'c:down' || act === 'c:right') ? 1 : -1;
        if (st.overlay.kind === 'menu' && (act === 'c:up' || act === 'c:down')) step *= 3;
        st.ovIdx = st.ovIdx < 0 ? 0 : (st.ovIdx + step + els.length) % els.length;
        highlightOvItem();
      } else {
        var b = overlayEl.querySelector('.ov-body');
        if (b) b.scrollTop += (act === 'c:up' || act === 'c:left') ? -60 : 60;
      }
      return true;
    }
    if (act === 'c:ok' || act === 'c:eq') {
      var all = st.overlay.all || st.overlay.items;
      if (st.overlay.kind === 'menu') {
        var tiles = overlayEl.querySelectorAll('.mtile');
        if (st.ovIdx >= 0 && tiles[st.ovIdx]) { selectModeTile(tiles[st.ovIdx].getAttribute('data-mode')); return true; }
      } else if (st.ovIdx >= 0) {
        var clickable = all.filter(function (x) { return x[1] !== null; });
        if (clickable[st.ovIdx]) { runItem(clickable[st.ovIdx]); return true; }
      }
      return true;
    }
    var m = /^i:([1-9])$/.exec(act);
    if (m && st.overlay.items.length) {
      var it = st.overlay.items[+m[1] - 1];
      if (it) { runItem(it); return true; }
    }
    if (act === 'c:menu' && st.overlay.kind === 'menu') { closeOverlay(); return true; }
    if (/^c:(menu|setup|optn|catalog|tools|format|vars|fxmenu|const|conv|ptable|qr|hyp|drg|reset)$/.test(act)) { closeOverlay(); return false; }
    return true;
  }
  function runItem(it) {
    var act = it[1];
    if (typeof act === 'function') { act(); return; }
    var el = targetInputBeforeOverlay;
    closeOverlay();
    if (el && document.body.contains(el)) { el.focus(); routeToInput(el, act); return; }
    if (act.indexOf('i:') === 0) insert(act.slice(2)); else cmd(act.slice(2));
  }
  var targetInputBeforeOverlay = null;

  function listHtml(items, numbered) {
    var nIdx = 0;
    return '<ol class="ov-list">' + items.map(function (it, i) {
      if (it[1] === null) return '<li class="ov-sec">' + it[0] + '</li>';
      nIdx++;
      return '<li data-i="' + i + '" class="ov-item"><span>' + (numbered && nIdx <= 9 ? '<span class="num">' + nIdx + ':</span>' : '') + it[0] + '</span>' + (it[2] ? '<small>' + it[2] + '</small>' : '') + '</li>';
    }).join('') + '</ol>';
  }
  function openList(title, items) {
    targetInputBeforeOverlay = targetInput();
    var plain = items.filter(function (x) { return x[1] !== null; });
    openOverlay('list', { title: title, body: listHtml(items, plain.length <= 12) }, plain);
    st.overlay.all = items;
  }

  overlayEl.addEventListener('pointerdown', function (ev) {
    if (ev.target.closest('input, select, textarea')) return;
    ev.preventDefault();
  });
  overlayEl.addEventListener('click', function (ev) {
    if (ev.target.closest('[data-ov="close"]')) { closeOverlay(); render(); return; }
    var li = ev.target.closest('.ov-item');
    if (li && st.overlay) {
      var all = st.overlay.all || st.overlay.items;
      var it = all[+li.getAttribute('data-i')];
      if (it) { runItem(it); render(); }
    }
  });

  function selectModeTile(id) {
    if (id === '__ptable') { openPeriodicTable(''); return; }
    setMode(id);
  }

  function openMenu() {
    targetInputBeforeOverlay = null;
    var list = availableModes();
    var body = '<div class="cat-tabs">' +
      '<button type="button" class="cat-tab' + (st.homeView === 'grid' ? ' on' : '') + '" data-hv="grid">Tất cả (' + list.length + ')</button>' +
      '<button type="button" class="cat-tab' + (st.homeView === 'strand' ? ' on' : '') + '" data-hv="strand">Theo mạch kiến thức (PLUS)</button></div>';
    if (st.homeView === 'strand') {
      var groups = [
        ['alg', 'Số học, Đại số & Kiểm tra'],
        ['func', 'Hàm số, Giải tích & Số phức'],
        ['geo', 'Hình học & Tọa độ (PLUS)'],
        ['prob', 'Thống kê, Bayes & Math Box'],
        ['tool', 'Hóa học & Công cụ']
      ];
      groups.forEach(function (g) {
        var subList = list.filter(function (m) { return m[3] === g[0]; });
        if (!subList.length) return;
        body += '<div class="ov-sec">' + g[1] + '</div><div class="menu-grid" style="margin-top:4px">';
        subList.forEach(function (m) {
          body += '<button type="button" class="mtile' + (m[0] === st.mode ? ' on' : '') + '" data-mode="' + m[0] + '"><span class="mi">' + MODE_ICON[m[0]] + '</span><span class="mn">' + m[1] + '</span><span class="me">' + m[2] + '</span></button>';
        });
        body += '</div>';
      });
    } else {
      body += '<div class="menu-grid">' + list.map(function (m, i) {
        var tag = i < 9 ? (i + 1) + ': ' : '';
        return '<button type="button" class="mtile' + (m[0] === st.mode ? ' on' : '') + '" data-mode="' + m[0] + '"><span class="mi">' + MODE_ICON[m[0]] + '</span><span class="mn">' + tag + m[1] + '</span><span class="me">' + m[2] + '</span></button>';
      }).join('') + '</div>';
    }
    var title = S.model === '880' ? 'HOME — Ứng dụng fx-880BTG / PLUS' : 'MENU — Chế độ fx-580VN X';
    openOverlay('menu', { title: title, body: body }, list.slice(0, 9).map(function (m) { return [m[1], function () { selectModeTile(m[0]); }]; }));
    overlayEl.querySelectorAll('[data-hv]').forEach(function (b) {
      b.onclick = function () { st.homeView = b.getAttribute('data-hv'); openMenu(); };
    });
    overlayEl.querySelectorAll('.mtile').forEach(function (b) {
      b.addEventListener('click', function () { selectModeTile(b.getAttribute('data-mode')); render(); });
    });
  }

  function setMode(m) {
    closeOverlay();
    st.mode = m; M.mode = m; save();
    st.tokens = []; st.cur = 0; st.view = 'edit'; st.result = null; st.lastTokens = null; st.prompt = null; st.err = null; st.hIdx = -1; st.note = '';
    if (PANEL_MODES[m]) {
      panelEl.hidden = false; screenEl.hidden = true;
      mountPanel(m);
    } else { panelEl.innerHTML = ''; }
    setTimeout(postSize, 30);
  }

  function mountPanel(m) {
    panelEl.innerHTML = '';
    var box = document.createElement('div');
    box.className = 'pbox';
    panelEl.appendChild(box);
    Modes[m].mount(box, panelApi);
  }

  function openSetup() {
    targetInputBeforeOverlay = null;
    function opt(group, val, label, cur) { return '<button type="button" class="sopt' + (cur ? ' on' : '') + '" data-g="' + group + '" data-v="' + val + '">' + label + '</button>'; }
    var fixOpts = '', sciOpts = '';
    for (var i = 0; i <= 9; i++) fixOpts += '<option value="' + i + '"' + (S.fmt === 'Fix' && S.n === i ? ' selected' : '') + '>' + i + '</option>';
    for (var j = 1; j <= 10; j++) sciOpts += '<option value="' + j + '"' + (S.fmt === 'Sci' && S.n === j ? ' selected' : '') + '>' + j + '</option>';
    var body = '<div class="setup">' +
      '<div class="sg"><div class="sl">Đời máy Casio ClassWiz</div>' + opt('model', '580', 'fx-580VN X', S.model === '580') + opt('model', '880', 'fx-880BTG / PLUS', S.model === '880') + '</div>' +
      '<div class="sg"><div class="sl">Màu vỏ &amp; Màn hình</div>' + opt('theme', 'modern', 'Chuẩn máy thật', S.theme === 'modern') + opt('theme', 'cw-blue', 'Xanh Băng 880', S.theme === 'cw-blue') + opt('theme', 'cw-pink', 'Hồng Phấn 880', S.theme === 'cw-pink') + opt('theme', 'dark', 'OLED Tối', S.theme === 'dark') + opt('theme', 'classic', 'LCD Cổ điển', S.theme === 'classic') + '</div>' +
      '<div class="sg"><div class="sl">Đơn vị góc</div>' + opt('angle', 'D', 'Độ (D)', S.angle === 'D') + opt('angle', 'R', 'Radian (R)', S.angle === 'R') + opt('angle', 'G', 'Grad (G)', S.angle === 'G') + '</div>' +
      '<div class="sg"><div class="sl">Kiểu kết quả</div>' + opt('exact', '1', 'Chính xác (Phân số, √, π)', S.exact) + opt('exact', '0', 'Số thập phân', !S.exact) + '</div>' +
      '<div class="sg"><div class="sl">Định dạng số</div>' + opt('fmt', 'Norm1', 'Norm 1', S.fmt === 'Norm1') + opt('fmt', 'Norm2', 'Norm 2', S.fmt === 'Norm2') +
      '<label class="ssel">Fix <select data-sel="Fix"><option value="">–</option>' + fixOpts + '</select></label>' +
      '<label class="ssel">Sci <select data-sel="Sci"><option value="">–</option>' + sciOpts + '</select></label></div>' +
      '<div class="sg"><div class="sl">Dấu thập phân</div>' + opt('decComma', '1', 'Dấu phẩy 2,5 (SGK VN)', S.decComma) + opt('decComma', '0', 'Dấu chấm 2.5', !S.decComma) + '</div>' +
      '<div class="sg"><div class="sl">Phân số &amp; Số phức</div>' + opt('mixed', '0', 'ᵈ⁄c', !S.mixed) + opt('mixed', '1', 'a ᵇ⁄c', S.mixed) + opt('cplx', 'abi', 'a+bi', S.cplx === 'abi') + opt('cplx', 'polar', 'r∠θ', S.cplx === 'polar') + '</div>' +
      '<div class="sg"><div class="sl">Thống kê &amp; Bảng</div>' + opt('freq', '1', 'Tần số: Bật', S.freq) + opt('freq', '0', 'Tắt', !S.freq) + opt('tableG', '1', 'f(x), g(x)', S.tableG) + opt('tableG', '0', 'Chỉ f(x)', !S.tableG) + '</div>' +
      '</div>';
    openOverlay('setup', { title: (S.model === '880' ? 'SETTINGS — Cài đặt fx-880BTG' : 'SETUP — Cài đặt fx-580VN X'), body: body });
    overlayEl.querySelectorAll('.sopt').forEach(function (b) {
      b.addEventListener('click', function () {
        var g = b.getAttribute('data-g'), v = b.getAttribute('data-v');
        if (g === 'exact' || g === 'mixed' || g === 'freq' || g === 'tableG' || g === 'decComma') S[g] = v === '1';
        else S[g] = v;
        if (g === 'mixed') st.mixedView = S.mixed;
        save(); openSetup(); afterSetup();
      });
    });
    overlayEl.querySelectorAll('select[data-sel]').forEach(function (s) {
      s.addEventListener('change', function () {
        if (s.value === '') return;
        S.fmt = s.getAttribute('data-sel'); S.n = +s.value; save(); openSetup(); afterSetup();
      });
    });
  }
  function afterSetup() {
    buildKeys(); applyTheme();
    if (PANEL_MODES[st.mode]) mountPanel(st.mode);
    render();
    setTimeout(postSize, 30);
  }

  function modeSpecificItems(m) {
    var items = [];
    if (m === 'cplx') items = [['Số phức', null], ['i (đơn vị ảo)', 'i:i'], ['arg( góc cực', 'i:f_arg'], ['Conjg( số liên hợp', 'i:f_conj'], ['ReP( phần thực', 'i:f_rep'], ['ImP( phần ảo', 'i:f_imp'], ['∠ (nhập dạng cực)', 'i:angle'], ['▸r∠θ', 'i:toPolar'], ['▸a+bi', 'i:toRect']];
    else if (m === 'base') items = [['Cơ số N', null], ['DEC (thập phân)', 'c:radix10'], ['HEX (thập lục)', 'c:radix16'], ['BIN (nhị phân)', 'c:radix2'], ['OCT (bát phân)', 'c:radix8'],
      ['Tiền tố d / h / b / o', null], ['d (DEC)', 'i:bpd'], ['h (HEX)', 'i:bph'], ['b (BIN)', 'i:bpb'], ['o (OCT)', 'i:bpo'],
      ['Phép toán Logic', null], ['and', 'i:and'], ['or', 'i:or'], ['xor', 'i:xor'], ['xnor', 'i:xnor'], ['Not(', 'i:f_not'], ['Neg(', 'i:f_negb']];
    else if (m === 'matrix') items = [['Ma trận', null], ['Định nghĩa / sửa MatA..D…', function () { openMatEditor('A'); }],
      ['MatA', 'i:matA'], ['MatB', 'i:matB'], ['MatC', 'i:matC'], ['MatD', 'i:matD'], ['MatAns', 'i:matAns'],
      ['det( định thức', 'i:f_det'], ['Trn( chuyển vị', 'i:f_trn'], ['Identity( đơn vị', 'i:f_ident'], ['Abs(', 'i:f_abs']];
    else if (m === 'vector') items = [['Vectơ', null], ['Định nghĩa / sửa VctA..D…', function () { openVecEditor('A'); }],
      ['VctA', 'i:vctA'], ['VctB', 'i:vctB'], ['VctC', 'i:vctC'], ['VctD', 'i:vctD'], ['VctAns', 'i:vctAns'],
      ['Tích vô hướng •', 'i:dot'], ['Góc Angle(', 'i:f_vangle'], ['UnitV( đơn vị', 'i:f_unitv'], ['Độ dài Abs(', 'i:f_abs']];
    return items;
  }

  function openOptn() {
    var items = modeSpecificItems(st.mode);
    if (st.mode !== 'base') {
      items = items.concat([['Hàm số & Vi tích phân', null], ['Hyperbolic (sinh, cosh…)', function () { cmd('hyp'); }], ['Đơn vị góc (°, ʳ, ᵍ)', function () { cmd('drg'); }],
        ['log₁₀(x) cơ số 10', 'i:f_log10'], ['logₐb cơ số bất kỳ', 'i:f_log'], ['∫( tích phân', 'i:f_integ'], ['d/dx( đạo hàm', 'i:f_deriv'], ['Σ( tổng', 'i:f_sum'], ['Π( tích', 'i:f_prod'],
        ['Int( phần nguyên', 'i:f_int'], ['Intg( làm tròn xuống', 'i:f_intg'], ['Abs( trị tuyệt đối', 'i:f_abs'], ['Rnd( làm tròn', 'i:f_rnd'],
        ['GCD( ƯCLN', 'i:f_gcd'], ['LCM( BCNN', 'i:f_lcm'], ['RanInt#( ngẫu nhiên', 'i:f_ranint'], ['Ran#', 'i:ran'],
        ['Pol( toạ độ cực', 'i:f_pol'], ['Rec( toạ độ vuông góc', 'i:f_rec'], ['÷R chia có dư', 'i:divr'], ['nPr chỉnh hợp', 'i:npr'], ['nCr tổ hợp', 'i:ncr'],
        ['Verify / QR / Hóa học', null], ['Kiểm tra Đ/S (Verify)…', function () { setMode('verify'); }], ['Xuất mã QR kết quả…', function () { openQR(); }], ['Bảng tuần hoàn 118 nguyên tố…', function () { openPeriodicTable(''); }],
        ['Hằng số (CONST)…', function () { openConst(); }], ['Đổi đơn vị (CONV)…', function () { openConv(); }]]);
    }
    openList('OPTN — Tùy chọn', items);
  }

  function openCatalog(cat) {
    var cats = [['calc', 'Vi tích phân'], ['prob', 'Xác suất'], ['num', 'Số học'], ['ang', 'Góc/Hyp'], ['rel', 'So sánh'], ['chem', 'Hóa/Hằng số']];
    if (st.mode === 'cplx' || st.mode === 'base' || st.mode === 'matrix' || st.mode === 'vector') { cats.unshift(['mode', 'Chế độ']); cat = cat || 'mode'; }
    else cat = cat || 'calc';
    var listMap = {
      mode: modeSpecificItems(st.mode),
      calc: [['Tích phân ∫_a^b', 'i:f_integ', '∫'], ['Đạo hàm d/dx', 'i:f_deriv', 'd/dx'], ['Tổng xích ma Σ', 'i:f_sum', 'Σ'], ['Tích chuỗi Π', 'i:f_prod', 'Π'], ['logₐ(b)', 'i:f_log', 'logₐb'], ['log₁₀(x)', 'i:f_log10', 'log'], ['10^x', 'i:f_pow10', '10ˣ'], ['e^x', 'i:f_exp', 'eˣ']],
      prob: [['Giai thừa x!', 'i:fact', 'n!'], ['Chỉnh hợp nPr', 'i:npr', 'P'], ['Tổ hợp nCr', 'i:ncr', 'C'], ['Số ngẫu nhiên Ran#', 'i:ran', '0..1'], ['Ngẫu nhiên nguyên RanInt#', 'i:f_ranint', 'a..b'], ['Chia có dư ÷R', 'i:divr', 'Q,R'], ['Math Box (Xúc xắc/Xu/Đ.tròn)', function () { setMode('mathbox'); }]],
      num: [['Giá trị tuyệt đối |x|', 'i:f_abs', 'Abs'], ['Phần nguyên Int', 'i:f_int', 'Int'], ['Làm tròn xuống Intg', 'i:f_intg', '⌊x⌋'], ['Làm tròn Rnd', 'i:f_rnd', 'Rnd'], ['ƯCLN GCD', 'i:f_gcd'], ['BCNN LCM', 'i:f_lcm']],
      ang: [['Độ (°)', 'i:unitD'], ['Radian (ʳ)', 'i:unitR'], ['Grad (ᵍ)', 'i:unitG'], ['Pol(x,y)', 'i:f_pol'], ['Rec(r,θ)', 'i:f_rec'], ['sinh(', 'i:f_sinh'], ['cosh(', 'i:f_cosh'], ['tanh(', 'i:f_tanh'], ['sinh⁻¹(', 'i:f_asinh'], ['cosh⁻¹(', 'i:f_acosh'], ['tanh⁻¹(', 'i:f_atanh'], ['Hyperbolic…', function () { cmd('hyp'); }]],
      rel: [['Bằng (=)', 'i:eq'], ['Khác (≠)', 'i:ne'], ['Nhỏ hơn (<)', 'i:lt'], ['Lớn hơn (>)', 'i:gt'], ['≤', 'i:le'], ['≥', 'i:ge'], ['Mở chế độ Kiểm tra Đ/S (Verify)…', function () { setMode('verify'); }]],
      chem: [['Bảng tuần hoàn 118 nguyên tố & Nguyên tử khối…', function () { openPeriodicTable(''); }], ['Hằng số khoa học (CONST)…', function () { openConst(); }], ['Chuyển đổi đơn vị (CONV)…', function () { openConv(); }]]
    };
    var items = listMap[cat] || listMap.calc;
    targetInputBeforeOverlay = targetInput();
    var tabsH = '<div class="cat-tabs">' + cats.map(function (c) {
      return '<button type="button" class="cat-tab' + (c[0] === cat ? ' on' : '') + '" data-cat="' + c[0] + '">' + c[1] + '</button>';
    }).join('') + '</div>';
    var plain = items.filter(function (x) { return x[1] !== null; });
    openOverlay('catalog', { title: 'CATALOG — Danh mục fx-880BTG', body: tabsH + listHtml(items, false) }, plain);
    st.overlay.all = items;
    overlayEl.querySelectorAll('.cat-tab').forEach(function (b) {
      b.addEventListener('click', function (ev) { ev.stopPropagation(); openCatalog(b.getAttribute('data-cat')); });
    });
  }

  function openFormat() {
    if (st.view === 'edit' && st.tokens.length) evaluate({});
    var items = [
      ['Chuẩn (Standard: Phân số, √, π)', function () { st.decimal = false; st.recView = false; st.factView = false; st.dms = false; st.eng = null; st.mixedView = false; closeOverlay(); }],
      ['Thập phân (Decimal)', function () { st.decimal = true; st.recView = false; st.factView = false; st.dms = false; st.eng = null; closeOverlay(); }],
      ['Thập phân tuần hoàn 0,(abc)', function () { st.recView = true; st.decimal = false; st.factView = false; st.dms = false; st.eng = null; closeOverlay(); }],
      ['Phân số tối giản (ᵈ⁄c)', function () { st.decimal = false; st.recView = false; st.mixedView = false; st.factView = false; st.dms = false; st.eng = null; closeOverlay(); }],
      ['Hỗn số (a ᵇ⁄c)', function () { st.decimal = false; st.recView = false; st.mixedView = true; st.factView = false; st.dms = false; st.eng = null; closeOverlay(); }],
      ['Thừa số nguyên tố (Prime Factor)', function () { closeOverlay(); cmd('fact'); }],
      ['Độ – Phút – Giây (Sexagesimal ° ′ ″)', function () { if (isRealResult()) { st.dms = !st.dms; st.decimal = false; st.recView = false; } closeOverlay(); }],
      ['Ký hiệu kỹ thuật (ENG ▸ / ◂)', function () { if (isRealResult()) { st.recView = false; st.eng = st.eng === null ? 0 : st.eng - 1; } closeOverlay(); }]
    ];
    if (st.mode === 'cplx') {
      items.push(['Số phức dạng a + bi', function () { st.polar = false; S.cplx = 'abi'; save(); closeOverlay(); }]);
      items.push(['Số phức dạng cực r∠θ', function () { st.polar = true; S.cplx = 'polar'; save(); closeOverlay(); }]);
    }
    openList('FORMAT — Định dạng kết quả', items);
  }

  function openVarManager(mode) {
    targetInputBeforeOverlay = targetInput();
    var names = ['A', 'B', 'C', 'D', 'E', 'F', 'x', 'y', 'z', 'M'];
    var h = '<div class="hint">' + (mode === 'store' ? 'Chọn biến để gán kết quả Ans hiện tại:' : 'Chèn biến vào biểu thức hoặc gán giá trị Ans → biến:') + '</div>';
    names.forEach(function (n) {
      h += '<div class="var-row"><span class="vname">' + n + '</span><span class="vval">' + Core.format(toCx(M.vars[n]), sOpts(), {}) + '</span>' +
        '<div class="var-acts"><button type="button" class="vbtn" data-vi="' + n + '">Chèn</button><button type="button" class="vbtn pri" data-vs="' + n + '">Ans → ' + n + '</button></div></div>';
    });
    h += '<div class="var-row"><span class="vname">Ans</span><span class="vval">' + Core.format(toCx(M.ans), sOpts(), {}) + '</span><div class="var-acts"><button type="button" class="vbtn" data-vins="ans">Chèn</button></div></div>';
    h += '<div class="var-row"><span class="vname">PreAns</span><span class="vval">' + Core.format(toCx(M.preans), sOpts(), {}) + '</span><div class="var-acts"><button type="button" class="vbtn" data-vins="preans">Chèn</button></div></div>';
    h += '<div class="btns" style="margin-top:6px"><button type="button" class="pbtn" data-vclr="1">Xóa tất cả biến A..M về 0</button></div>';
    openOverlay('vars', { title: 'VARIABLE — Bộ nhớ biến', body: h });
    overlayEl.querySelectorAll('[data-vi]').forEach(function (b) { b.onclick = function () { runItem([b.getAttribute('data-vi'), 'i:var_' + b.getAttribute('data-vi')]); render(); }; });
    overlayEl.querySelectorAll('[data-vins]').forEach(function (b) { b.onclick = function () { runItem([b.getAttribute('data-vins'), 'i:' + b.getAttribute('data-vins')]); render(); }; });
    overlayEl.querySelectorAll('[data-vs]').forEach(function (b) { b.onclick = function () { if (st.view === 'edit' && st.tokens.length) evaluate({}); doStore(b.getAttribute('data-vs')); closeOverlay(); render(); }; });
    var clr = overlayEl.querySelector('[data-vclr]');
    if (clr) clr.onclick = function () { names.forEach(function (n) { M.vars[n] = 0; }); save(); openVarManager(mode); };
  }

  function openTools() {
    var m = st.mode, items = [];
    if (m === 'calc') {
      items = [
        ['CALC — Tính giá trị biểu thức theo biến', 'c:calc'],
        ['SOLVE — Giải phương trình f(x) = 0', 'c:solve'],
        ['Xuất mã QR biểu thức & kết quả', 'c:qr'],
        ['Bảng tuần hoàn 118 nguyên tố Hóa học', 'c:ptable'],
        ['Hình học & Tọa độ (fx-880BTG PLUS)', function () { setMode('geom'); }],
        ['Kiểm tra Đúng / Sai (Verify)', function () { setMode('verify'); }],
        ['Phân tích thừa số nguyên tố (FACT)', 'c:fact']
      ];
    } else if (m === 'cplx') {
      items = [['a + bi', function () { S.cplx = 'abi'; st.polar = false; save(); closeOverlay(); }], ['r∠θ', function () { S.cplx = 'polar'; st.polar = true; save(); closeOverlay(); }], ['arg(', 'i:f_arg'], ['Conjg(', 'i:f_conj'], ['Xuất mã QR', 'c:qr']];
    } else if (m === 'base') {
      items = [['DEC (10)', 'c:radix10'], ['HEX (16)', 'c:radix16'], ['BIN (2)', 'c:radix2'], ['OCT (8)', 'c:radix8'], ['and', 'i:and'], ['or', 'i:or'], ['xor', 'i:xor'], ['Not(', 'i:f_not']];
    } else if (m === 'matrix') {
      items = [['Chỉnh sửa MatA..D…', function () { openMatEditor('A'); }], ['det(', 'i:f_det'], ['Trn(', 'i:f_trn'], ['Identity(', 'i:f_ident']];
    } else if (m === 'vector') {
      items = [['Chỉnh sửa VctA..D…', function () { openVecEditor('A'); }], ['Tích vô hướng •', 'i:dot'], ['Angle(', 'i:f_vangle'], ['UnitV(', 'i:f_unitv']];
    } else if (m === 'stat') {
      items = [[S.freq ? 'Tắt cột Tần số (Freq)' : 'Bật cột Tần số (Freq)', function () { S.freq = !S.freq; save(); closeOverlay(); mountPanel('stat'); }]];
    } else if (m === 'table') {
      items = [[S.tableG ? 'Chỉ dùng f(x)' : 'Bật f(x) & g(x)', function () { S.tableG = !S.tableG; save(); closeOverlay(); mountPanel('table'); }], ['Xuất mã QR hàm f(x)', 'c:qr']];
    } else {
      items = [['Xuất mã QR', 'c:qr'], ['Bảng tuần hoàn Hóa học', 'c:ptable'], ['Mở Cài đặt', 'c:setup'], ['Về màn hình HOME', 'c:menu']];
    }
    openList('TOOLS — Công cụ nhanh', items);
  }

  function openFxMenu() {
    openList('f(x) — Hàm & Phép tính', [
      ['CALC — Tính biểu thức theo biến', 'c:calc'],
      ['SOLVE — Tìm nghiệm f(x) = 0', 'c:solve'],
      ['∫_a^b f(x)dx — Tích phân xác định', 'i:f_integ'],
      ['d/dx|_{x=a} — Đạo hàm tại điểm', 'i:f_deriv'],
      ['Σ — Tổng chuỗi theo x', 'i:f_sum'],
      ['Π — Tích chuỗi theo x', 'i:f_prod'],
      ['Mở Bảng giá trị f(x), g(x)', function () { setMode('table'); }]
    ]);
  }

  // --- XUẤT MÃ QR THẬT (ISO 18004) ---
  function openQR(customPayload, exprTitle) {
    targetInputBeforeOverlay = null;
    var exprTxt = customPayload || (st.lastTokens || st.tokens || []).map(function (t) { return TOK[t] ? TOK[t].t : ''; }).join('');
    var valTxt = '';
    if (!customPayload && st.result && st.result instanceof Core.Cx) {
      valTxt = st.result.im ? (st.result.re + '+' + st.result.im + 'i') : String(st.result.re);
    }
    var payload = exprTxt ? ('EduStudio10|CASIO-' + S.model + '|' + exprTxt + (valTxt ? '=' + valTxt : '')) : 'EduStudio10|CASIO-' + S.model + '|Compute';
    var Mqr = Core.qrMatrix(payload), sz = Mqr.length;
    var rects = '';
    for (var r = 0; r < sz; r++) for (var c = 0; c < sz; c++) if (Mqr[r][c]) rects += '<rect x="' + (c + 2) + '" y="' + (r + 2) + '" width="1" height="1"/>';
    var svg = '<svg class="qr-svg" viewBox="0 0 ' + (sz + 4) + ' ' + (sz + 4) + '" shape-rendering="crispEdges">' +
      '<rect width="100%" height="100%" fill="#fff"/><g fill="#0f172a">' + rects + '</g></svg>';
    var body = '<div class="qr-box">' + svg +
      '<div class="qr-meta">' + Core.esc(payload) + '</div>' +
      '<div class="btns" style="justify-content:center"><button type="button" class="pbtn primary" data-qrcopy="1">Sao chép dữ liệu QR</button>' +
      '<a class="pbtn" href="hinh-hoc.html" target="_blank" rel="noopener" style="text-decoration:none">📈 Vẽ đồ thị 2D</a></div>' +
      '<div class="hint">Mã QR chuẩn ISO 18004 — Quét trực tiếp bằng điện thoại để chia sẻ kết quả.</div></div>';
    openOverlay('qr', { title: 'QR CODE — Chia sẻ Casio ' + (S.model === '880' ? 'fx-880BTG' : 'fx-580VN X'), body: body });
    var cp = overlayEl.querySelector('[data-qrcopy]');
    if (cp) cp.onclick = function () {
      try { navigator.clipboard.writeText(payload); cp.textContent = 'Đã sao chép ✓'; } catch (e) { cp.textContent = payload.slice(0, 24); }
    };
  }

  // --- BẢNG TUẦN HOÀN 118 NGUYÊN TỐ HÓA HỌC ---
  function openPeriodicTable(filter) {
    targetInputBeforeOverlay = targetInput();
    var q = String(filter || '').trim().toLowerCase();
    var list = Core.ELEMENTS.filter(function (e) {
      if (!q) return true;
      return String(e[0]) === q || e[1].toLowerCase().indexOf(q) >= 0 || e[2].toLowerCase().indexOf(q) >= 0;
    });
    var grid = list.slice(0, 118).map(function (e) {
      return '<button type="button" class="pt-cell" data-mass="' + e[3] + '" data-sym="' + e[1] + '" data-z="' + e[0] + '">' +
        '<small>Z=' + e[0] + ' • P' + e[4] + 'N' + e[5] + '</small><b>' + e[1] + '</b><span>' + e[3] + '</span></button>';
    }).join('');
    var body = '<input class="pt-search" id="ptSearch" placeholder="Tìm nhanh Z, ký hiệu (Fe, Au, Cl) hoặc tên…" value="' + Core.esc(filter || '') + '">' +
      '<div class="hint" id="ptInfo">Bấm nguyên tố bất kỳ để chèn nguyên tử khối M (g/mol) vào phép tính (118 nguyên tố IUPAC):</div>' +
      '<div class="pt-grid">' + grid + '</div>';
    openOverlay('ptable', { title: 'BẢNG TUẦN HOÀN HÓA HỌC (118 Nguyên tố)', body: body });
    var si = overlayEl.querySelector('#ptSearch');
    if (si) {
      si.oninput = function () { openPeriodicTable(si.value); var s2 = overlayEl.querySelector('#ptSearch'); if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); } };
    }
    overlayEl.querySelectorAll('.pt-cell').forEach(function (b) {
      b.onclick = function () {
        var massStr = b.getAttribute('data-mass');
        var elTgt = targetInputBeforeOverlay;
        closeOverlay();
        if (elTgt && document.body.contains(elTgt)) {
          elTgt.focus(); insertText(elTgt, S.decComma ? massStr.replace('.', ',') : massStr); return;
        }
        massStr.split('').forEach(function (ch) { insert(ch === '.' ? '.' : ch); });
        st.note = b.getAttribute('data-sym') + ' (' + massStr + ')';
        render();
      };
    });
  }

  function openConst() {
    var items = Core.CONSTANTS.map(function (c) {
      return ['<span class="cs">' + c[1] + '</span> ' + c[2], 'i:' + c[0], Core.fmtDecimal(c[3], { fmt: 'Norm1' }) + ' ' + c[4]];
    });
    openList('CONST — Hằng số khoa học', items);
  }
  function openConv() {
    var items = [];
    Core.CONVERSIONS.forEach(function (c, i) {
      items.push([c[0] + ' ▸ ' + c[1], 'i:cv' + i + 'f']);
      items.push([c[1] + ' ▸ ' + c[0], 'i:cv' + i + 'r']);
    });
    openList('CONV — Đổi đơn vị (nhập số trước rồi chọn)', items);
  }
  function openRcl() {
    var names = ['A', 'B', 'C', 'D', 'E', 'F', 'x', 'y', 'z', 'M'];
    var items = names.map(function (n) { return ['<b>' + n + '</b> = ' + Core.format(toCx(M.vars[n]), sOpts(), {}), 'i:var_' + n]; });
    openList('RCL — Biến nhớ (chọn để chèn)', items);
  }
  function openReset() {
    openList('RESET', [
      ['Đặt lại cài đặt (SETUP)', function () { var mod = S.model; S = JSON.parse(JSON.stringify(DEF_S)); S.model = mod; save(); closeOverlay(); location.reload(); }],
      ['Xoá bộ nhớ (biến, Ans, ma trận, vectơ)', function () { M.vars = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, x: 0, y: 0, z: 0, M: 0 }; M.ans = 0; M.preans = 0; M.mats = {}; M.vcts = {}; save(); closeOverlay(); st.note = 'Đã xoá bộ nhớ'; }],
      ['Xoá tất cả (Initialize All)', function () { try { localStorage.removeItem(LS_KEY); } catch (e) { /* */ } location.reload(); }]
    ]);
  }

  // --- Trình soạn ma trận / vectơ ---
  function openMatEditor(name) {
    var m = M.mats[name] || [[0, 0], [0, 0]];
    var rows = m.length, cols = m[0].length;
    function body() {
      var h = '<div class="tabs">' + ['A', 'B', 'C', 'D'].map(function (n) { return '<button type="button" class="tab' + (n === name ? ' on' : '') + '" data-mt="' + n + '">Mat' + n + '</button>'; }).join('') + '</div>';
      h += '<div class="dims">Số hàng <select data-dim="r">' + [1, 2, 3, 4].map(function (i) { return '<option' + (i === rows ? ' selected' : '') + '>' + i + '</option>'; }).join('') + '</select>' +
        ' Số cột <select data-dim="c">' + [1, 2, 3, 4].map(function (i) { return '<option' + (i === cols ? ' selected' : '') + '>' + i + '</option>'; }).join('') + '</select></div>';
      h += '<div class="pform"><table class="grid mgrid">';
      for (var r = 0; r < rows; r++) {
        h += '<tr>';
        for (var c = 0; c < cols; c++) {
          var v = (m[r] && m[r][c] !== undefined) ? m[r][c] : 0;
          h += '<td><input class="kp" data-r="' + r + '" data-c="' + c + '" value="' + (v === 0 ? '' : Core.r15(v)) + '" placeholder="0" inputmode="none" autocomplete="off"></td>';
        }
        h += '</tr>';
      }
      h += '</table><div class="btns"><button type="button" class="pbtn primary" data-save="1">Lưu Mat' + name + ' [EXE]</button><button type="button" class="pbtn" data-del="1">Xoá</button></div><div class="perr" id="merr"></div></div>';
      h += '<div class="hint">Ví dụ: MatA×MatB, det(MatA), MatA⁻¹ (phím x⁻¹), MatA² …</div>';
      return h;
    }
    openOverlay('mat', { title: 'Định nghĩa ma trận', body: body() });
    function rebind() {
      bindEditor(function (vals) { M.mats[name] = vals; save(); }, function (n) { openMatEditor(n); }, function (r, c) {
        var keep = readGrid(); rows = r; cols = c;
        m = []; for (var i = 0; i < rows; i++) { m.push([]); for (var j = 0; j < cols; j++) m[i].push(keep[i] && keep[i][j] !== undefined ? keep[i][j] : 0); }
        overlayEl.querySelector('.ov-body').innerHTML = body(); rebind();
      }, function () { delete M.mats[name]; save(); closeOverlay(); render(); });
    }
    rebind();
  }
  function openVecEditor(name) {
    var v = M.vcts[name] || [0, 0, 0];
    var dim = v.length;
    function body() {
      var h = '<div class="tabs">' + ['A', 'B', 'C', 'D'].map(function (n) { return '<button type="button" class="tab' + (n === name ? ' on' : '') + '" data-mt="' + n + '">Vct' + n + '</button>'; }).join('') + '</div>';
      h += '<div class="dims">Số chiều <select data-dim="c">' + [2, 3].map(function (i) { return '<option' + (i === dim ? ' selected' : '') + '>' + i + '</option>'; }).join('') + '</select><select data-dim="r" hidden><option selected>1</option></select></div>';
      h += '<div class="pform"><table class="grid mgrid"><tr>';
      for (var c = 0; c < dim; c++) h += '<td><input class="kp" data-r="0" data-c="' + c + '" value="' + (v[c] ? Core.r15(v[c]) : '') + '" placeholder="0" inputmode="none" autocomplete="off"></td>';
      h += '</tr></table><div class="btns"><button type="button" class="pbtn primary" data-save="1">Lưu Vct' + name + ' [EXE]</button><button type="button" class="pbtn" data-del="1">Xoá</button></div><div class="perr" id="merr"></div></div>';
      h += '<div class="hint">Ví dụ: VctA•VctB (tích vô hướng), VctA×VctB (tích có hướng), Angle(VctA,VctB), Abs(VctA)</div>';
      return h;
    }
    openOverlay('vec', { title: 'Định nghĩa vectơ', body: body() });
    function rebind() {
      bindEditor(function (vals) { M.vcts[name] = vals[0]; save(); }, function (n) { openVecEditor(n); }, function (r, c) {
        var keep = readGrid(); dim = c; v = []; for (var j = 0; j < dim; j++) v.push(keep[0] && keep[0][j] !== undefined ? keep[0][j] : 0);
        overlayEl.querySelector('.ov-body').innerHTML = body(); rebind();
      }, function () { delete M.vcts[name]; save(); closeOverlay(); render(); });
    }
    rebind();
  }
  function readGrid() {
    var out2 = [];
    overlayEl.querySelectorAll('input.kp[data-r]').forEach(function (i) {
      var r = +i.getAttribute('data-r'), c = +i.getAttribute('data-c');
      out2[r] = out2[r] || [];
      var val = 0;
      try { val = i.value.trim() === '' ? 0 : Core.evalReal(i.value, ctx({ complex: false, base: false })); } catch (e) { val = 0; }
      out2[r][c] = val;
    });
    return out2;
  }
  function bindEditor(onSave, onTab, onDim, onDel) {
    overlayEl.querySelectorAll('[data-mt]').forEach(function (b) { b.onclick = function () { onTab(b.getAttribute('data-mt')); render(); }; });
    overlayEl.querySelectorAll('select[data-dim]').forEach(function (s) {
      s.onchange = function () {
        var r = +overlayEl.querySelector('select[data-dim="r"]').value, c = +overlayEl.querySelector('select[data-dim="c"]').value;
        onDim(r, c);
      };
    });
    var sv = overlayEl.querySelector('[data-save]');
    if (sv) sv.onclick = function () {
      var bad = null, grid = [];
      overlayEl.querySelectorAll('input.kp[data-r]').forEach(function (i) {
        var r = +i.getAttribute('data-r'), c = +i.getAttribute('data-c');
        grid[r] = grid[r] || [];
        try { grid[r][c] = i.value.trim() === '' ? 0 : Core.evalReal(i.value, ctx({ complex: false, base: false })); }
        catch (e) { bad = bad || (e.type || 'Math ERROR'); i.classList.add('err'); }
      });
      if (bad) { overlayEl.querySelector('#merr').textContent = bad; return; }
      onSave(grid);
      closeOverlay(); st.note = 'Đã lưu'; render();
    };
    var dl = overlayEl.querySelector('[data-del]');
    if (dl) dl.onclick = onDel;
    var first = overlayEl.querySelector('input.kp'); if (first) first.focus();
  }

  // ------------------------------------------------------------------
  // API cho chế độ bảng
  // ------------------------------------------------------------------
  var panelApi = {
    S: S,
    store: function (key, def) { if (!M.modes[key]) M.modes[key] = def; var o = M.modes[key]; for (var k in def) if (o[k] === undefined) o[k] = def[k]; return o; },
    save: save,
    ctx: function (extra) { var c = ctx(extra); c.complex = false; c.base = false; return c; },
    evalNum: function (str) { return Core.evalReal(str, panelApi.ctx()); },
    fmt: function (x) { return Core.fmtReal(x, S, { decimal: !S.exact }); },
    fmtD: function (x) { return Core.fmtDecimal(x, S); },
    fmtC: function (z) {
      if (z.im === 0) return Core.fmtReal(z.re, S, { decimal: !S.exact });
      var s2 = {}; for (var k in S) s2[k] = S[k]; s2.cplx = 'abi';
      return Core.format(z, s2, { decimal: !S.exact });
    },
    showQR: function (txt) { openQR(txt); },
    focusFirst: function (el) { var i = el.querySelector('input.kp'); if (i && window.matchMedia('(pointer:fine)').matches) i.focus(); }
  };
  Object.defineProperty(panelApi, 'S', { get: function () { return S; } });

  // ------------------------------------------------------------------
  // Sự kiện phím bấm, chuyển đời máy & bàn phím vật lý
  // ------------------------------------------------------------------
  keysEl.addEventListener('pointerdown', function (ev) {
    var b = ev.target.closest('.key, .dp-btn, .dp-ok, .pg-btn');
    if (!b) return;
    ev.preventDefault();
    b.classList.add('down');
    setTimeout(function () { b.classList.remove('down'); }, 120);
    if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) { /* */ } }
    press(b.getAttribute('data-key'));
  });
  keysEl.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });

  if (modelSwitchEl) {
    modelSwitchEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-model]');
      if (!btn) return;
      var m = btn.getAttribute('data-model');
      if (m === S.model) return;
      S.model = m;
      st.shift = false; st.alpha = false; st.sto = false;
      closeOverlay();
      if (m === '580' && (st.mode === 'mathbox' || st.mode === 'geom')) setMode('calc');
      save(); afterSetup();
    });
  }

  var PHYS = {
    '0': 'i:0', '1': 'i:1', '2': 'i:2', '3': 'i:3', '4': 'i:4', '5': 'i:5', '6': 'i:6', '7': 'i:7', '8': 'i:8', '9': 'i:9',
    '.': 'i:.', ',': 'i:comma', ';': 'i:comma', '+': 'i:add', '-': 'i:sub', '*': 'i:mul', '/': 'i:div', '^': 'i:pow', '(': 'i:lp', ')': 'i:rp',
    '!': 'i:fact', '%': 'i:pct', 'x': 'i:var_x', 'X': 'i:var_x', 'y': 'i:var_y', 'p': 'i:pi', 'e': 'i:e', 's': 'i:f_sin', 'c': 'i:f_cos',
    't': 'i:f_tan', 'l': 'i:f_ln', 'g': 'i:f_log', 'r': 'i:f_sqrt', 'i': 'i:i', 'A': 'i:var_A', 'B': 'i:var_B', 'C': 'i:var_C', 'D': 'i:var_D',
    'F': 'i:var_F', 'M': 'i:var_M', '=': 'c:eq', 'Enter': 'c:eq', 'Backspace': 'c:del', 'Escape': 'c:ac', 'Delete': 'c:ac',
    'ArrowLeft': 'c:left', 'ArrowRight': 'c:right', 'ArrowUp': 'c:up', 'ArrowDown': 'c:down',
    'q': 'c:qr', 'Q': 'c:qr'
  };
  document.addEventListener('keydown', function (ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var t = ev.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) {
      if (ev.key === 'Enter' && t.classList.contains('kp')) { ev.preventDefault(); routeToInput(t, 'c:eq'); }
      return;
    }
    var act = PHYS[ev.key];
    if (S.decComma) { if (ev.key === ',') act = 'i:.'; else if (ev.key === ';') act = 'i:comma'; }
    if (st.mode === 'base' && /^[a-fA-F]$/.test(ev.key)) act = 'i:h' + ev.key.toUpperCase();
    if (!act) return;
    ev.preventDefault();
    KEYMAP.__phys = { m: ['', act] };
    press('__phys');
  });

  function postSize() {
    try { if (window.parent && window.parent !== window) window.parent.postMessage({ mt580x: 'size', h: document.documentElement.scrollHeight }, '*'); } catch (e) { /* */ }
  }
  window.addEventListener('resize', function () { render(); postSize(); });
  if (window.ResizeObserver) { try { new ResizeObserver(function () { postSize(); }).observe(calcEl); } catch (e) { /* */ } }

  // ------------------------------------------------------------------
  // Khởi động
  // ------------------------------------------------------------------
  function applyTheme() {
    calcEl.classList.remove('th-modern', 'th-cw-blue', 'th-cw-pink', 'th-dark', 'th-classic', 'model-580', 'model-880');
    calcEl.classList.add('th-' + (S.theme || 'modern'));
    calcEl.classList.add('model-' + (S.model || '580'));
    if (modelNameEl) modelNameEl.textContent = S.model === '880' ? 'fx-880BTG' : 'fx-580VN X';
    if (modelSwitchEl) {
      modelSwitchEl.querySelectorAll('[data-model]').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-model') === S.model);
      });
    }
    try {
      if (window.parent && window.parent !== window) window.parent.postMessage({ mt580x: 'model', model: S.model }, '*');
    } catch (e) { /* */ }
  }
  applyTheme();
  buildKeys();
  if (!MODES_ALL.some(function (m) { return m[0] === st.mode; })) st.mode = 'calc';
  setMode(st.mode);
  render();
  setTimeout(postSize, 50);

  // ------------------------------------------------------------------
  // Cầu nối CHỈ ĐỌC cho Learning Mode (learn.js) — không đổi luồng tính
  // ------------------------------------------------------------------
  window.CalcApp = {
    Core: Core,
    currentTokens: function () { return ((st.view === 'result' || st.view === 'error') && st.lastTokens ? st.lastTokens : st.tokens).slice(); },
    get mode() { return st.mode; },
    get view() { return st.view; },
    get angle() { return S.angle; },
    history: function () { return st.hist.filter(function (h) { return h.mode === st.mode; }).map(function (h) { return { tokens: h.tokens.slice(), value: h.value }; }); },
    parse: function (toks) { return parseTokens(toks); },
    ctx: function () { return ctx(); },
    fmt: function (v, decimal) { return Core.format(v, sOpts(), { decimal: !!decimal }); },
    exprHtml: function (toks) { return renderTokens(toks, -1, false); },
    // Gọi lại 1 biểu thức vào màn hình để SỬA (không tự tính) — như phím ▲ lịch sử
    recall: function (toks) {
      if (PANEL_MODES[st.mode] || st.prompt) return false;
      st.tokens = toks.slice(); st.cur = st.tokens.length; st.view = 'edit'; st.err = null; st.result = null; render(); return true;
    }
  };

  window.addEventListener('message', function (ev) {
    var d = ev.data;
    if (!d || d.mt580x !== 'cmd') return;
    if (d.cmd === 'ac') { cmd('ac'); render(); }
    if (d.cmd === 'model' && (d.model === '580' || d.model === '880')) {
      S.model = d.model; save(); afterSetup();
    }
  });
})();
