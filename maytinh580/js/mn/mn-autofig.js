/* =====================================================================
 *  MathNote Studio — Nhập đề → tự dựng hình (2D · Olympiad · 3D · Đồ thị)
 *  Đọc đề bài tiếng Việt (từ SGK đến đề HSG/Olympiad nhiều ý, copy PDF,
 *  kèm LaTeX/ký hiệu hình học), dựng bằng mô hình hình học động MN.Geo,
 *  MN.Solid hoặc MN.Graph. Hình dựng ra giữ nguyên mọi quan hệ kéo thả.
 * ===================================================================== */
(function (root) {
  'use strict';
  var MN = root.MN, U = MN.U;

  // ---------------- chuẩn hoá văn bản ----------------
  function noAcc(s) {
    return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  }

  function prep(raw) {
    var s = String(raw || '').normalize('NFC')
      .replace(/[’`´]/g, "'").replace(/[−–—]/g, '-')
      // Ký hiệu góc đứng riêng hoặc dạng LaTeX / Unicode trước khi khử dấu
      .replace(/\\(?:wide)?hat\s*\{\s*([^}]+?)\s*\}/g, ' goc $1 ')
      .replace(/\\angle\s*\{\s*([^}]+?)\s*\}/g, ' goc $1 ')
      .replace(/\\angle\s+/g, ' goc ')
      .replace(/[∠∡]/g, ' goc ')
      .replace(/(^|[\s=(,:;])\u0302\s*/g, '$1goc ')
      .replace(/⊥/g, ' vuong goc voi ').replace(/∥|\/\//g, ' song song voi ')
      .replace(/∈/g, ' thuoc ').replace(/≡/g, ' trung ').replace(/≠|\\neq/g, ' khac ')
      .replace(/\\?(?:Delta)\b(?!\s*[A-Z]{2})|[Δ∆](?!\s*[A-Z]{2})/g, ' delta ')
      .replace(/△|Δ|∆/g, 'tam giac ').replace(/\u00a0/g, ' ');

    s = noAcc(s)
      .replace(/(\d),(\d)/g, '$1.$2')
      // Gộp các dòng bị ngắt giữa câu khi copy từ PDF (chỉ giữ ngắt dòng trước mục 1., 2., a), b)...)
      .replace(/\r?\n(?=\s*(?:[1-9]\d*[.)]\s|[a-e]\)\s|[•\-*]\s))/g, '\n')
      .replace(/\r?\n+/g, ' ')
      // Bỏ phần tiêu đề "Bài toán 100. (HSGS V2 2018)" ở đầu đề
      .replace(/^\s*(?:bai\s*(?:toan\s*)?\d+|cau\s*\d+|vi du\s*\d+)\s*[.:]?\s*(?:\([^)]{1,45}\)\s*)?/i, '');

    // vectơ: \vec{AB}, \overrightarrow{AB}, AB→, "vectơ AB" → "→AB"
    s = s.replace(/\\frac\s*\{\s*(\d+)\s*\}\s*\{\s*(\d+)\s*\}/g, '$1/$2')
      .replace(/\\?(?:overrightarrow|vec)\s*\{\s*([A-Z0-9'\s]+?)\s*\}/g, function (m, a) { return '→' + a.replace(/\s/g, ''); })
      .replace(/\\(?:overrightarrow|vec)\s+([A-Z0-9])/g, '→$1')
      .replace(/([A-Z]'?\d?[A-Z]'?\d?)\u20d7/g, '→$1')
      .replace(/([A-Z]'?\d?[A-Z]'?\d?)\s*→(?![A-Z0-9])/g, '→$1')
      .replace(/→\s+/g, '→')
      .replace(/\b[Vv]ec(?:to|tor)?\s+((?:[A-Z]'?\d?[A-Z]'?\d?|0)(?:\s*(?:,|va)\s*(?:[A-Z]'?\d?[A-Z]'?\d?|0)(?![A-Za-z]))*)/g, function (m, list) {
        return list.replace(/([A-Z]'?\d?[A-Z]'?\d?|\b0\b)/g, '→$1');
      });

    // Chữ thường hóa các từ tiếng Việt (giữ nguyên ký hiệu điểm viết hoa)
    s = s.replace(/\b([A-Z])([a-z]+)\b/g, function (m, a, b) {
      return /^[xyzt]$/.test(b) ? m : a.toLowerCase() + b;
    });
    // Dọn khoảng trắng thừa trước dấu câu (ví dụ "tại P ." -> "tại P.")
    s = s.replace(/\s+([.,;?)])/g, '$1');
    // Ghép tên điểm bị tách khoảng trắng khi copy từ PDF: "M AB" -> "MAB", "M K" -> "MK", "P QR" -> "PQR"
    var reJoin = /(^|[\s(,=<>+*-])([A-Z](?:'|_?\d)?)\s+(?=[A-Z](?:'|_?\d)?(?![a-z0-9]))/g;
    while (reJoin.test(s)) {
      reJoin.lastIndex = 0;
      s = s.replace(reJoin, '$1$2');
    }
    s = s.replace(/[ \t]+/g, ' ').trim();
    return s;
  }

  // Tách các mệnh đề dựng hình, giữ lại giả thiết ở từng ý (1., 2., a), b)...) và bỏ câu kết luận ("Chứng minh...", "Tính...")
  function constructionPart(s) {
    s = String(s)
      .replace(/\(([^()]*)\)/g, function (m, g) { return '(' + g.replace(/;/g, '\x01').replace(/\./g, '\x02') + ')'; })
      .replace(/(^|\s)(?:[1-9]\d*\.(?=\s)|[a-e]\)(?=\s))/g, '\n§PART§ ');
    var parts = s.split(/(?:\.\s|\.$|;|\n|\?)/);
    var keep = [], proving = false;
    var VERB = /^(?:goi|ke|ve|lay|cho|tren|qua|tu|duong thang|duong tron|tiep tuyen|noi|keo dai|dung|diem|hai duong|cac duong|tam giac|tu giac|ngu giac|luc giac)\b/;
    parts.forEach(function (p) {
      var q = p.replace(/\x01/g, ';').replace(/\x02/g, '.').trim();
      if (!q) return;
      if (q.indexOf('§PART§') === 0) {
        proving = false;
        q = q.slice(6).trim();
        if (!q) return;
      }
      if (proving && !VERB.test(q)) return;
      var cut = q.search(/,?\s*(?:chung minh|chung to|cmr|tinh|so sanh|hoi|tim\b(?!.*sao cho)|cho biet|hay xac dinh\b(?!.*sao cho))\b/);
      if (cut === 0) { proving = true; return; }
      if (cut > 0) { q = q.slice(0, cut); proving = true; }
      if (q.trim()) keep.push(q.trim());
    });
    return keep;
  }

  function num(s) { return parseFloat(String(s).replace(',', '.')); }
  function allClauses(s) { return s.split(/(?:\.\s|\.$|;|\n|\?)/).map(function (p) { return p.trim(); }).filter(Boolean); }
  function coef(c) {
    if (c == null) return 1;
    c = String(c).replace(/[()\s]/g, '');
    if (c === '' || c === '+') return 1;
    if (c === '-') return -1;
    var m = /^([+-]?)(\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/.exec(c);
    if (!m) return NaN;
    var v = num(m[2]) / (m[3] ? num(m[3]) : 1);
    return m[1] === '-' ? -v : v;
  }

  // ---------------- tiện ích regex ----------------
  var PN = "[A-Z](?:'|_?\\d)?";
  var SG = '(' + PN + ')(' + PN + ')';
  function names(s) { return (String(s).match(new RegExp(PN, 'g')) || []); }
  function pairs(s) {
    return String(s).split(/\s*(?:,|\bva\b|\bvoi\b)\s*/).map(function (t) {
      var n = names(t.trim());
      return n.length === 2 ? n : null;
    }).filter(Boolean);
  }
  function lens(s) {
    var L = {}, re = new RegExp(SG + '\\s*=\\s*(\\d+(?:\\.\\d+)?)(?![A-Za-z\\d])', 'g'), m;
    while ((m = re.exec(s))) L[m[1] + m[2]] = num(m[3]);
    return L;
  }

  // ---------------- bộ dựng 2D ----------------
  function Builder() {
    this.objs = []; this.nid = 1; this.pts = {}; this.circles = {}; this.circKeys = {};
    this.named = {}; this.namedEnds = {};
    this.log = []; this.segKeys = {}; this.lines = {}; this.ext = [];
    this.tick = 0; this.tri = null; this.quad = null; this.poly = null; this.lens = {};
  }
  var B = Builder.prototype;
  B.add = function (t, d, p, s, n, aux) {
    var o = { id: 'g' + (this.nid++), t: t, d: d || [], p: p || {}, s: s || {}, n: n || ('o' + this.nid) };
    if (aux) o.aux = true;
    this.objs.push(o);
    return o.id;
  };
  B.has = function (n) { return !!this.pts[n]; };
  B.P = function (n) { return this.pts[n]; };
  B.free = function (n, x, y) {
    if (this.pts[n]) return this.pts[n];
    this.pts[n] = this.add('free', [], { x: x, y: y }, {}, n);
    return this.pts[n];
  };
  B.point = function (t, d, p, n, s) {
    this.pts[n] = this.add(t, d, p, s || {}, n);
    return this.pts[n];
  };
  B.seg = function (a, b, s) {
    if (!a || !b || a === b || !this.has(a) || !this.has(b)) return;
    var k = [a, b].sort().join('|');
    if (this.segKeys[k]) return this.segKeys[k];
    this.segKeys[k] = this.add('seg', [this.pts[a], this.pts[b]], {}, s || {}, 'o' + this.nid);
    return this.segKeys[k];
  };
  B.segId = function (a, b) {
    this.seg(a, b);
    var k = [a, b].sort().join('|'), id = this.segKeys[k];
    if (id !== 'poly') return id;
    this.auxSeg = this.auxSeg || {};
    if (!this.auxSeg[k]) this.auxSeg[k] = this.add('seg', [this.pts[a], this.pts[b]], {}, {}, 's' + this.nid, true);
    return this.auxSeg[k];
  };
  B.line = function (a, b) {
    var k = a + '|' + b;
    if (!this.lines[k]) this.lines[k] = this.add('line', [this.pts[a], this.pts[b]], {}, {}, 'l' + this.nid, true);
    return this.lines[k];
  };
  B.right = function (a, v, c) { if (this.has(a) && this.has(v) && this.has(c)) this.add('angmark', [this.pts[a], this.pts[v], this.pts[c]], { right: true }, {}, 'o' + this.nid); };
  B.ticks = function (a, b, k) { this.add('segmark', [this.pts[a], this.pts[b]], { k: k }, {}, 'o' + this.nid); };
  B.angMark = function (a, v, c, k) { if (this.has(a) && this.has(v) && this.has(c)) this.add('angmark', [this.pts[a], this.pts[v], this.pts[c]], { k: k || 1 }, {}, 'o' + this.nid); };
  B.parMark = function (a, b, k) { if (this.has(a) && this.has(b)) this.add('parmark', [this.line(a, b)], { k: k || 1 }, {}, 'o' + this.nid); };
  B.say = function (t) { if (this.log.indexOf(t) < 0) this.log.push(t); };
  B.mid = function (n, a, b) {
    if (!this.has(a) || !this.has(b) || this.has(n)) return false;
    this.point('mid', [this.pts[a], this.pts[b]], {}, n);
    this.tick = (this.tick % 3) + 1;
    this.ticks(a, n, this.tick); this.ticks(n, b, this.tick);
    this.seg(a, b);
    this.say(n + ' là trung điểm ' + a + b);
    return true;
  };
  B.foot = function (n, p, a, b, quiet) {
    if (!this.has(p) || !this.has(a) || !this.has(b)) return false;
    if (!this.has(n)) this.point('foot', [this.pts[p], this.line(a, b)], {}, n);
    this.seg(p, n); this.seg(a, b);
    this.right(p, n, a === n ? b : a);
    this.ext.push([n, a, b]);
    if (!quiet) this.say(p + n + ' ⊥ ' + a + b + ' tại ' + n);
    return true;
  };
  B.inter = function (n, l1, l2) {
    if (this.has(n)) return false;
    var ok = l1.concat(l2).every(this.has, this);
    if (!ok) return false;
    this.point('inter', [this.line(l1[0], l1[1]), this.line(l2[0], l2[1])], { k: 0 }, n);
    this.seg(l1[0], l1[1]); this.seg(l2[0], l2[1]);
    this.ext.push([n, l1[0], l1[1]], [n, l2[0], l2[1]]);
    this.say(n + ' là giao điểm của ' + l1.join('') + ' và ' + l2.join(''));
    return true;
  };
  B.reflect = function (n, a, m) {
    if (!this.has(a) || !this.has(m) || this.has(n)) return false;
    this.point('trans', [this.pts[m], this.pts[a], this.pts[m]], {}, n);
    this.seg(a, n);
    this.tick = (this.tick % 3) + 1; this.ticks(a, m, this.tick); this.ticks(m, n, this.tick);
    this.say(n + ' đối xứng với ' + a + ' qua ' + m);
    return true;
  };
  B.reflectLine = function (n, a, p, q) {
    if (!this.has(a) || !this.has(p) || !this.has(q) || this.has(n)) return false;
    var f = this.add('foot', [this.pts[a], this.line(p, q)], {}, {}, 'f' + this.nid, true);
    this.point('trans', [f, this.pts[a], f], {}, n);
    this.objs.push({ id: 'g' + (this.nid++), t: 'seg', d: [this.pts[a], this.pts[n]], p: {}, s: { dash: true }, n: 'o' + this.nid });
    this.seg(p, q);
    this.say(n + ' đối xứng với ' + a + ' qua ' + p + q);
    return true;
  };
  B.on = function (n, a, b, t) {
    if (this.has(n) || !this.has(a) || !this.has(b)) return false;
    var sid = this.segId(a, b);
    this.point('on', [sid], { t: t == null ? 0.38 : t }, n);
    this.say(n + ' thuộc ' + a + b);
    return true;
  };
  B.ensureNamedLine = function (name, x1, y1, x2, y2, opts) {
    if (!name) return null;
    if (this.named[name]) return this.named[name];
    var p1 = this.add('free', [], { x: x1, y: y1 }, { hide: true }, '_' + name + '1', true);
    var p2 = this.add('free', [], { x: x2, y: y2 }, { hide: true }, '_' + name + '2', true);
    var st = Object.assign({ label: true, color: '#1f2937' }, (opts && opts.style) || {});
    var lid = this.add('line', [p1, p2], {}, st, name);
    this.named[name] = lid;
    this.namedEnds[name] = [p1, p2];
    return lid;
  };
  B.pointOnNamedLine = function (ptName, lineName, avoidPtName, offsetDist) {
    if (this.has(ptName) || !this.named[lineName]) return false;
    var lid = this.named[lineName];
    var M = MN.Geo.makeModel({ objs: this.objs });
    M.recompute();
    var L = M.V(lid);
    if (!L || (!L.d.x && !L.d.y)) return false;
    var dd = L.d.x * L.d.x + L.d.y * L.d.y;
    var ref = (avoidPtName && this.has(avoidPtName) && M.V(this.pts[avoidPtName])) || null;
    if (!ref) {
      var circO = Object.keys(this.circles)[0];
      if (circO && this.has(circO)) ref = M.V(this.pts[circO]);
    }
    ref = ref || L.p;
    var tRef = ((ref.x - L.p.x) * L.d.x + (ref.y - L.p.y) * L.d.y) / dd;
    var tTarget = tRef + (offsetDist || 3.9) / Math.sqrt(dd);
    this.point('on', [lid], { t: tTarget }, ptName);
    this.say(ptName + ' thuộc đường thẳng ' + lineName);
    return true;
  };

  // ---------------- hình cơ sở ----------------
  function getLen(L, a, b) { return L[a + b] || L[b + a] || null; }
  function triangleCoords(names3, kind, apex, L) {
    var V = apex && names3.indexOf(apex) >= 0 ? apex : names3[0];
    var rest = names3.filter(function (x) { return x !== V; });
    var U1 = rest[0], W = rest[1];
    var lu = getLen(L, V, U1), lw = getLen(L, V, W), lb = getLen(L, U1, W), c = {};
    var P = function (x, y) { return { x: x, y: y }; };
    if (kind === 'deu') { var s = lu || lw || lb || L._side || 5; c[U1] = P(-s / 2, 0); c[W] = P(s / 2, 0); c[V] = P(0, s * Math.sqrt(3) / 2); }
    else if (kind === 'vuongcan') { var l = lu || lw || (lb ? lb / Math.SQRT2 : 4); var bb = l * Math.SQRT2; c[U1] = P(-bb / 2, 0); c[W] = P(bb / 2, 0); c[V] = P(0, bb / 2); }
    else if (kind === 'vuong') {
      var p = lu, q = lw;
      if (lb && p && !q) q = Math.sqrt(Math.max(0.01, lb * lb - p * p));
      if (lb && q && !p) p = Math.sqrt(Math.max(0.01, lb * lb - q * q));
      if (!p && !q) { if (lb) { p = lb * 0.6; q = lb * 0.8; } else { p = 3; q = 4; } }
      if (!p) p = q * 0.75; if (!q) q = p * 4 / 3;
      var h = Math.sqrt(p * p + q * q);
      c[U1] = P(0, 0); c[W] = P(h, 0); c[V] = P(p * p / h, p * q / h);
    } else if (kind === 'can') {
      var l2 = lu || lw || 5, b2 = lb || Math.min(6, l2 * 1.2);
      if (b2 >= 2 * l2) b2 = l2;
      c[U1] = P(-b2 / 2, 0); c[W] = P(b2 / 2, 0); c[V] = P(0, Math.sqrt(l2 * l2 - b2 * b2 / 4));
    } else if (lu && lw && lb && lu + lw > lb && lu + lb > lw && lw + lb > lu) {
      var x = (lu * lu - lw * lw + lb * lb) / (2 * lb);
      c[U1] = P(0, 0); c[W] = P(lb, 0); c[V] = P(x, Math.sqrt(Math.max(0, lu * lu - x * x)));
    } else if (kind === 'tu') { c[U1] = P(0, 0); c[W] = P(7, 0); c[V] = P(2.2, 1.6); }
    else { c[U1] = P(0, 0); c[W] = P(6.4, 0); c[V] = P(2.2, 4.3); }
    return c;
  }

  function quadCoords(names4, kind, L) {
    var A = names4[0], Bn = names4[1], C = names4[2], D = names4[3], P = function (x, y) { return { x: x, y: y }; }, c = {};
    var ab = getLen(L, A, Bn) || getLen(L, C, D), bc = getLen(L, Bn, C) || getLen(L, A, D);
    var pts;
    if (kind === 'vuong') { var s = ab || bc || L._side || 4; pts = [P(0, s), P(s, s), P(s, 0), P(0, 0)]; }
    else if (kind === 'chunhat') { var a = ab || 6, b = bc || 4; pts = [P(0, b), P(a, b), P(a, 0), P(0, 0)]; }
    else if (kind === 'thoi') { var r = ab || L._side || 5; pts = [P(r * 0.6, r * 0.8), P(r * 1.6, r * 0.8), P(r, 0), P(0, 0)]; }
    else if (kind === 'binhhanh') { var a2 = ab || 5, h = bc ? Math.min(bc * 0.9, 3.2) : 3; pts = [P(1.6, h), P(1.6 + a2, h), P(a2, 0), P(0, 0)]; }
    else if (kind === 'thangcan') pts = [P(1.6, 3), P(4.6, 3), P(6.2, 0), P(0, 0)];
    else if (kind === 'thangvuong') pts = [P(0, 3), P(3.6, 3), P(6, 0), P(0, 0)];
    else if (kind === 'thang') pts = [P(1.2, 3), P(4.4, 3), P(6.4, 0), P(0, 0)];
    else pts = [P(0.6, 3.6), P(5, 4.2), P(6.2, 0), P(0, 0)];
    c[A] = pts[0]; c[Bn] = pts[1]; c[C] = pts[2]; c[D] = pts[3];
    return c;
  }

  // Giải bộ góc nội tiếp (tổng quát cho tam giác, tứ giác, ngũ giác, lục giác, đa giác n đỉnh)
  // kèm ràng buộc dây song song XY // ZW nếu có (lưu động bằng phép dựng song song cắt đường tròn!)
  function buildCyclicPolygon(bld, verts, centerName, radius, parPair) {
    var n = verts.length, R = radius || 3.8;
    bld.free(centerName, 0, 0);
    var cid = bld.add('circR', [bld.pts[centerName]], { r: R }, {}, '(' + centerName + ')');
    bld.circles[centerName] = cid;

    // Góc khởi tạo lệch đều tự nhiên (tránh đối xứng ngẫu nhiên)
    var degs;
    if (n === 3) degs = [104, 214, 330];
    else if (n === 4) degs = [132, 212, 318, 42];
    else if (n === 5) degs = [105, 168, 224, 324, 20];
    else {
      degs = [];
      for (var i = 0; i < n; i++) degs.push((105 + i * (360 / n) + (i % 2 ? 7 : -5)) % 360);
    }

    var dynVertex = null; // { target, ref1, ref2, through }
    if (parPair) {
      var u1 = parPair[0][0], v1 = parPair[0][1], u2 = parPair[1][0], v2 = parPair[1][1];
      var iu1 = verts.indexOf(u1), iv1 = verts.indexOf(v1), iu2 = verts.indexOf(u2), iv2 = verts.indexOf(v2);
      if (iu1 >= 0 && iv1 >= 0 && iu2 >= 0 && iv2 >= 0) {
        // Giữ 3 đỉnh u1, v1, u2 tự do trên (O) theo góc đẹp sao cho đỉnh thứ 4 v2 nằm đúng cung giữa các đỉnh kề
        // Với ngũ giác lồi CD // BE hoặc tứ giác thang AB // CD, tìm hoán vị góc bảo toàn thứ tự ngược chiều kim đồng hồ
        var idxSet = [0, 1, 2, 3, 4].slice(0, n);
        var sumTarget, targetDeg, iTarget = iv2;
        if (n === 4) {
          // Tứ giác thang nội tiếp: 2 dây song song có tổng góc bằng nhau
          degs[iu1] = 148; degs[iv1] = 36; degs[iu2] = 216;
          sumTarget = degs[iu1] + degs[iv1];
          targetDeg = ((sumTarget - degs[iu2]) % 360 + 360) % 360;
          degs[iv2] = targetDeg;
        } else if (n === 5) {
          // Chọn góc tổng quát dựa trên vị trí vòng tròn của 2 dây song song
          var step = 360 / n;
          var rotDeg = 104 - (iu1 * step);
          var baseAngles = idxSet.map(function (k) { return (rotDeg + k * step + (k % 2 ? 4 : -4) + 720) % 360; });
          // Đặt u1, v1 sao cho dây (u2, v2) đối xứng qua trục vuông góc với dây (u1, v1)
          var mid1 = (baseAngles[iu1] + baseAngles[iv1]) / 2;
          // Ép đường kính đối xứng qua hợp góc hợp lý bằng chỉnh đối xứng chuẩn khi 2 dây tách biệt
          var cSum = degs[iu1] + degs[iv1];
          var dTry = ((cSum - degs[iu2]) % 360 + 360) % 360;
          // Kiểm tra thứ tự vòng quanh đơn điệu không trùng
          var prevI = (iTarget - 1 + n) % n, nextI = (iTarget + 1) % n;
          var angPrev = degs[prevI], angNext = degs[nextI];
          function ccwDist(a, b) { return ((b - a) % 360 + 360) % 360; }
          if (!(ccwDist(angPrev, dTry) > 18 && ccwDist(angPrev, dTry) < ccwDist(angPrev, angNext) - 18)) {
            // Căn chỉnh lại đều quanh trục phân giác hai dây song song để bảo đảm đa giác lồi đúng thứ tự
            var gapA = ccwDist(baseAngles[iv1], baseAngles[iu1]);
            degs[iu1] = 166; degs[iv1] = 18;
            // Sắp lại các đỉnh còn lại theo đúng thứ tự vòng
            var span1 = ccwDist(iu1, iv1);
            var span2 = n - span1;
            var freeBetween = [], afterBoth = [];
            for (var kk = 1; kk < span1; kk++) freeBetween.push((iu1 + kk) % n);
            for (var kk2 = 1; kk2 < span2; kk2++) afterBoth.push((iv1 + kk2) % n);
            if (freeBetween.length >= 2) {
              degs[freeBetween[0]] = 222;
              degs[freeBetween[freeBetween.length - 1]] = 326;
              if (freeBetween.length === 3) degs[freeBetween[1]] = 274;
            }
            if (afterBoth.length >= 1) {
              afterBoth.forEach(function (idxA, jj) {
                degs[idxA] = 18 + (166 - 18) * (jj + 1) / (afterBoth.length + 1);
              });
            }
          }
        }
        dynVertex = { target: v2, through: u2, ref1: u1, ref2: v1 };
      }
    }

    verts.forEach(function (nm, idx) {
      if (dynVertex && nm === dynVertex.target) return;
      bld.point('on', [cid], { t: degs[idx] * Math.PI / 180 }, nm);
    });
    if (dynVertex) {
      var parL = bld.add('par', [bld.line(dynVertex.ref1, dynVertex.ref2), bld.pts[dynVertex.through]], {}, {}, 'l' + bld.nid, true);
      bld.point('inter', [parL, cid, bld.pts[dynVertex.through]], { k: 0 }, dynVertex.target);
      bld.parMark(dynVertex.ref1, dynVertex.ref2, 1);
      bld.parMark(dynVertex.through, dynVertex.target, 1);
    }

    bld.add('poly', verts.map(function (v) { return bld.pts[v]; }), {}, {}, 'P');
    verts.forEach(function (v, i) {
      bld.segKeys[[v, verts[(i + 1) % n]].sort().join('|')] = 'poly';
    });
    bld.poly = verts;
    if (n === 3) bld.tri = verts;
    if (n === 4) bld.quad = verts;
    return cid;
  }

  // ---------------- phân tích đề 2D ----------------
  function build2D(text) {
    var s = prep(text), bld = new Builder(), cl = constructionPart(s), all = cl.join('. ');
    var L = lens(all), base = null;
    var mside = /(?:deu|vuong|thoi)\s+canh\s+(?:bang\s+)?(?:a\s*=\s*)?(\d+(?:\.\d+)?)/.exec(all);
    if (mside) L._side = num(mside[1]);
    bld.lens = L;

    var firstClause = cl[0] || all;

    // 1. Hình cơ sở tổng quát (2 đường tròn, n-giác nội tiếp, ngũ/lục/đa giác, tứ giác, tam giác, đường tròn)
    var reTwoCirc = new RegExp('hai\\s+duong\\s+tron\\s*\\(\\s*(' + PN + ')\\s*(?:;\\s*([^)]*))?\\)\\s*va\\s*(?:duong tron\\s*)?\\(\\s*(' + PN + ')\\s*(?:;\\s*([^)]*))?\\)');
    var reNg = new RegExp('(ngu giac|luc giac|that giac|bat giac|da giac)(?:\\s+(?:loi|deu|noi tiep))?\\s+((?:' + PN + '\\s*(?:,|\\s)?\\s*){4,8}' + PN + ')(?![A-Z])');
    var reTri = new RegExp('tam giac\\s+(?:(deu|nhon|tu|vuong can|vuong|can)\\s+)?(' + PN + ')(' + PN + ')(' + PN + ')(?![A-Z])(?:\\s*(?:\\((?:[^)]*)\\))?\\s*(?:co\\s+)?(?:(deu|nhon|vuong can|vuong|can)(?:\\s+tai\\s+(' + PN + '))?))?');
    var reQuad = new RegExp('(hinh vuong|hinh chu nhat|hinh binh hanh|hinh thoi|hinh thang vuong|hinh thang can|hinh thang|tu giac(?:\\s+loi)?)\\s+(' + PN + ')(' + PN + ')(' + PN + ')(' + PN + ')(?![A-Z])');
    var reCirc = new RegExp('duong tron\\s*(?:\\(\\s*(' + PN + ')\\s*(?:;\\s*([^)]*))?\\)|tam\\s+(' + PN + ')(?:\\s*,?\\s*ban kinh\\s*(?:R\\s*=\\s*)?(\\d+(?:\\.\\d+)?))?)');

    var m2c = reTwoCirc.exec(all), mng = reNg.exec(all), mt = reTri.exec(all), mq = reQuad.exec(all), mc = reCirc.exec(all);
    var first = [m2c && m2c.index, mng && mng.index, mt && mt.index, mq && mq.index, mc && mc.index].filter(function (x) { return x != null; });
    first = first.length ? Math.min.apply(null, first) : -1;

    // Kiểm tra đa giác đầu tiên có nội tiếp (O) và có điều kiện dây song song trong câu 1 hay không
    var mInsc = new RegExp('noi tiep\\s+(?:duong tron\\s*)?(?:\\(\\s*(' + PN + ')\\s*\\)|tam\\s+(' + PN + '))').exec(firstClause);
    var mParCond = new RegExp(SG + '\\s+song song\\s+(?:voi\\s+)?' + SG).exec(firstClause);
    var parPair = mParCond ? [[mParCond[1], mParCond[2]], [mParCond[3], mParCond[4]]] : null;

    if (m2c && m2c.index === first) {
      var o1 = m2c[1], o2 = m2c[3];
      var r1 = (m2c[2] && /\d/.test(m2c[2])) ? num(m2c[2].match(/\d+(?:\.\d+)?/)[0]) : 3.2;
      var r2 = (m2c[4] && /\d/.test(m2c[4])) ? num(m2c[4].match(/\d+(?:\.\d+)?/)[0]) : 2.6;
      var distCC = /tiep xuc ngoai/.test(all) ? (r1 + r2) : /tiep xuc trong/.test(all) ? Math.abs(r1 - r2) : (r1 + r2) * 0.68;
      bld.free(o1, -distCC / 2, 0); bld.free(o2, distCC / 2, 0);
      bld.circles[o1] = bld.add('circR', [bld.pts[o1]], { r: r1 }, {}, '(' + o1 + ')');
      bld.circles[o2] = bld.add('circR', [bld.pts[o2]], { r: r2 }, { color: '#0369a1' }, '(' + o2 + ')');
      base = 'hai đường tròn (' + o1 + ') và (' + o2 + ')';
    } else if (mng && mng.index === first) {
      var vNames = names(mng[2]);
      if (vNames.length >= 5) {
        if (mInsc) {
          var oc = mInsc[1] || mInsc[2] || 'O';
          buildCyclicPolygon(bld, vNames, oc, 3.8, parPair);
          base = (mng[1] === 'luc giac' ? 'lục giác ' : 'ngũ giác ') + vNames.join('') + ' nội tiếp (' + oc + ')' + (parPair ? ', ' + parPair[0].join('') + ' ∥ ' + parPair[1].join('') : '');
        } else {
          var Rn = 3.5;
          vNames.forEach(function (vn, i) {
            var a = (Math.PI / 2 + i * 2 * Math.PI / vNames.length);
            bld.free(vn, Rn * Math.cos(a), Rn * Math.sin(a));
          });
          bld.add('poly', vNames.map(function (v) { return bld.pts[v]; }), {}, {}, 'P');
          vNames.forEach(function (v, i) { bld.segKeys[[v, vNames[(i + 1) % vNames.length]].sort().join('|')] = 'poly'; });
          bld.poly = vNames;
          base = (mng[1] === 'luc giac' ? 'lục giác ' : 'đa giác ') + vNames.join('');
        }
      }
    } else if (mq && mq.index === first) {
      var kq = { 'hinh vuong': 'vuong', 'hinh chu nhat': 'chunhat', 'hinh binh hanh': 'binhhanh', 'hinh thoi': 'thoi', 'hinh thang vuong': 'thangvuong', 'hinh thang can': 'thangcan', 'hinh thang': 'thang' }[mq[1].replace(/\s+/g, ' ')] || 'tugiac';
      var qn = [mq[2], mq[3], mq[4], mq[5]];
      if (mInsc) {
        var oq = mInsc[1] || mInsc[2] || 'O';
        var qPar = parPair || ((kq === 'thang' || kq === 'thangcan') ? [[qn[0], qn[1]], [qn[3], qn[2]]] : null);
        buildCyclicPolygon(bld, qn, oq, 3.6, qPar);
        base = 'tứ giác ' + qn.join('') + ' nội tiếp (' + oq + ')' + (qPar ? ', ' + qPar[0].join('') + ' ∥ ' + qPar[1].join('') : '');
      } else {
        var qc = quadCoords(qn, kq, L);
        qn.forEach(function (n) { bld.free(n, qc[n].x, qc[n].y); });
        bld.add('poly', qn.map(function (n) { return bld.pts[n]; }), {}, {}, 'P');
        qn.forEach(function (n, i) { bld.segKeys[[n, qn[(i + 1) % 4]].sort().join('|')] = 'poly'; });
        if (kq === 'vuong' || kq === 'chunhat') bld.right(qn[2], qn[3], qn[0]);
        if (kq === 'thangvuong') { bld.right(qn[1], qn[0], qn[3]); bld.right(qn[0], qn[3], qn[2]); }
        if (kq === 'vuong' || kq === 'thoi') qn.forEach(function (n, i) { bld.ticks(n, qn[(i + 1) % 4], 1); });
        bld.quad = qn; bld.poly = qn;
        base = { vuong: 'hình vuông', chunhat: 'hình chữ nhật', binhhanh: 'hình bình hành', thoi: 'hình thoi', thangvuong: 'hình thang vuông', thangcan: 'hình thang cân', thang: 'hình thang', tugiac: 'tứ giác' }[kq] + ' ' + qn.join('');
      }
    } else if (mt && mt.index === first) {
      var kind = mt[1] || mt[5] || '', tn = [mt[2], mt[3], mt[4]], apex = mt[6] || null;
      var mk = new RegExp('(vuong can|vuong|can|deu)\\s+tai\\s+(' + PN + ')').exec(all.slice(mt.index, mt.index + 160));
      if (mk) { kind = mk[1]; apex = mk[2]; }
      kind = kind.replace(' ', '');
      var tc = triangleCoords(tn, kind, apex, L);
      tn.forEach(function (n) { bld.free(n, tc[n].x, tc[n].y); });
      bld.add('poly', tn.map(function (n) { return bld.pts[n]; }), {}, {}, 'P');
      tn.forEach(function (n, i) { bld.segKeys[[n, tn[(i + 1) % 3]].sort().join('|')] = 'poly'; });
      var ap = apex && tn.indexOf(apex) >= 0 ? apex : tn[0], rs = tn.filter(function (x) { return x !== ap; });
      if (kind === 'vuong' || kind === 'vuongcan') bld.right(rs[0], ap, rs[1]);
      if (kind === 'can' || kind === 'vuongcan') { bld.ticks(ap, rs[0], 1); bld.ticks(ap, rs[1], 1); }
      if (kind === 'deu') { bld.ticks(tn[0], tn[1], 1); bld.ticks(tn[1], tn[2], 1); bld.ticks(tn[2], tn[0], 1); }
      bld.tri = tn; bld.poly = tn; bld.tick = (kind === 'can' || kind === 'vuongcan' || kind === 'deu') ? 1 : 0;
      base = 'tam giác ' + tn.join('') + ({ vuong: ' vuông tại ' + ap, vuongcan: ' vuông cân tại ' + ap, can: ' cân tại ' + ap, deu: ' đều', tu: ' tù' }[kind] || '');
    } else if (mc && mc.index === first) {
      var O = mc[1] || mc[3] || 'O', R = mc[4] ? num(mc[4]) : (mc[2] && /\d/.test(mc[2]) ? num(mc[2].match(/\d+(?:\.\d+)?/)[0]) : 3);
      bld.free(O, 0, 0);
      bld.circles[O] = bld.add('circR', [bld.pts[O]], { r: R }, {}, '(' + O + ')');
      base = (/nua\s+duong\s+tron/.test(firstClause) ? 'nửa ' : '') + 'đường tròn (' + O + '; ' + String(R).replace('.', ',') + ')';
    }

    // Nếu câu mở đầu có đường thẳng đặt tên d (không cắt / nằm ngoài / cắt (O) / hoặc cho cùng với điểm/đường tròn)
    var lnDecl = /(?:va\s+(?:mot\s+)?|^)duong\s+thang\s+(?:\(\s*([a-z](?:'|_?\d)?|delta)\s*\)|([a-z](?:'|_?\d)?|delta))(?![A-Za-z0-9])/i.exec(firstClause);
    if (lnDecl) {
      var lnName = (lnDecl[1] || lnDecl[2] || 'd').toLowerCase();
      var lnDisp = lnName === 'delta' ? 'Δ' : lnName;
      if (bld.circles && Object.keys(bld.circles).length) {
        var oKey = Object.keys(bld.circles)[0];
        var cObj = bld.objs.filter(function (x) { return x.id === bld.circles[oKey]; })[0];
        var rVal = (cObj && cObj.p && cObj.p.r) || 3;
        var yLine = /khong\s+cat|nam\s+ngoai|khong\s+giao|khong\s+co\s+diem\s+chung/.test(firstClause) || /vuong\s+goc\s+voi\s+(?:duong\s+thang\s+)?(?:d\b|\(\s*d\s*\))/.test(all)
          ? -1.6 * rVal
          : /cat\s*\(/.test(firstClause) ? 0.45 * rVal : -1.6 * rVal;
        bld.ensureNamedLine(lnName, -1.25 * rVal, yLine, -0.72 * rVal, yLine);
        if (lnDisp !== lnName) bld.objs[bld.objs.length - 1].n = lnDisp;
        base = (base ? base + ' và ' : '') + 'đường thẳng ' + lnDisp;
      } else if (!base) {
        bld.ensureNamedLine(lnName, -3.6, 0, -2.0, 0);
        if (lnDisp !== lnName) bld.objs[bld.objs.length - 1].n = lnDisp;
        var outPt = new RegExp('(?:diem\\s+)(' + PN + ')\\s+(?:khong\\s+thuoc|nam\\s+ngoai)').exec(firstClause);
        if (outPt && !bld.has(outPt[1])) bld.free(outPt[1], 0, 3.6);
        base = 'đường thẳng ' + lnDisp + (outPt ? ' và điểm ' + outPt[1] : '');
      }
    }

    if (!base) {
      var mp = new RegExp('(?:cho\\s+)?(?:(\\d|hai|ba|bon|nam|sau)\\s+)?diem\\s+((?:' + PN + '\\s*,\\s*)+' + PN + '(?:\\s*(?:,|va)\\s*' + PN + ')?)(?![A-Z])').exec(all);
      var md = new RegExp('doan thang\\s+' + SG + '(?![A-Z])').exec(all);
      var POS = [[0, 3.2], [-2.8, 0], [3, 0], [4.3, 3.4], [1.4, 5.2], [-3.2, 3.6]];
      if (mp) { names(mp[2]).forEach(function (n, i) { var q = POS[i % POS.length]; bld.free(n, q[0] + (i >= 6 ? 0.7 : 0), q[1]); }); base = names(mp[2]).length + ' điểm ' + names(mp[2]).join(', '); }
      else if (md) { bld.free(md[1], -3, 0); bld.free(md[2], 3, 0); bld.seg(md[1], md[2]); base = 'đoạn thẳng ' + md[1] + md[2]; }
      else if (/→/.test(all)) {
        var nm = []; (s.match(/→([A-Z]'?\d?)([A-Z]'?\d?)/g) || []).forEach(function (t) { names(t).forEach(function (n) { if (nm.indexOf(n) < 0) nm.push(n); }); });
        if (nm.length) { nm.slice(0, 3).forEach(function (n, i) { var q = POS[i]; bld.free(n, q[0], q[1]); }); base = 'các điểm ' + nm.slice(0, 3).join(', '); }
      }
    }
    if (!base) return null;
    bld.say('Hình cơ sở: ' + base);

    var tri = bld.tri;
    var secColors = ['#0369a1', '#7c3aed', '#0f766e', '#b45309'];
    var secIdx = 0;

    function oppSide(v) { return tri && tri.indexOf(v) >= 0 ? tri.filter(function (x) { return x !== v; }) : null; }
    function tangentAt(a) {
      bld.tan = bld.tan || {};
      var o = Object.keys(bld.circles)[0];
      if (!o || !bld.has(a)) return null;
      if (!bld.tan[a]) { bld.tan[a] = bld.add('perp', [bld.line(o, a), bld.pts[a]], {}, {}, 'd'); bld.seg(o, a, { dash: true }); }
      return bld.tan[a];
    }
    function circOf(o) { return (o && bld.circles[o]) || bld.circles[Object.keys(bld.circles)[0]]; }
    function ensureCirc(type, pts3, explicitName, colorStyle) {
      if (!pts3.every(bld.has, bld)) return null;
      var ckey = type + '|' + pts3.slice().sort().join('|');
      if (bld.circKeys[ckey]) return bld.circKeys[ckey];
      var lbl = explicitName ? '(' + explicitName + ')' : '(' + pts3.join('') + ')';
      var st = colorStyle || (Object.keys(bld.circles).length ? { color: secColors[secIdx++ % secColors.length] } : {});
      var cid = bld.add(type === 'noi tiep' ? 'incircle' : 'circ3', pts3.map(function (p) { return bld.pts[p]; }), {}, st, lbl);
      bld.circKeys[ckey] = cid;
      if (explicitName && !bld.circles[explicitName]) {
        bld.circles[explicitName] = cid;
        if (!bld.has(explicitName)) bld.point(type === 'noi tiep' ? 'incenter' : 'center', [cid], {}, explicitName);
      } else if (!explicitName) {
        var autoCenter = type === 'noi tiep' ? 'I' : 'O';
        if (!bld.circles[autoCenter]) bld.circles[autoCenter] = cid;
        else bld.circles[lbl] = cid;
      }
      return cid;
    }

    // Trích bảng điểm loại trừ dạng (Q khác B, S khác C)
    function parseAvoidMap(clause) {
      var mp = {};
      var re = new RegExp('(' + PN + ')\\s+khac\\s+(' + PN + ')', 'g'), mm;
      while ((mm = re.exec(clause))) mp[mm[1]] = mm[2];
      return mp;
    }

    function coords() {
      var data = { objs: bld.objs }, M = MN.Geo.makeModel(data); M.recompute();
      return function (n) { return bld.pts[n] ? M.V(bld.pts[n]) : null; };
    }
    function interNow(subj, c, prefer) {
      var data = { objs: bld.objs.concat([{ id: 'x0', t: 'inter', d: [subj, c], p: { k: 0 }, s: {}, n: 'x0' }, { id: 'x1', t: 'inter', d: [subj, c], p: { k: 1 }, s: {}, n: 'x1' }]) };
      var M = MN.Geo.makeModel(data); M.recompute();
      var p0 = M.V('x0'), p1 = M.V('x1');
      if (!p0 && !p1) return 0;
      if (!p0) return 1; if (!p1) return 0;
      return prefer(p0, p1, function (n) { return bld.pts[n] ? M.V(bld.pts[n]) : null; });
    }
    function farFromKnown(p0, p1, V) {
      var known = Object.keys(bld.pts).map(V).filter(Boolean);
      function dm(p) { return Math.min.apply(null, known.map(function (z) { return Math.hypot(z.x - p.x, z.y - p.y); }).concat([1e9])); }
      return dm(p0) >= dm(p1) ? 0 : 1;
    }
    function nearTo(n) {
      return function (p0, p1, V) {
        var z = V(n); if (!z) return 0;
        return Math.hypot(p0.x - z.x, p0.y - z.y) <= Math.hypot(p1.x - z.x, p1.y - z.y) ? 0 : 1;
      };
    }

    function lineRef(tok) {
      bld.named = bld.named || {};
      if (bld.named[tok]) return bld.named[tok];
      var nm = names(tok);
      if (nm.length === 2) return bld.has(nm[0]) && bld.has(nm[1]) ? bld.line(nm[0], nm[1]) : null;
      if (nm.length === 1 && /[xyzt]$/.test(tok) && bld.has(nm[0]) && Object.keys(bld.circles).length) {
        bld.named[tok] = tangentAt(nm[0]);
        bld.say('tiếp tuyến ' + tok + ' tại ' + nm[0]);
        return bld.named[tok];
      }
      return null;
    }

    function chain(subj, subjPts, from, rest, drawFrom) {
      var re = new RegExp('^\\s*(?:,|va|\\s)*\\s*cat\\s+(?:(?:duong thang|tia|canh|doan thang|doan|tiep tuyen)\\s+)?(?:(' + PN + ')([xyzt])(?![A-Za-z])|' + SG + '(?![A-Za-z])|(?:duong tron\\s*)?\\(\\s*(' + PN + ')\\s*\\)|(?:\\(\\s*([a-z](?:\'|_?\\d)?|delta)\\s*\\)|([a-z](?:\'|_?\\d)?|delta))(?![A-Za-z0-9]))\\s*(?:\\(\\s*[^)]*\\)\\s*)?(?:cua\\s+(?:duong tron\\s*)?\\(\\s*' + PN + '\\s*\\)\\s*)?(?:tai|o)\\s+(?:(?:mot\\s+)?diem\\s+(?:thu hai\\s+)?(?:(?:la|ten)\\s+)?)?(' + PN + ')(?![A-Za-z])');
      var m, guard = 0;
      while ((m = re.exec(rest)) && guard++ < 6) {
        rest = rest.slice(m[0].length);
        var nm = m[8]; if (bld.has(nm)) continue;
        if (m[5]) {
          var c = bld.circles[m[5]] || circOf(m[5]); if (!c) continue;
          bld.point('inter', [subj, c], { k: interNow(subj, c, subjPts ? function (p0, p1, V) { var z = V(subjPts[0]); return Math.hypot(p0.x - z.x, p0.y - z.y) >= Math.hypot(p1.x - z.x, p1.y - z.y) ? 0 : 1; } : farFromKnown) }, nm);
          if (subjPts) bld.seg(subjPts[0], nm); else if (from) bld.seg(from, nm);
          bld.say('cắt (' + m[5] + ') tại ' + nm); continue;
        }
        var tgt = null;
        if (m[6] || m[7]) {
          var lnm = (m[6] || m[7]).toLowerCase();
          tgt = bld.named[lnm] || null;
        } else {
          tgt = m[1] ? lineRef(m[1] + m[2]) : lineRef(m[3] + m[4]);
        }
        if (!tgt) continue;
        bld.point('inter', [subj, tgt], { k: 0 }, nm);
        if (m[3]) { bld.seg(m[3], m[4]); bld.ext.push([nm, m[3], m[4]]); }
        if (subjPts) bld.ext.push([nm, subjPts[0], subjPts[1]]);
        if (drawFrom && from) bld.seg(from, nm);
        bld.say('cắt ' + (m[6] || m[7] || (m[1] ? m[1] + m[2] : m[3] + m[4])) + ' tại ' + nm);
      }
    }

    function bisect(v, arms, side, nm) {
      if (![v, arms[0], arms[1], side[0], side[1]].every(bld.has, bld) || bld.has(nm)) return;
      var ab = bld.add('abis', [bld.pts[arms[0]], bld.pts[v], bld.pts[arms[1]]], {}, {}, 'l' + bld.nid, true);
      bld.point('inter', [ab, bld.line(side[0], side[1])], { k: 0 }, nm);
      bld.seg(v, nm); bld.seg(side[0], side[1]);
      bld.angMark(arms[0], v, nm, 1); bld.angMark(nm, v, arms[1], 1);
      bld.say(v + nm + ' là phân giác góc ' + v);
    }

    function parThrough(p, a, b, side, nm) {
      if (![p, a, b, side[0], side[1]].every(bld.has, bld) || bld.has(nm)) return;
      var pl = bld.add('par', [bld.line(a, b), bld.pts[p]], {}, {}, 'l' + bld.nid, true);
      bld.point('inter', [pl, bld.line(side[0], side[1])], { k: 0 }, nm);
      bld.seg(p, nm); bld.seg(side[0], side[1]); bld.seg(a, b);
      bld.ext.push([nm, side[0], side[1]]);
      bld.parMark(p, nm, 1); bld.parMark(a, b, 1);
      bld.say(p + nm + ' ∥ ' + a + b + ', ' + nm + ' thuộc ' + side.join(''));
    }

    function perpThrough(p, a, b, side, nm) {
      if (![p, a, b, side[0], side[1]].every(bld.has, bld) || bld.has(nm)) return;
      var pl = bld.add('perp', [bld.line(a, b), bld.pts[p]], {}, {}, 'l' + bld.nid, true);
      bld.point('inter', [pl, bld.line(side[0], side[1])], { k: 0 }, nm);
      bld.seg(p, nm); bld.seg(side[0], side[1]);
      bld.say('qua ' + p + ' kẻ đường vuông góc với ' + a + b + ', cắt ' + side.join('') + ' tại ' + nm);
    }

    function lineCircle(a, b, o, nm) {
      var c = bld.circles[o]; if (!c || !bld.has(a) || !bld.has(b) || bld.has(nm)) return;
      bld.pts[nm] = 'pending'; bld.lc = bld.lc || []; bld.lc.push([nm, a, b, c]);
      bld.say(a + b + ' cắt (' + o + ') tại ' + nm);
    }

    function placeOnAngleEq(newPt, sideA, sideB, g1, g2, isSegOnly) {
      // Dựng newPt trên đường thẳng/đoạn sideA-sideB sao cho góc g1 = góc g2 (ví dụ ∠MAB = ∠PAE)
      if (bld.has(newPt) || !bld.has(sideA) || !bld.has(sideB)) return false;
      var a1 = names(g1), a2 = names(g2);
      if (a1.length !== 3 || a2.length !== 3) return false;
      // Nếu newPt nằm ở g2 thì hoán đổi để xử lý thống nhất
      if (a1.indexOf(newPt) < 0 && a2.indexOf(newPt) >= 0) { var tmp = a1; a1 = a2; a2 = tmp; }
      if (a1.indexOf(newPt) < 0) return false;
      var V1 = a1[1], arm1 = (a1[0] === newPt ? a1[2] : a1[2] === newPt ? a1[0] : null);
      var V2 = a2[1], rA = a2[0], rB = a2[2];
      if (!arm1 || ![V1, arm1, V2, rA, rB].every(bld.has, bld)) return false;

      // Thử cả hai chiều quay (+1 và -1) và chọn chiều sao cho giao điểm rơi đúng trên đoạn/tia/không trùng đỉnh
      var baseLn = bld.line(sideA, sideB);
      var bestSign = -1, bestScore = -1e9;
      [-1, 1].forEach(function (sg) {
        var testL = { id: '_ac', t: 'angcopy', d: [bld.pts[V1], bld.pts[arm1], bld.pts[V2], bld.pts[rA], bld.pts[rB]], p: { sign: sg, kind: 'line' }, s: {}, n: '_ac' };
        var testP = { id: '_xp', t: 'inter', d: ['_ac', baseLn], p: { k: 0 }, s: {}, n: '_xp' };
        var M = MN.Geo.makeModel({ objs: bld.objs.concat([testL, testP]) }); M.recompute();
        var Q = M.V('_xp'), A0 = M.V(bld.pts[sideA]), B0 = M.V(bld.pts[sideB]);
        if (!Q || !A0 || !B0) return;
        var dx = B0.x - A0.x, dy = B0.y - A0.y, dd = dx * dx + dy * dy || 1;
        var t = ((Q.x - A0.x) * dx + (Q.y - A0.y) * dy) / dd;
        var sc = (t > 1e-4 && t < 1 - 1e-4) ? 100 - Math.abs(t - 0.5) * 10 : (isSegOnly ? -50 - Math.abs(t - 0.5) : 10 - Math.abs(t - 0.5));
        // Nếu cùng đỉnh V1 === V2, ưu tiên tia đối xứng đẳng giác nằm giữa hai cạnh (tích cực hơn trường hợp trùng tia)
        if (V1 === V2) {
          var Vv = M.V(bld.pts[V1]), Rb = M.V(bld.pts[rB]), Ra = M.V(bld.pts[rA]);
          if (Vv && Rb && Ra) {
            var dSame = Math.hypot(Q.x - Rb.x, Q.y - Rb.y) + Math.hypot(Q.x - Ra.x, Q.y - Ra.y);
            if (dSame > 1e-3) sc += 20;
          }
        }
        if (sc > bestScore) { bestScore = sc; bestSign = sg; }
      });

      var acId = bld.add('angcopy', [bld.pts[V1], bld.pts[arm1], bld.pts[V2], bld.pts[rA], bld.pts[rB]], { sign: bestSign, kind: 'line' }, {}, 'l' + bld.nid, true);
      bld.point('inter', [acId, baseLn], { k: 0 }, newPt);
      bld.seg(sideA, sideB);
      bld.seg(V1, newPt);
      if (V2 !== V1 || rA !== newPt) {
        bld.seg(V2, rA);
      }
      bld.ext.push([newPt, sideA, sideB]);
      bld.angMark(newPt, V1, arm1, 1);
      bld.angMark(rA, V2, rB, 1);
      bld.say(newPt + ' thuộc ' + sideA + sideB + ', ∠' + a1.join('') + ' = ∠' + a2.join(''));
      return true;
    }

    function placeOn(n, a, b, tDef, m) {
      var rest = curClause.slice((m.index || 0) + m[0].length);
      var sc = /sao cho\s+(.*)$/.exec(rest) || /sao cho\s+(.*)$/.exec(curClause);
      if (sc && /→/.test(sc[1])) return;
      if (sc && /\bgoc\b/.test(sc[1])) return; // nhường rule góc bằng nhau xử lý
      if (sc && /(?:song song|vuong goc)/.test(sc[1])) return; // nhường rule song song/vuông góc xử lý
      var t = sc ? ratioT(n, a, b, sc[1]) : null;
      if (t == null) { bld.on(n, a, b, tDef); return; }
      bld.point('aff', [bld.pts[a], bld.pts[b]], { w: [1 - t, t], role: 'chia ' + a + b + ' theo tỉ lệ' }, n);
      bld.seg(a, b);
      if (t < 0 || t > 1) bld.ext.push([n, a, b]);
      bld.say(n + ' thuộc ' + a + b + ', ' + sc[1].replace(/\s+/g, ' ').trim() + ' ⇒ ' + a + n + ' = ' + fmtFrac(t) + ' ' + a + b);
    }

    function fmtFrac(t) {
      for (var d = 1; d <= 40; d++) { var nn = Math.round(t * d); if (Math.abs(nn / d - t) < 1e-9) return d === 1 ? String(nn) : nn + '/' + d; }
      return String(+t.toFixed(4)).replace('.', ',');
    }

    function ratioT(n, a, b, eq) {
      var K = "(\\(?\\s*\\d+(?:\\.\\d+)?(?:\\s*\\/\\s*\\d+(?:\\.\\d+)?)?\\s*\\)?)?";
      var re = new RegExp('^\\s*' + K + '\\s*\\.?\\s*' + SG + '\\s*=\\s*' + K + '\\s*\\.?\\s*(?:' + SG + '|(\\d+(?:\\.\\d+)?)\\s*(?:cm|m|dm|mm)?)');
      var q = re.exec(eq);
      if (!q) return null;
      function f(x, y) {
        var k = [x, y].sort().join('');
        if (k === [a, n].sort().join('')) return [0, 1];
        if (k === [n, b].sort().join('')) return [1, -1];
        if (k === [a, b].sort().join('')) return [1, 0];
        return null;
      }
      var k1 = coef(q[1]), f1 = f(q[2], q[3]);
      if (!f1) return null;
      if (q[7]) {
        var Lab = getLen(bld.lens, a, b); if (!Lab) return null;
        var v = num(q[7]) / Lab;
        return f1[1] ? (v / k1 - f1[0]) / f1[1] : null;
      }
      var k2 = coef(q[4]), f2 = f(q[5], q[6]);
      if (!f2 || !isFinite(k1) || !isFinite(k2)) return null;
      var den = k1 * f1[1] - k2 * f2[1];
      if (Math.abs(den) < 1e-12) return null;
      return (k2 * f2[0] - k1 * f1[0]) / den;
    }

    function vecTerms(side) {
      var out = [], re = /([+-]?)\s*(\(?\s*\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?\s*\)?)?\s*\.?\s*→(0|[A-Z]'?\d?[A-Z]'?\d?)/g, m;
      while ((m = re.exec(side))) {
        if (m[3] === '0') continue;
        var nm = names(m[3]); if (nm.length !== 2) continue;
        var k = coef(m[2] || '1') * (m[1] === '-' ? -1 : 1);
        if (!isFinite(k)) continue;
        out.push({ k: k, a: nm[0], b: nm[1] });
      }
      return out;
    }

    function vecEquation(clause) {
      if (!/→/.test(clause) || clause.indexOf('=') < 0) return;
      var sides = clause.split('=');
      for (var i = 0; i + 1 < sides.length; i++) {
        var L = sides[i].split(/\b(?:sao cho|thoa man|thoa|voi|ma|la)\b/).pop(), R = sides[i + 1];
        var lt = vecTerms(L), rt = vecTerms(R.split(/\b(?:va|,)\b/)[0]);
        if (!lt.length && !rt.length) continue;
        var w = {};
        lt.forEach(function (t) { w[t.b] = (w[t.b] || 0) + t.k; w[t.a] = (w[t.a] || 0) - t.k; });
        rt.forEach(function (t) { w[t.b] = (w[t.b] || 0) - t.k; w[t.a] = (w[t.a] || 0) + t.k; });
        var unk = Object.keys(w).filter(function (p) { return !bld.has(p); });
        if (unk.length !== 1) continue;
        var P = unk[0], c = w[P];
        if (Math.abs(c) < 1e-12) continue;
        var ds = [], ws = [];
        Object.keys(w).forEach(function (q) { if (q !== P && Math.abs(w[q]) > 1e-12) { ds.push(bld.pts[q]); ws.push(-w[q] / c); } });
        if (!ds.length) continue;
        bld.point('aff', ds, { w: ws, role: 'thỏa đẳng thức vectơ' }, P);
        bld.say(P + ' xác định bởi ' + (L.replace(/^.*?(?=→|[+-]?\s*\(?\d)/, '').trim() + ' = ' + R.split(/\b(?:va|,)\b/)[0].trim()).replace(/\s+/g, ' '));
      }
    }

    // ---------------- các quy tắc dựng hình (tổng quát SGK + HSG/Olympiad) ----------------
    var LTOK = "(?:duong\\s+thang\\s+)?(?:\\(\\s*([a-z](?:'|_?\\d)?|delta)\\s*\\)|([a-z](?:'|_?\\d)?|delta))(?![A-Za-z0-9])";
    var curPass = 0;
    var rules = [
      // tiếp tuyến tại C (của (O)) cắt ...
      [new RegExp('tiep tuyen\\s+(?:cua\\s+(?:duong tron\\s*)?\\(\\s*' + PN + '\\s*\\)\\s+)?tai\\s+(?:diem\\s+)?(' + PN + ')(?:\\s+cua\\s+(?:duong tron\\s*)?\\(\\s*' + PN + '\\s*\\))?\\s*,?\\s*(?=cat\\b)', 'g'), function (m) {
        var t = tangentAt(m[1]); if (!t) return;
        bld.say('tiếp tuyến tại ' + m[1]);
        chain(t, null, m[1], curClause.slice(m.index + m[0].length));
      }],
      // tiếp tuyến Ax của (O) [cắt …]
      [new RegExp('(?:tiep tuyen|tia)\\s+(' + PN + ')([xyzt])(?![A-Za-z])(?:\\s+cua\\s+(?:duong tron\\s*)?\\(\\s*' + PN + '\\s*\\))?', 'g'), function (m) {
        var id = lineRef(m[1] + m[2]); if (!id) return;
        var rest = curClause.slice(m.index + m[0].length);
        if (/^\s*,?\s*cat\b/.test(rest)) chain(id, null, m[1], rest);
      }],
      // đường thẳng qua H song song/vuông góc với AC cắt ...
      [new RegExp('(?:duong thang|tia)\\s+(?:di\\s+)?qua\\s+(?:diem\\s+)?(' + PN + ')\\s*(?:va\\s+)?(song song|vuong goc)\\s+(?:voi\\s+)?(?:(?:duong thang|tia|canh|tiep tuyen)\\s+)?(?:(' + PN + ')([xyzt])(?![A-Za-z])|' + SG + ')(?:\\s+cua\\s+\\(\\s*' + PN + '\\s*\\))?\\s*,?\\s*(?=cat\\b)', 'g'), function (m) {
        var p = m[1]; if (!bld.has(p)) return;
        var ref = m[3] ? lineRef(m[3] + m[4]) : (bld.has(m[5]) && bld.has(m[6]) ? bld.line(m[5], m[6]) : null);
        if (!ref) return;
        var l = bld.add(m[2] === 'song song' ? 'par' : 'perp', [ref, bld.pts[p]], {}, {}, 'l' + bld.nid, true);
        bld.say('đường thẳng qua ' + p + (m[2] === 'song song' ? ' song song với ' : ' vuông góc với ') + (m[3] ? m[3] + m[4] : m[5] + m[6]));
        chain(l, null, p, curClause.slice(m.index + m[0].length), true);
      }],
      // đường tròn ngoại/nội tiếp tam giác KBC [cắt / lần lượt [cắt] BD, CE tại Q, S (Q khác B, S khác C)]
      [new RegExp('duong tron\\s+(?:\\(\\s*(' + PN + ')\\s*\\)\\s+)?(ngoai tiep|noi tiep)\\s+(?:tam giac\\s+)?(' + PN + ')(' + PN + ')(' + PN + ')(?:\\s+(?:cua\\s+tam giac\\s+\\w+)?)?(?:\\s*(?:,)?\\s*(?:lan luot\\s+)?(?:cat\\s+)?((?:' + PN + PN + '\\s*(?:,|va)\\s*)*' + PN + PN + ')\\s+(?:lan luot\\s+)?(?:tai|o)\\s+((?:' + PN + '\\s*(?:,|va)\\s*)*' + PN + ')(?:\\s*\\(([^)]*)\\))?)?', 'g'), function (m) {
        var pts3 = [m[3], m[4], m[5]];
        var kind = m[2], expName = m[1] || null;
        if (!pts3.every(bld.has, bld)) {
          // Trường hợp câu đầu viết "Cho đường tròn (O) ngoại tiếp tam giác ABC" (A, B, C chưa tồn tại)
          var cExist = expName ? bld.circles[expName] : circOf(null);
          if (kind === 'ngoai tiep' && cExist && pts3.every(function (p) { return !bld.has(p); })) {
            [104, 214, 330].forEach(function (deg, idx) {
              bld.point('on', [cExist], { t: deg * Math.PI / 180 }, pts3[idx]);
            });
            bld.add('poly', pts3.map(function (p) { return bld.pts[p]; }), {}, {}, 'P');
            pts3.forEach(function (v, i) { bld.segKeys[[v, pts3[(i + 1) % 3]].sort().join('|')] = 'poly'; });
            bld.tri = pts3; bld.poly = pts3; tri = pts3;
            bld.say('tam giác ' + pts3.join('') + ' nội tiếp (' + (expName || 'O') + ')');
          } else {
            return;
          }
        }
        var cid = ensureCirc(kind, pts3, expName);
        if (!cid) return;
        bld.say('đường tròn ' + (kind === 'ngoai tiep' ? 'ngoại' : 'nội') + ' tiếp tam giác ' + pts3.join(''));
        if (m[6] && m[7]) {
          var lineList = pairs(m[6]), ptList = names(m[7]);
          var avoidMap = parseAvoidMap((m[8] || '') + ' ' + curClause);
          lineList.forEach(function (pair, i) {
            var newPt = ptList[i];
            if (!newPt || bld.has(newPt) || !bld.has(pair[0]) || !bld.has(pair[1])) return;
            var av = avoidMap[newPt];
            if (!av || !bld.has(av)) {
              // Nếu 1 đầu mút của đường cắt thuộc chính 3 đỉnh tam giác (vd KBC cắt BD -> B nằm trên (KBC)), tự tránh đỉnh đó!
              if (pts3.indexOf(pair[0]) >= 0 && pts3.indexOf(pair[1]) < 0) av = pair[0];
              else if (pts3.indexOf(pair[1]) >= 0 && pts3.indexOf(pair[0]) < 0) av = pair[1];
            }
            var ln = bld.line(pair[0], pair[1]);
            if (av && bld.has(av)) {
              bld.point('inter', [ln, cid, bld.pts[av]], { k: 0 }, newPt);
            } else {
              bld.point('inter', [ln, cid], { k: interNow(ln, cid, farFromKnown) }, newPt);
            }
            bld.seg(pair[0], pair[1]);
            bld.ext.push([newPt, pair[0], pair[1]]);
            bld.say('cắt ' + pair.join('') + ' tại ' + newPt + (av ? ' (khác ' + av + ')' : ''));
          });
        }
      }],
      // Hai đường tròn (O) và (O') cắt nhau tại A, B
      [new RegExp('duong tron\\s*\\(\\s*(' + PN + ')\\s*\\)\\s+(?:va\\s+(?:duong tron\\s*)?\\(\\s*(' + PN + ')\\s*\\)\\s+cat nhau|cat\\s+(?:duong tron\\s*)?\\(\\s*(' + PN + ')\\s*\\))\\s+(?:tai|o)\\s+(' + PN + ')(?:\\s*(?:,|va)\\s*(' + PN + '))?', 'g'), function (m) {
        var o1 = m[1], o2 = m[2] || m[3], p1 = m[4], p2 = m[5];
        var c1 = bld.circles[o1], c2 = bld.circles[o2];
        if (!c1 || !c2) return;
        var avMap = parseAvoidMap(curClause);
        if (p1 && !bld.has(p1)) {
          var av = avMap[p1];
          if (av && bld.has(av)) bld.point('inter', [c1, c2, bld.pts[av]], { k: 0 }, p1);
          else bld.point('inter', [c1, c2], { k: 0 }, p1);
          bld.say(p1 + ' thuộc (' + o1 + ') ∩ (' + o2 + ')');
        }
        if (p2 && !bld.has(p2)) {
          bld.point('inter', [c1, c2], { k: 1 }, p2);
          bld.say(p2 + ' thuộc (' + o1 + ') ∩ (' + o2 + ')');
        }
      }],
      // đường thẳng BE cắt tia Ax tại F và cắt đường thẳng MD tại K
      [new RegExp('(?:^|[^A-Za-z])(?:(?:duong thang|tia|doan thang|doan)\\s+)?' + SG + '\\s*,?\\s*(?=cat\\s+(?!nhau))', 'g'), function (m) {
        if (!bld.has(m[1]) || !bld.has(m[2])) return;
        var rest = curClause.slice(m.index + m[0].length);
        var n0 = bld.log.length;
        chain(bld.line(m[1], m[2]), [m[1], m[2]], null, rest);
        if (bld.log.length > n0) bld.seg(m[1], m[2]);
      }],
      // M, N lần lượt là trung điểm của AB, AC
      [new RegExp('(?<![A-Za-z])((?:' + PN + '\\s*(?:,|va)\\s*)*' + PN + ')\\s+(?:lan luot\\s+)?la\\s+(?:cac\\s+)?trung diem\\s+(?:cua\\s+)?(?:cac\\s+)?(?:canh|doan thang|doan|day cung|day)?\\s*((?:' + PN + PN + '\\s*(?:,|va)\\s*)*' + PN + PN + ')', 'g'), function (m) {
        var ns = names(m[1]), ps = pairs(m[2]);
        ns.forEach(function (n, i) { if (ps[i]) bld.mid(n, ps[i][0], ps[i][1]); });
      }],
      [new RegExp('trung diem\\s+(' + PN + ')\\s+(?:cua\\s+)?(?:canh\\s+|doan\\s+)?' + SG, 'g'), function (m) { bld.mid(m[1], m[2], m[3]); }],
      // Điểm chính giữa cung BC
      [new RegExp('(' + PN + ')\\s+la\\s+diem\\s+chinh\\s+giua\\s+cung\\s+(?:nho\\s+|lon\\s+)?' + SG + '(?:\\s*\\(\\s*(khong chua|chua)\\s+(' + PN + ')\\s*\\))?', 'g'), function (m) {
        var nm = m[1], a = m[2], b = m[3], o = Object.keys(bld.circles)[0];
        if (!o || bld.has(nm) || !bld.has(a) || !bld.has(b)) return;
        var pb = bld.add('pbis', [bld.pts[a], bld.pts[b]], {}, {}, 'l' + bld.nid, true), c = bld.circles[o];
        var refPt = m[5] && bld.has(m[5]) ? m[5] : null;
        var k = interNow(pb, c, refPt ? function (p0, p1, V) {
          var z = V(refPt); if (!z) return 0;
          var d0 = Math.hypot(p0.x - z.x, p0.y - z.y), d1 = Math.hypot(p1.x - z.x, p1.y - z.y);
          return m[4] === 'chua' ? (d0 <= d1 ? 0 : 1) : (d0 >= d1 ? 0 : 1);
        } : farFromKnown);
        bld.point('inter', [pb, c], { k: k }, nm);
        bld.say(nm + ' là điểm chính giữa cung ' + a + b);
      }],
      // đường cao AH, BE…
      [new RegExp('duong cao\\s+((?:' + PN + PN + '\\s*(?:,|va)\\s*)*' + PN + PN + ')', 'g'), function (m) {
        pairs(m[1]).forEach(function (p) { var o = oppSide(p[0]); if (o) bld.foot(p[1], p[0], o[0], o[1]); });
      }],
      // trung tuyến AM
      [new RegExp('trung tuyen\\s+((?:' + PN + PN + '\\s*(?:,|va)\\s*)*' + PN + PN + ')', 'g'), function (m) {
        pairs(m[1]).forEach(function (p) { var o = oppSide(p[0]); if (o && bld.mid(p[1], o[0], o[1])) bld.seg(p[0], p[1]); else bld.seg(p[0], p[1]); });
      }],
      // phân giác của góc B cắt AC tại E
      [new RegExp('phan giac\\s+(?:trong\\s+)?(?:cua\\s+)?goc\\s+((?:' + PN + '){1,3})\\s*(?:\\([^)]*\\))?\\s*,?\\s*cat\\s+(?:canh\\s+)?' + SG + '\\s+(?:tai|o)\\s+(' + PN + ')', 'g'), function (m) {
        var g = names(m[1]), v = g.length === 3 ? g[1] : g[0], o = g.length === 3 ? [g[0], g[2]] : oppSide(v) || [m[2], m[3]];
        bisect(v, o, [m[2], m[3]], m[4]);
      }],
      // phân giác AD (D thuộc BC)
      [new RegExp('phan giac\\s+(?:trong\\s+)?' + SG + '(?![A-Z])', 'g'), function (m) { var o = oppSide(m[1]); if (o) bisect(m[1], o, o, m[2]); }],
      // Điểm M thuộc đoạn thẳng BE sao cho goc MAB = goc PAE
      [new RegExp('(?:diem\\s+)?(' + PN + ')\\s+(?:la\\s+(?:mot\\s+)?diem\\s+)?(?:thuoc|nam tren|tren|nam giua)\\s+(?:(doan(?:\\s+thang)?|canh|tia|duong thang)\\s+)?' + SG + '\\s+sao cho\\s+(?:goc\\s+)?((?:' + PN + '){3})\\s*=\\s*(?:goc\\s+)?((?:' + PN + '){3})', 'g'), function (m) {
        placeOnAngleEq(m[1], m[3], m[4], m[5], m[6], !m[2] || /doan|canh/.test(m[2]));
      }],
      // Điểm K thuộc đường thẳng AC sao cho MK song song / vuông góc với AD
      [new RegExp('(?:diem\\s+)?(' + PN + ')\\s+(?:la\\s+(?:mot\\s+)?diem\\s+)?(?:thuoc|nam tren|tren)\\s+(?:duong thang|canh|doan(?:\\s+thang)?|tia)?\\s*' + SG + '\\s+sao cho\\s+' + SG + '\\s+(song song|vuong goc)\\s+(?:voi\\s+)?(?:duong thang\\s+|canh\\s+)?' + SG, 'g'), function (m) {
        var nw = m[1], sA = m[2], sB = m[3], u = m[4], w = m[5], kind = m[6], rA = m[7], rB = m[8];
        if (bld.has(nw)) return;
        var pivot = (u === nw && bld.has(w)) ? w : ((w === nw && bld.has(u)) ? u : null);
        if (!pivot || ![sA, sB, rA, rB].every(bld.has, bld)) return;
        if (kind === 'song song') parThrough(pivot, rA, rB, [sA, sB], nw);
        else perpThrough(pivot, rA, rB, [sA, sB], nw);
      }],
      // AH vuông góc với BC tại H / (H thuộc BC)
      [new RegExp(SG + '\\s+vuong goc\\s+(?:voi\\s+)?(?:duong thang\\s+|canh\\s+)?' + SG + '(?:\\s*(?:tai\\s+(' + PN + ')|\\(\\s*(' + PN + ')\\s*thuoc[^)]*\\)))?', 'g'), function (m) {
        var a = m[1], b = m[2], p = m[3], q = m[4], at = m[5] || m[6];
        if (bld.has(a) && !bld.has(b) && (!at || at === b)) bld.foot(b, a, p, q);
        else if (bld.has(b) && !bld.has(a) && (!at || at === a)) bld.foot(a, b, p, q);
        else if (bld.has(a) && bld.has(b) && bld.has(p) && bld.has(q)) { bld.seg(a, b); bld.seg(p, q); }
      }],
      // OH vuông góc với đường thẳng d tại H
      [new RegExp(SG + '\\s+vuong goc\\s+(?:voi\\s+|xuong\\s+|den\\s+)?' + LTOK + '(?:\\s*(?:tai\\s+(' + PN + ')|\\(\\s*(' + PN + ')\\s*thuoc[^)]*\\)))?', 'g'), function (m) {
        var a = m[1], b = m[2], ln = (m[3] || m[4] || '').toLowerCase(), at = m[5] || m[6];
        var lid = bld.named[ln]; if (!lid) return;
        var endPt = (bld.namedEnds[ln] && bld.namedEnds[ln][0]) || null;
        if (bld.has(a) && !bld.has(b) && (!at || at === b)) {
          bld.point('foot', [bld.pts[a], lid], {}, b);
          bld.seg(a, b);
          if (endPt) bld.add('angmark', [bld.pts[a], bld.pts[b], endPt], { right: true }, {}, 'o' + bld.nid);
          bld.say(a + b + ' ⊥ ' + (ln === 'delta' ? 'Δ' : ln) + ' tại ' + b);
        } else if (bld.has(b) && !bld.has(a) && (!at || at === a)) {
          bld.point('foot', [bld.pts[b], lid], {}, a);
          bld.seg(b, a);
          if (endPt) bld.add('angmark', [bld.pts[b], bld.pts[a], endPt], { right: true }, {}, 'o' + bld.nid);
          bld.say(a + b + ' ⊥ ' + (ln === 'delta' ? 'Δ' : ln) + ' tại ' + a);
        }
      }],
      // H là hình chiếu của O trên/lên đường thẳng d
      [new RegExp('(' + PN + ')\\s+la\\s+hinh chieu\\s+(?:vuong goc\\s+)?cua\\s+(?:diem\\s+)?(' + PN + ')\\s+(?:tren|len|xuong)\\s+' + LTOK, 'g'), function (m) {
        var nm = m[1], src = m[2], ln = (m[3] || m[4] || '').toLowerCase(), lid = bld.named[ln];
        if (!lid || bld.has(nm) || !bld.has(src)) return;
        bld.point('foot', [bld.pts[src], lid], {}, nm);
        bld.seg(src, nm);
        var endPt = (bld.namedEnds[ln] && bld.namedEnds[ln][0]) || null;
        if (endPt) bld.add('angmark', [bld.pts[src], bld.pts[nm], endPt], { right: true }, {}, 'o' + bld.nid);
        bld.say(nm + ' là hình chiếu của ' + src + ' lên ' + (ln === 'delta' ? 'Δ' : ln));
      }],
      // từ M bất kỳ trên d (M khác H) / M thuộc đường thẳng d / trên d lấy M
      [new RegExp('(?:tu\\s+(?:mot\\s+)?diem\\s+|lay\\s+(?:mot\\s+)?diem\\s+|diem\\s+)?(' + PN + ')\\s+(?:la\\s+(?:mot\\s+)?diem\\s+)?(?:bat\\s+k[yi]\\s+|co\\s+dinh\\s+)?(?:thuoc|nam\\s+tren|tren|di\\s+dong\\s+tren)\\s+' + LTOK + '(?:\\s*\\(\\s*(' + PN + ')\\s+khac\\s+(' + PN + ')\\s*\\))?', 'g'), function (m) {
        var pt = m[1], ln = (m[2] || m[3] || '').toLowerCase(), av = (m[4] === pt ? m[5] : null);
        if (bld.has(pt) || !bld.named[ln]) return;
        var o0 = Object.keys(bld.circles)[0], cObj = o0 && bld.objs.filter(function (x) { return x.id === bld.circles[o0]; })[0];
        var r0 = (cObj && cObj.p && cObj.p.r) || 3;
        bld.pointOnNamedLine(pt, ln, av || 'H', 1.3 * r0);
      }],
      [new RegExp('tren\\s+' + LTOK + '\\s+(?:lay|xac\\s+dinh|chon)\\s+(?:mot\\s+)?(?:diem\\s+)?(' + PN + ')(?:\\s*\\(\\s*' + PN + '\\s+khac\\s+(' + PN + ')\\s*\\))?', 'g'), function (m) {
        var ln = (m[1] || m[2] || '').toLowerCase(), pt = m[3], av = m[4];
        if (bld.has(pt) || !bld.named[ln]) return;
        var o0 = Object.keys(bld.circles)[0], cObj = o0 && bld.objs.filter(function (x) { return x.id === bld.circles[o0]; })[0];
        var r0 = (cObj && cObj.p && cObj.p.r) || 3;
        bld.pointOnNamedLine(pt, ln, av || 'H', 1.3 * r0);
      }],
      // từ A kẻ đường vuông góc với/xuống BC, cắt BC tại H
      [new RegExp('(?:tu|qua)\\s+(' + PN + ')\\s+ke\\s+(?:duong thang\\s+|duong\\s+)?vuong goc\\s+(?:voi|xuong|den|toi)\\s+(?:canh\\s+|duong thang\\s+)?' + SG + '\\s*,?\\s*(?:cat\\s+' + SG + '\\s+)?(?:tai|o)\\s+(' + PN + ')', 'g'), function (m) {
        if (m[4] && m[5] && (m[4] + m[5] !== m[2] + m[3])) { perpThrough(m[1], m[2], m[3], [m[4], m[5]], m[6]); return; }
        bld.foot(m[6], m[1], m[2], m[3]);
      }],
      // H là hình chiếu của A trên BC / E, F lần lượt là hình chiếu của B, C lên AC, AB / M, N là hình chiếu của H lên AB, AC
      [new RegExp('((?:' + PN + '\\s*(?:,|va)\\s*)*' + PN + ')\\s+(?:lan luot\\s+)?la\\s+(?:cac\\s+)?hinh chieu\\s+(?:vuong goc\\s+)?cua\\s+(?:cac\\s+)?(?:diem\\s+)?((?:' + PN + '\\s*(?:,|va)\\s*)*' + PN + ')\\s+(?:tren|len|xuong)\\s+(?:cac\\s+)?(?:canh\\s+|duong thang\\s+)?((?:' + PN + PN + '\\s*(?:,|va)\\s*)*' + PN + PN + ')', 'g'), function (m) {
        var ns = names(m[1]), srcs = names(m[2]), ps = pairs(m[3]);
        ns.forEach(function (nm, i) {
          var src = srcs.length === 1 ? srcs[0] : srcs[i];
          var side = ps.length === 1 ? ps[0] : ps[i];
          if (nm && src && side) bld.foot(nm, src, side[0], side[1]);
        });
      }],
      // qua M kẻ đường thẳng song song với AB, cắt AC tại N
      [new RegExp('qua\\s+(' + PN + ')\\s+ke\\s+(?:duong thang\\s+|tia\\s+)?(?:' + PN + '\\s+)?song song\\s+(?:voi\\s+)?' + SG + '\\s*,?\\s*cat\\s+(?:canh\\s+|duong thang\\s+)?' + SG + '\\s+(?:tai|o)\\s+(' + PN + ')', 'g'), function (m) { parThrough(m[1], m[2], m[3], [m[4], m[5]], m[6]); }],
      // kẻ MN song song với AB (N thuộc AC)
      [new RegExp('(?:ke|ve)\\s+' + SG + '\\s+song song\\s+(?:voi\\s+)?' + SG + '\\s*\\(\\s*(' + PN + ')\\s*thuoc\\s+(?:canh\\s+|duong thang\\s+)?' + SG + '\\s*\\)', 'g'), function (m) {
        var from = bld.has(m[1]) ? m[1] : m[2], nw = from === m[1] ? m[2] : m[1];
        parThrough(from, m[3], m[4], [m[6], m[7]], nw);
      }],
      // gọi I là giao điểm của AH và BM
      [new RegExp('(' + PN + ')\\s+la\\s+giao diem\\s+(?:cua\\s+)?(?:hai\\s+(?:duong thang|duong cheo|doan thang)\\s+)?' + SG + '\\s+(?:va|voi)\\s+' + SG, 'g'), function (m) { bld.inter(m[1], [m[2], m[3]], [m[4], m[5]]); }],
      // Hai đường chéo CE và BD cắt nhau tại P / AH và BM cắt nhau tại I / AH cắt BM tại I
      [new RegExp('(?:(?:hai\\s+)?(?:duong cheo|duong thang|doan thang)\\s+)?' + SG + '\\s+(?:va\\s+(?:duong thang\\s+)?' + SG + '\\s+cat nhau|cat\\s+(?:duong thang\\s+|canh\\s+)?' + SG + ')\\s+(?:tai|o)\\s+(' + PN + ')', 'g'), function (m) {
        var q = m[3] ? [m[3], m[4]] : [m[5], m[6]];
        bld.inter(m[7], [m[1], m[2]], q);
      }],
      // giao điểm P của AB và CD
      [new RegExp('giao diem\\s+(' + PN + ')\\s+(?:cua\\s+)?(?:hai\\s+(?:duong thang|duong cheo|doan thang)\\s+)?' + SG + '\\s+(?:va|voi)\\s+' + SG, 'g'), function (m) { bld.inter(m[1], [m[2], m[3]], [m[4], m[5]]); }],
      // AM cắt đường tròn (O) tại D
      [new RegExp(SG + '\\s+cat\\s+(?:duong tron\\s*)?\\(\\s*(' + PN + ')\\s*\\)\\s+(?:tai|o)\\s+(?:diem\\s+(?:thu hai\\s+)?)?(' + PN + ')', 'g'), function (m) { lineCircle(m[1], m[2], m[3], m[4]); }],
      // D đối xứng với A qua M / qua BC
      [new RegExp('(' + PN + ')\\s+(?:la\\s+(?:diem\\s+)?)?doi xung\\s+(?:voi|cua)\\s+(' + PN + ')\\s+qua\\s+(?:diem\\s+)?(' + PN + ')(' + PN + ')?(?![A-Z])', 'g'), function (m) {
        if (m[4]) bld.reflectLine(m[1], m[2], m[3], m[4]); else bld.reflect(m[1], m[2], m[3]);
      }],
      // trên tia đối của tia MA lấy điểm D sao cho MD = MA
      [new RegExp('tia doi\\s+(?:cua\\s+tia\\s+)?(' + PN + ')(' + PN + ')\\s*,?\\s*(?:lay|xac dinh)\\s+(?:diem\\s+)?(' + PN + ')', 'g'), function (m) { bld.reflect(m[3], m[2], m[1]); }],
      // kéo dài AM lấy D sao cho MD = MA
      [new RegExp('keo dai\\s+' + SG + '\\s+(?:mot doan\\s+)?(?:lay\\s+(?:diem\\s+)?)?(' + PN + ')', 'g'), function (m) { bld.reflect(m[3], m[1], m[2]); }],
      // lấy điểm D thuộc cạnh AC / D nằm trên BC (khi không có quy tắc góc/song song/vuông góc gắn sau "sao cho")
      [new RegExp('(?:lay\\s+(?:mot\\s+)?(?:diem\\s+)?|diem\\s+|^|,\\s*)(' + PN + ')\\s+(?:la\\s+(?:mot\\s+)?diem\\s+)?(?:bat k[yi]\\s+)?(?:thuoc|nam tren|tren|nam giua)\\s+(?:canh\\s+|doan\\s+(?:thang\\s+)?|tia\\s+|duong\\s+thang\\s+)?' + SG + '(?![A-Z])', 'g'), function (m) {
        if (!bld.has(m[1])) placeOn(m[1], m[2], m[3], 0.38, m);
      }],
      // trên cạnh BC lấy điểm E
      [new RegExp('tren\\s+(?:canh|doan(?:\\s+thang)?|tia|duong thang)\\s+' + SG + '\\s+(?:lay|xac dinh)\\s+(?:(?:mot|hai)\\s+)?(?:diem\\s+)?(' + PN + ')(?:\\s*(?:,|va)\\s*(' + PN + '))?(?![A-Z])', 'g'), function (m) {
        if (!bld.has(m[3])) placeOn(m[3], m[1], m[2], 0.38, m);
        if (m[4] && !bld.has(m[4])) placeOn(m[4], m[1], m[2], 0.7, m);
      }],
      // dây AB của đường tròn (tránh tạo điểm A, B sớm ở lượt 0 nếu dây AB chỉ nhắc lại để lấy giao điểm từ các bước tiếp tuyến/cát tuyến)
      [new RegExp('day\\s+(?:cung\\s+)?' + SG + '(?![A-Z])', 'g'), function (m) {
        var o = Object.keys(bld.circles)[0]; if (!o) return;
        if (!bld.has(m[1]) || !bld.has(m[2])) {
          if (curPass === 0 && /\b(?:cat|di qua|la duong)\b/.test(curClause)) return;
        }
        if (!bld.has(m[1])) bld.point('on', [bld.circles[o]], { t: 3.6 }, m[1]);
        if (!bld.has(m[2])) bld.point('on', [bld.circles[o]], { t: 5.9 }, m[2]);
        bld.seg(m[1], m[2]); bld.say('dây ' + m[1] + m[2]);
      }],
      // lấy điểm C thuộc (O) / trên đường tròn (O) [sao cho AC < BC]
      [new RegExp('(' + PN + ')\\s+(?:la\\s+(?:mot\\s+)?diem\\s+)?(?:bat k[yi]\\s+)?(?:thuoc|nam tren|tren|di dong tren)\\s+(?:(?:nua\\s+)?duong tron\\s*(?:\\(\\s*(' + PN + ')\\s*\\))?|\\(\\s*(' + PN + ')\\s*\\))', 'g'), function (m) {
        var o = m[2] || m[3], c = circOf(o); if (!c || bld.has(m[1])) return;
        var oc = o && bld.has(o) ? o : Object.keys(bld.circles)[0];
        var th = 2.05, nOn = bld.objs.filter(function (q) { return q.t === 'on' && q.d[0] === c; }).length;
        if (nOn) th = 2.05 - 1.3 * nOn;
        var iq = new RegExp('sao cho\\s+(' + PN + ')(' + PN + ')\\s*([<>])\\s*(' + PN + ')(' + PN + ')').exec(curClause);
        if (iq && bld.has(oc)) {
          var P = m[1], l = [iq[1], iq[2]], r = [iq[4], iq[5]];
          var X = l[0] === P ? l[1] : l[1] === P ? l[0] : null, Y = r[0] === P ? r[1] : r[1] === P ? r[0] : null;
          var Mm = coords();
          if (X && Y && Mm(X) && Mm(Y) && Mm(oc)) {
            var near = iq[3] === '<' ? X : Y, far = near === X ? Y : X, O0 = Mm(oc), Nn = Mm(near), Ff = Mm(far);
            var a0 = Math.atan2(Nn.y - O0.y, Nn.x - O0.x), best = null;
            [a0 + 0.95, a0 - 0.95].forEach(function (a) {
              var pt = { x: O0.x + Math.cos(a), y: O0.y + Math.sin(a) };
              var ok = Math.hypot(pt.x - Nn.x, pt.y - Nn.y) < Math.hypot(pt.x - Ff.x, pt.y - Ff.y);
              var sc = (ok ? 2 : 0) + (pt.y > O0.y ? 1 : 0);
              if (!best || sc > best.sc) best = { a: a, sc: sc };
            });
            th = best.a;
          }
        }
        bld.point('on', [c], { t: th }, m[1]); bld.say(m[1] + ' thuộc đường tròn' + (iq ? ', ' + iq[1] + iq[2] + ' ' + iq[3] + ' ' + iq[4] + iq[5] : ''));
      }],
      // điểm M nằm ngoài đường tròn / nằm ngoài (O)
      [new RegExp('(?:diem\\s+)?(' + PN + ')\\s+(?:o\\s+)?(?:nam\\s+)?(?:o\\s+)?ngoai\\s+(?:(?:duong tron\\s*(?:\\(\\s*' + PN + '\\s*\\))?)|\\(\\s*' + PN + '\\s*\\))', 'g'), function (m) {
        var o = Object.keys(bld.circles)[0]; if (!o || bld.has(m[1])) return;
        var R = bld.objs.filter(function (x) { return x.id === bld.circles[o]; })[0].p.r || 3;
        bld.free(m[1], 2.3 * R, 0.4 * R); bld.say(m[1] + ' nằm ngoài đường tròn');
      }],
      // cát tuyến MCD (MC < MD)
      [new RegExp('cat tuyen\\s+(' + PN + ')(' + PN + ')(' + PN + ')(?![A-Za-z])', 'g'), function (m) {
        var Mp = m[1], C = m[2], D = m[3], o = Object.keys(bld.circles)[0];
        if (!o || !bld.has(Mp) || bld.has(C) || bld.has(D)) return;
        var c = bld.circles[o];
        var bw = new RegExp('tia\\s+' + Mp + '(' + PN + ')\\s+nam giua\\s+(?:hai\\s+)?tia\\s+' + Mp + '(' + PN + ')\\s+va\\s+(?:tia\\s+)?' + Mp + '(' + PN + ')').exec(curClause);
        var X = bw && bld.has(bw[2]) ? bw[2] : o, Y = bw && bld.has(bw[3]) ? bw[3] : null;
        if (!Y) { var tp = Object.keys(bld.pts).filter(function (n) { return n !== o && n !== Mp && bld.has(n); }); Y = tp[0] || null; }
        var dir = Y ? bld.add('aff', [bld.pts[X], bld.pts[Y]], { w: [0.55, 0.45] }, {}, 'x' + bld.nid, true) : bld.pts[o];
        var ln = bld.add('line', [bld.pts[Mp], dir], {}, {}, 'l' + bld.nid, true);
        var kC = interNow(ln, c, nearTo(Mp));
        bld.point('inter', [ln, c], { k: kC }, C); bld.point('inter', [ln, c], { k: 1 - kC }, D);
        bld.seg(Mp, D); bld.segKeys[[C, D].sort().join('|')] = bld.segKeys[[Mp, D].sort().join('|')];
        bld.say('cát tuyến ' + Mp + C + D + (bw ? ', tia ' + Mp + bw[1] + ' nằm giữa ' + Mp + bw[2] + ' và ' + Mp + bw[3] : ''));
      }],
      // Q là giao điểm của tia MO với đường tròn (O)
      [new RegExp('(' + PN + ')\\s+la\\s+giao diem\\s+(?:thu hai\\s+)?(?:cua\\s+)?(?:tia|duong thang|doan thang|doan)?\\s*' + SG + '\\s+(?:voi|va)\\s+(?:duong tron\\s*)?\\(\\s*(' + PN + ')\\s*\\)', 'g'), function (m) {
        var nm = m[1], a = m[2], b = m[3], c = bld.circles[m[4]] || circOf(m[4]);
        if (bld.has(nm) || !c || !bld.has(a) || !bld.has(b)) return;
        var ln = bld.line(a, b), btw = new RegExp(nm + '\\s+nam giua\\s+(' + PN + ')\\s+va\\s+(' + PN + ')').exec(curClause);
        var pref = btw ? function (p0, p1, V) { var u = V(btw[1]), v = V(btw[2]); function inside(p) { return (p.x - u.x) * (p.x - v.x) + (p.y - u.y) * (p.y - v.y) < 0; } return inside(p0) ? 0 : inside(p1) ? 1 : 0; }
          : /thu hai/.test(m[0]) ? farFromKnown : nearTo(a);
        bld.point('inter', [ln, c], { k: interNow(ln, c, pref) }, nm);
        bld.seg(a, nm); bld.ext.push([nm, a, b]);
        bld.say(nm + ' là giao điểm của ' + a + b + ' với (' + m[4] + ')');
      }],
      // đường kính AB của (O)
      [new RegExp('duong kinh\\s+' + SG + '(?![A-Z])', 'g'), function (m) {
        var o = Object.keys(bld.circles)[0];
        if (o && bld.has(m[1]) && !bld.has(m[2])) { bld.reflect(m[2], m[1], o); bld.log.pop(); bld.say('đường kính ' + m[1] + m[2]); return; }
        if (o && !bld.has(m[1]) && !bld.has(m[2])) {
          bld.point('on', [bld.circles[o]], { t: Math.PI }, m[1]);
          bld.reflect(m[2], m[1], o); bld.log.pop(); bld.say('đường kính ' + m[1] + m[2]);
        } else if (bld.has(m[1]) && bld.has(m[2]) && !o) {
          var c = 'O'; if (bld.has(c)) c = 'I';
          bld.point('mid', [bld.pts[m[1]], bld.pts[m[2]]], {}, c);
          bld.circles[c] = bld.add('circD', [bld.pts[m[1]], bld.pts[m[2]]], {}, {}, '(' + c + ')');
          bld.seg(m[1], m[2]); bld.say('đường tròn đường kính ' + m[1] + m[2]);
        }
      }],
      // hai tiếp tuyến tại A và B cắt nhau tại M
      [new RegExp('(?:hai\\s+)?tiep tuyen\\s+(?:cua\\s+(?:duong tron\\s*)?(?:\\(\\s*' + PN + '\\s*\\)\\s+)?)?tai\\s+(' + PN + ')\\s+va\\s+(' + PN + ')\\s+cat\\s+nhau\\s+(?:tai|o)\\s+(' + PN + ')', 'g'), function (m) {
        var P = m[1], Q = m[2], M = m[3], o = Object.keys(bld.circles)[0];
        if (!o || !bld.has(P) || !bld.has(Q) || bld.has(M)) return;
        var t1 = tangentAt(P), t2 = tangentAt(Q); if (!t1 || !t2) return;
        bld.point('inter', [t1, t2], { k: 0 }, M);
        bld.seg(P, M); bld.seg(Q, M); bld.right(o, P, M); bld.right(o, Q, M);
        bld.say('hai tiếp tuyến tại ' + P + ', ' + Q + ' cắt nhau tại ' + M);
      }],
      // tiếp tuyến MA, MB [với (O)]
      [new RegExp('tiep tuyen\\s+((?:' + PN + PN + '\\s*(?:,|va)\\s*)*' + PN + PN + ')(?:\\s+(?:voi|cua|den|toi)\\s+(?:duong tron\\s*)?(?:\\(\\s*(' + PN + ')\\s*\\))?)?', 'g'), function (m) {
        var o = m[2] || Object.keys(bld.circles)[0], c = bld.circles[o]; if (!c) return;
        var ps = pairs(m[1]); if (!ps.length || !bld.has(ps[0][0])) return;
        var M = ps[0][0], aux = bld.add('circD', [bld.pts[o], bld.pts[M]], {}, {}, 'c' + bld.nid, true);
        ps.forEach(function (p, i) {
          if (bld.has(p[1])) return;
          bld.point('inter', [c, aux], { k: i }, p[1]);
          bld.seg(M, p[1]); bld.seg(o, p[1], { dash: true }); bld.right(o, p[1], M);
        });
        bld.say('tiếp tuyến ' + ps.map(function (p) { return p.join(''); }).join(', '));
      }],
      // tiếp tuyến tại A (cắt BC tại D)
      [new RegExp('tiep tuyen\\s+(?:cua\\s+(?:duong tron\\s*)?(?:\\(\\s*' + PN + '\\s*\\)\\s*)?)?tai\\s+(?:diem\\s+)?(' + PN + ')(?:\\s+(?:cua\\s+(?:duong tron\\s*)?\\(\\s*' + PN + '\\s*\\))?\\s*,?\\s*cat\\s+(?:duong thang\\s+|tia\\s+|canh\\s+)?' + SG + '\\s+(?:tai|o)\\s+(' + PN + '))?', 'g'), function (m) {
        var t = tangentAt(m[1]); if (!t) return;
        bld.say('tiếp tuyến tại ' + m[1]);
        if (m[4] && bld.has(m[2]) && bld.has(m[3]) && !bld.has(m[4])) {
          bld.point('inter', [t, bld.line(m[2], m[3])], { k: 0 }, m[4]);
          bld.seg(m[2], m[3]); bld.ext.push([m[4], m[2], m[3]]);
          bld.say('tiếp tuyến tại ' + m[1] + ' cắt ' + m[2] + m[3] + ' tại ' + m[4]);
        }
      }],
      // các đường cao / trung tuyến / phân giác … cắt nhau tại H
      [new RegExp('(duong cao|trung tuyen|phan giac)\\s+((?:' + PN + PN + '\\s*(?:,|va)\\s*)+' + PN + PN + ')\\s+(?:dong quy|cat nhau)\\s+(?:tai|o)\\s+(' + PN + ')', 'g'), function (m) {
        var ps = pairs(m[2]); if (ps.length < 2) return;
        if (ps.slice(0, 2).every(function (p) { return bld.has(p[0]) && bld.has(p[1]); })) {
          bld.inter(m[3], ps[0], ps[1]); bld.log.pop();
          bld.say(m[3] + ' là giao điểm các ' + { 'duong cao': 'đường cao', 'trung tuyen': 'trung tuyến', 'phan giac': 'phân giác' }[m[1]]);
        }
      }],
      // tam giác ABC nội tiếp đường tròn (O)
      [new RegExp('tam giac\\s+(?:\\w+\\s+)?(' + PN + ')(' + PN + ')(' + PN + ')[^.]*?noi tiep\\s+(?:duong tron\\s*)?\\(\\s*(' + PN + ')\\s*\\)', 'g'), function (m) {
        var pts3 = [m[1], m[2], m[3]];
        if (!pts3.every(bld.has, bld)) return;
        var cid = ensureCirc('ngoai tiep', pts3, m[4]);
        if (cid) bld.say('tam giác ' + pts3.join('') + ' nội tiếp (' + m[4] + ')');
      }],
      // đường tròn Euler (9 điểm) của tam giác ABC
      [new RegExp('duong tron\\s+(?:Euler|9 diem|chin diem)(?:\\s*\\(\\s*(' + PN + ')\\s*\\))?\\s+(?:cua\\s+)?(?:tam giac\\s+)?(' + PN + ')?(' + PN + ')?(' + PN + ')?', 'g'), function (m) {
        var t3 = (m[2] && m[3] && m[4]) ? [m[2], m[3], m[4]] : tri;
        if (!t3 || !t3.every(bld.has, bld)) return;
        var mA = bld.add('mid', [bld.pts[t3[1]], bld.pts[t3[2]]], {}, {}, 'm' + bld.nid, true);
        var mB = bld.add('mid', [bld.pts[t3[0]], bld.pts[t3[2]]], {}, {}, 'm' + bld.nid, true);
        var mC = bld.add('mid', [bld.pts[t3[0]], bld.pts[t3[1]]], {}, {}, 'm' + bld.nid, true);
        var nm = m[1] || 'Eu';
        var cid = bld.add('circ3', [mA, mB, mC], {}, { color: secColors[secIdx++ % secColors.length], dash: true }, '(' + nm + ')');
        bld.circles[nm] = cid;
        bld.say('đường tròn Euler (' + nm + ') của tam giác ' + t3.join(''));
      }],
      // trọng tâm G, trực tâm H, tâm ngoại tiếp O, tâm nội tiếp I
      [new RegExp('(?:(' + PN + ')\\s+la\\s+)?(trong tam|truc tam|tam duong tron ngoai tiep|tam ngoai tiep|tam duong tron noi tiep|tam noi tiep)\\s*(?:(' + PN + ')\\s+)?(?:cua\\s+)?(?:tam giac\\s+(' + PN + ')(' + PN + ')(' + PN + '))?', 'g'), function (m) {
        var nm = m[1] || m[3] || (m[2].indexOf('trong') >= 0 ? 'G' : m[2].indexOf('truc') >= 0 ? 'H' : m[2].indexOf('ngoai') >= 0 ? 'O' : 'I');
        var t3 = m[4] ? [m[4], m[5], m[6]] : tri;
        if (!t3 || bld.has(nm) || !t3.every(bld.has, bld)) return;
        if (m[2].indexOf('trong') >= 0) {
          var m1 = bld.add('mid', [bld.pts[t3[1]], bld.pts[t3[2]]], {}, {}, 'm' + bld.nid, true), m2 = bld.add('mid', [bld.pts[t3[0]], bld.pts[t3[2]]], {}, {}, 'm' + bld.nid, true);
          var l1 = bld.add('line', [bld.pts[t3[0]], m1], {}, {}, 'l' + bld.nid, true), l2 = bld.add('line', [bld.pts[t3[1]], m2], {}, {}, 'l' + bld.nid, true);
          bld.point('inter', [l1, l2], { k: 0 }, nm); bld.say(nm + ' là trọng tâm tam giác ' + t3.join(''));
        } else if (m[2].indexOf('truc') >= 0) {
          var p1 = bld.add('perp', [bld.line(t3[1], t3[2]), bld.pts[t3[0]]], {}, {}, 'l' + bld.nid, true), p2 = bld.add('perp', [bld.line(t3[0], t3[2]), bld.pts[t3[1]]], {}, {}, 'l' + bld.nid, true);
          bld.point('inter', [p1, p2], { k: 0 }, nm); bld.say(nm + ' là trực tâm tam giác ' + t3.join(''));
        } else if (m[2].indexOf('ngoai') >= 0) {
          ensureCirc('ngoai tiep', t3, nm); bld.say(nm + ' là tâm ngoại tiếp tam giác ' + t3.join(''));
        } else {
          ensureCirc('noi tiep', t3, nm); bld.say(nm + ' là tâm nội tiếp tam giác ' + t3.join(''));
        }
      }],
      // nối / vẽ đoạn DE, AM
      [new RegExp('(?:noi|ve doan(?: thang)?|ke doan(?: thang)?|ve|ke)\\s+((?:' + PN + PN + '\\s*(?:,|va)\\s*)*' + PN + PN + ')(?![A-Z])(?!\\s*(?:vuong goc|song song))', 'g'), function (m) {
        pairs(m[1]).forEach(function (p) { if (bld.has(p[0]) && bld.has(p[1])) bld.seg(p[0], p[1]); });
      }]
    ];

    // Thu thập mọi khớp và thực thi nhiều lượt (tối đa 3 pass) để tự giải thứ tự phụ thuộc phức tạp
    var hits = [], used = cl.map(function () { return false; }), curClause = '';
    cl.forEach(function (clause, ci) {
      rules.forEach(function (r, ri) {
        r[0].lastIndex = 0; var mm;
        while ((mm = r[0].exec(clause))) {
          hits.push({ ci: ci, at: mm.index, ri: ri, m: mm, done: false });
          if (!mm[0].length) r[0].lastIndex++;
        }
      });
    });
    hits.sort(function (x, y) { return x.ci - y.ci || x.at - y.at || x.ri - y.ri; });

    for (var pass = 0; pass < 3; pass++) {
      curPass = pass;
      var progress = false;
      hits.forEach(function (h) {
        if (h.done) return;
        curClause = cl[h.ci];
        var n0 = bld.log.length, o0 = bld.objs.length;
        try { rules[h.ri][1](h.m); } catch (e) { /* bỏ qua câu lỗi */ }
        if (bld.log.length > n0 || bld.objs.length > o0) {
          h.done = true;
          used[h.ci] = true;
          progress = true;
        }
      });
      if (!progress) break;
    }

    // phương trình vectơ
    var every = allClauses(s);
    every.forEach(function (c) { var n0 = bld.log.length; try { vecEquation(c); } catch (e) { /* */ } if (bld.log.length > n0) { var k = cl.indexOf(c); if (k >= 0) used[k] = true; } });
    var vk = {}, nv = 0;
    (s.match(/→([A-Z]'?\d?)([A-Z]'?\d?)/g) || []).forEach(function (t) {
      var nm = names(t); if (nm.length !== 2 || nm[0] === nm[1] || !bld.has(nm[0]) || !bld.has(nm[1]) || vk[nm.join('')]) return;
      vk[nm.join('')] = 1; nv++;
      bld.add('vec', [bld.pts[nm[0]], bld.pts[nm[1]]], {}, { color: '#2563eb', w: 1.8 }, 'v' + bld.nid);
    });
    if (nv) { bld.say('vẽ ' + nv + ' vectơ: ' + Object.keys(vk).map(function (k) { return '→' + k; }).join(', ')); cl.forEach(function (c, i) { if (/→/.test(c)) used[i] = true; }); }

    finalizeLC(bld);

    var miss = cl.filter(function (c, i) {
      if (used[i]) return false;
      if (i === 0 || (/tam giac|tu giac|ngu giac|luc giac|hinh|duong tron/.test(c) && cl[0] === c)) return false;
      return /[A-Z]/.test(c) && !/^(cho|biet|voi)\b/.test(c);
    });
    return { bld: bld, miss: miss };
  }

  function finalizeLC(bld) {
    (bld.lc2 || []).forEach(function (q) {
      var nm = q[0], subj = q[1], c = q[2];
      delete bld.pts[nm];
      var data = { objs: bld.objs.concat([{ id: 'x0', t: 'inter', d: [subj, c], p: { k: 0 }, s: {}, n: 'x0' }, { id: 'x1', t: 'inter', d: [subj, c], p: { k: 1 }, s: {}, n: 'x1' }]) };
      var M = MN.Geo.makeModel(data); M.recompute();
      var cand = [M.V('x0'), M.V('x1')], known = Object.keys(bld.pts).map(function (n) { return M.V(bld.pts[n]); }).filter(Boolean);
      var k = 0, bestD = -1;
      cand.forEach(function (p, i) { if (!p) return; var dmin = Math.min.apply(null, known.map(function (z) { return Math.hypot(z.x - p.x, z.y - p.y); }).concat([1e9])); if (dmin > bestD) { bestD = dmin; k = i; } });
      bld.point('inter', [subj, c], { k: k }, nm);
      if (q[3]) bld.seg(q[3][0], nm); else if (q[4]) bld.seg(q[4], nm);
    });
    if (!bld.lc) return;
    bld.lc.forEach(function (q) {
      var nm = q[0], a = q[1], b = q[2], c = q[3];
      delete bld.pts[nm];
      var ln = bld.line(a, b);
      var data = { objs: bld.objs.concat([{ id: 'x0', t: 'inter', d: [ln, c], p: { k: 0 }, s: {}, n: 'x0' }, { id: 'x1', t: 'inter', d: [ln, c], p: { k: 1 }, s: {}, n: 'x1' }]) };
      var M = MN.Geo.makeModel(data); M.recompute();
      var A = M.V(bld.pts[a]), p0 = M.V('x0'), p1 = M.V('x1'), k = 0;
      if (p0 && p1 && A) k = Math.hypot(p0.x - A.x, p0.y - A.y) >= Math.hypot(p1.x - A.x, p1.y - A.y) ? 0 : 1;
      else if (!p0 && p1) k = 1;
      bld.point('inter', [ln, c], { k: k }, nm);
      bld.seg(a, nm);
    });
  }

  function extendSegs(data, bld) {
    var M = MN.Geo.makeModel(data); M.recompute();
    (bld.ext || []).forEach(function (e) {
      var P = M.V(bld.pts[e[0]]), A = M.V(bld.pts[e[1]]), Bp = M.V(bld.pts[e[2]]);
      if (!P || !A || !Bp) return;
      var dx = Bp.x - A.x, dy = Bp.y - A.y, t = ((P.x - A.x) * dx + (P.y - A.y) * dy) / (dx * dx + dy * dy || 1);
      if (t > 1 + 1e-6) data.objs.push({ id: 'g' + (data.nid++), t: 'seg', d: [bld.pts[e[2]], bld.pts[e[0]]], p: {}, s: { dash: true }, n: 'o' + data.nid });
      if (t < -1e-6) data.objs.push({ id: 'g' + (data.nid++), t: 'seg', d: [bld.pts[e[1]], bld.pts[e[0]]], p: {}, s: { dash: true }, n: 'o' + data.nid });
    });
  }

  function fitView(data, w, h) {
    var M = MN.Geo.makeModel(data); M.recompute();
    var px0 = Infinity, py0 = Infinity, px1 = -Infinity, py1 = -Infinity;
    data.objs.forEach(function (o) {
      if (!o.v || o.aux || !MN.Geo.isP(o)) return;
      px0 = Math.min(px0, o.v.x); py0 = Math.min(py0, o.v.y);
      px1 = Math.max(px1, o.v.x); py1 = Math.max(py1, o.v.y);
    });
    var ptSpan = isFinite(px0) ? Math.max(2, px1 - px0, py1 - py0) : 6;
    var x0 = px0, y0 = py0, x1 = px1, y1 = py1;
    function inc(x, y) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    var circCount = 0;
    data.objs.forEach(function (o) {
      if (!o.v || o.aux || !MN.Geo.isC(o)) return;
      circCount++;
      // Không để đường tròn phụ ngoại tiếp quá lớn làm thu nhỏ toàn bộ hình vẽ chính
      if (circCount === 1 || o.v.r <= ptSpan * 1.45) {
        inc(o.v.c.x - o.v.r, o.v.c.y - o.v.r);
        inc(o.v.c.x + o.v.r, o.v.c.y + o.v.r);
      }
    });
    if (!isFinite(x0)) return;
    var dx = Math.max(1, x1 - x0), dy = Math.max(1, y1 - y0);
    data.view = { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, scale: Math.min((w - 76) / dx, (h - 76) / dy) };
  }

  // ---------------- hình không gian ----------------
  function build3D(text) {
    var s = prep(text), cl = constructionPart(s), all = cl.join('. ');
    var id = null, lab = '';
    var has = function (re) { return re.test(all); };
    if (has(/lap phuong/)) { id = 'lapphuong'; lab = 'hình lập phương'; }
    else if (has(/hop chu nhat/)) { id = 'hop'; lab = 'hình hộp chữ nhật'; }
    else if (has(/tu dien deu/)) { id = 'tudien'; lab = 'tứ diện đều'; }
    else if (has(/lang tru\s+(?:tam giac|tam giac deu)/)) { id = 'langtru3'; lab = 'lăng trụ tam giác đều'; }
    else if (has(/lang tru\s+tu giac|lang tru dung\s+.*hinh vuong/)) { id = 'langtru4'; lab = 'lăng trụ tứ giác đều'; }
    else if (has(/hinh non|khoi non/)) { id = 'non'; lab = 'hình nón'; }
    else if (has(/hinh tru|khoi tru/)) { id = 'tru'; lab = 'hình trụ'; }
    else if (has(/hinh cau|mat cau|khoi cau/)) { id = 'cau'; lab = 'hình cầu'; }
    else if (has(/chop\s+(?:tu giac deu|S\.ABCD deu)|S\.ABCD\s+(?:la hinh chop\s+)?(?:tu giac\s+)?deu/)) { id = 'chop4deu'; lab = 'hình chóp tứ giác đều S.ABCD'; }
    else if (has(/chop\s+tam giac deu|S\.ABC\s+(?:la hinh chop\s+)?(?:tam giac\s+)?deu/)) { id = 'chop3deu'; lab = 'hình chóp tam giác đều S.ABC'; }
    else if (has(/S\.ABCD/)) { id = has(/chu nhat/) ? 'chopSAcn' : 'chopSA4'; lab = 'hình chóp S.ABCD, SA ⊥ đáy, đáy hình ' + (id === 'chopSAcn' ? 'chữ nhật' : 'vuông'); }
    else if (has(/S\.ABC/)) { id = 'chopSA3'; lab = 'hình chóp S.ABC, SA ⊥ đáy, ABC vuông tại B'; }
    else if (has(/tu dien/)) { id = 'tudien'; lab = 'tứ diện'; }
    if (!id) return null;
    function grab(re) { var m = re.exec(all); return m ? num(m[1]) : null; }
    var a = grab(/canh(?: day)?(?: bang)?\s*(?:a\s*=\s*)?(\d+(?:\.\d+)?)/) || grab(/AB\s*=\s*(\d+(?:\.\d+)?)/) || 2;
    var b = grab(/(?:AD|BC)\s*=\s*(\d+(?:\.\d+)?)/) || grab(/chieu rong(?: bang)?\s*(\d+(?:\.\d+)?)/) || (id === 'hop' || id === 'chopSAcn' ? a * 1.5 : a);
    var h = grab(/(?:SA|SO|SH|AA'|chieu cao(?: bang)?|h\s*=)\s*=?\s*(\d+(?:\.\d+)?)/) || (id === 'langtru3' || id === 'langtru4' ? 3 : 2);
    var r = grab(/ban kinh(?: day)?(?: bang)?\s*(?:r\s*=\s*|R\s*=\s*)?(\d+(?:\.\d+)?)/) || 1.5;
    var P = { a: a, b: b, h: h, r: r };
    if (id === 'hop' && !grab(/(?:AD|BC)\s*=\s*(\d+(?:\.\d+)?)/)) P = { a: a * 1.5, b: a, h: h };
    var d = MN.Solid.create();
    d.preset = id; d.params = {}; Object.keys(P).forEach(function (k) { d.params[k] = String(P[k]).replace('.', ','); });
    MN.Solid.build(d, id, P);
    var log = ['Hình cơ sở: ' + lab], miss = [];
    cl.forEach(function (c, i) {
      if (i === 0) return;
      var done = false, m, re;
      re = new RegExp('(?<![A-Za-z])((?:' + PN + '\\s*(?:,|va)\\s*)*' + PN + ')\\s+(?:lan luot\\s+)?la\\s+(?:cac\\s+)?trung diem\\s+(?:cua\\s+)?(?:cac\\s+)?(?:canh\\s+)?((?:' + PN + PN + '\\s*(?:,|va)\\s*)*' + PN + PN + ')', 'g');
      while ((m = re.exec(c))) { var ns = names(m[1]), ps = pairs(m[2]); ns.forEach(function (n, k) { if (ps[k]) { try { MN.Solid.runCmd(d, n + ' = trungdiem(' + ps[k][0] + ';' + ps[k][1] + ')'); log.push(n + ' là trung điểm ' + ps[k].join('')); done = true; } catch (e) { /* */ } } }); }
      re = new RegExp('(' + PN + ')\\s+la\\s+hinh chieu\\s+(?:vuong goc\\s+)?cua\\s+(' + PN + ')\\s+(?:tren|len|xuong)\\s+(?:canh\\s+|duong thang\\s+)?' + SG, 'g');
      while ((m = re.exec(c))) { try { MN.Solid.runCmd(d, m[1] + ' = hinhchieu(' + m[2] + ';' + m[3] + ';' + m[4] + ')'); log.push(m[1] + ' là hình chiếu của ' + m[2] + ' trên ' + m[3] + m[4]); done = true; } catch (e) { /* */ } }
      re = new RegExp('(' + PN + ')\\s+la\\s+giao diem\\s+(?:cua\\s+)?(?:hai\\s+duong cheo\\s+)?AC\\s+va\\s+BD', 'g');
      while ((m = re.exec(c))) { try { if (!d.sc.pts[m[1]]) MN.Solid.runCmd(d, m[1] + ' = trungdiem(A;C)'); MN.Solid.runCmd(d, 'doan(A;C)'); MN.Solid.runCmd(d, 'doan(B;D)'); log.push(m[1] + ' là giao điểm AC và BD'); done = true; } catch (e) { /* */ } }
      re = new RegExp('(?:noi|ve|ke)\\s+(?:doan\\s+(?:thang\\s+)?)?((?:' + PN + PN + '\\s*(?:,|va)\\s*)*' + PN + PN + ')', 'g');
      while ((m = re.exec(c))) pairs(m[1]).forEach(function (p) { try { MN.Solid.runCmd(d, 'doan(' + p[0] + ';' + p[1] + ')'); done = true; } catch (e) { /* */ } });
      if (!done && /[A-Z]/.test(c)) miss.push(c);
    });
    d.results = [];
    return { item: { type: 'solid', w: 460, h: 400, solid: d }, log: log, miss: miss };
  }

  // ---------------- đồ thị ----------------
  function buildGraph(text) {
    var s = noAcc(text).replace(/[−–]/g, '-');
    s = s.replace(/(\d),(\d)/g, '$1.$2');
    var re = /(?:\(\s*([A-Za-z]\w*'?)\s*\)\s*:?\s*)?y\s*=\s*([-+*/^().\s0-9xm√²³]+)/g, m, fns = [], log = [], miss = [];
    var mv = /\bm\s*=\s*(-?\d+(?:[.,]\d+)?)/.exec(s);
    while ((m = re.exec(s))) {
      var ex = m[2].trim().replace(/²/g, '^2').replace(/³/g, '^3').replace(/[.\s]+$/, '').trim();
      if (!ex || !/x|\d/.test(ex)) continue;
      if (/\bm\b/.test(ex)) { if (mv) ex = ex.replace(/\bm\b/g, '(' + mv[1].replace(',', '.') + ')'); else { miss.push('y = ' + ex + ' (còn tham số m — hãy cho giá trị m)'); continue; } }
      if (/[^0-9x+\-*/^().\s√a-z]/i.test(ex)) { miss.push('y = ' + ex); continue; }
      try { var f = U.compile(ex); if (!isFinite(f(0.7)) && !isFinite(f(1.3)) && !isFinite(f(-1.1))) throw 0; } catch (e) { miss.push('y = ' + ex); continue; }
      var col = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#ea580c'][fns.length % 5];
      fns.push({ id: U.uid('f'), expr: ex, color: col, show: true });
      log.push((m[1] ? '(' + m[1] + '): ' : '') + 'y = ' + ex);
    }
    if (!fns.length) return miss.length ? { item: null, log: [], miss: miss } : null;
    var g = MN.Graph.create(); g.fns = fns; g.showPts = false;
    var ys = [];
    fns.forEach(function (f) { var fn = U.compile(f.expr); for (var x = -4; x <= 4; x += 0.25) { var v = fn(x); if (isFinite(v)) ys.push(v); } });
    ys.sort(function (a, b) { return a - b; });
    var lo = ys[Math.floor(ys.length * 0.05)] || -5, hi = ys[Math.floor(ys.length * 0.8)] || 5;
    lo = Math.min(lo, -2); hi = Math.max(hi, 2);
    var pad = (hi - lo) * 0.25;
    g.view = { xmin: -5, xmax: 5, ymin: Math.floor(lo - pad), ymax: Math.ceil(hi + pad) };
    return { item: { type: 'graph', w: 460, h: 360, graph: g }, log: ['Đồ thị: ' + log.join(' · ')], miss: miss };
  }

  // ---------------- API ----------------
  function fromText(text) {
    var t = String(text || '').trim();
    if (!t) return { item: null, log: [], miss: [], err: 'Hãy nhập đề bài.' };
    var n = prep(t);
    if (/S\.[A-Z]{3,4}|lang tru|lap phuong|hop chu nhat|tu dien|hinh non|hinh tru|hinh cau|mat cau|khoi (?:chop|non|tru|cau)|hinh chop/.test(n)) {
      var r3 = build3D(t); if (r3) return r3;
    }
    var r2 = build2D(t);
    if (r2) {
      var data = MN.Geo.create();
      data.objs = r2.bld.objs; data.nid = r2.bld.nid + 5; data.style = 'clean';
      extendSegs(data, r2.bld);
      var W = 540, H = 420;
      fitView(data, W, H);
      var warn = [], Mw = MN.Geo.makeModel(data); Mw.recompute();
      var named = Object.keys(r2.bld.pts).filter(function (n) { var o = Mw.by[r2.bld.pts[n]]; return o && o.v; });
      named.forEach(function (a, i) { named.slice(i + 1).forEach(function (b) { var p = Mw.V(r2.bld.pts[a]), q = Mw.V(r2.bld.pts[b]); if (Math.hypot(p.x - q.x, p.y - q.y) < 1e-6) warn.push('Theo dữ kiện của đề, ' + b + ' trùng với ' + a + ' — có thể đề bị chép nhầm.'); }); });
      named.forEach(function (n) { if (!Mw.V(r2.bld.pts[n])) warn.push('Không dựng được điểm ' + n + ' (các đường không cắt nhau).'); });
      return { item: { type: 'geo', w: W, h: H, geo: data }, log: r2.bld.log, miss: r2.miss, warn: warn };
    }
    var rg = buildGraph(t);
    if (rg && rg.item) return rg;
    return { item: null, log: [], miss: rg ? rg.miss : [], err: 'Chưa nhận ra hình cơ sở. Đề nên có một trong các cụm: "tam giác ABC", "tứ/ngũ/lục giác ... nội tiếp (O)", "hình vuông/chữ nhật/bình hành/thoi/thang ABCD", "đường tròn (O; R)", "hình chóp S.ABCD", "hình lập phương", "y = …".' };
  }

  // ---------------- giao diện ----------------
  var SAMPLES = [
    ['Đường cao, trung điểm', 'Cho tam giác ABC vuông tại A có AB = 6 cm, AC = 8 cm, đường cao AH. Gọi M, N lần lượt là trung điểm của AB, AC. Chứng minh tứ giác AMHN… '],
    ['Phân giác, song song', 'Cho tam giác ABC nhọn, phân giác AD. Qua D kẻ đường thẳng song song với AB, cắt AC tại E. Gọi I là giao điểm của AD và BE.'],
    ['Đối xứng, trung tuyến', 'Cho tam giác ABC cân tại A, đường trung tuyến AM. Trên tia đối của tia MA lấy điểm D sao cho MD = MA. Chứng minh ABDC là hình thoi.'],
    ['Hình chữ nhật', 'Cho hình chữ nhật ABCD có AB = 8 cm, BC = 6 cm. Kẻ AH vuông góc với BD tại H. Gọi M là trung điểm của BH.'],
    ['Đường tròn, tiếp tuyến', 'Cho đường tròn (O; 3 cm) và điểm M nằm ngoài đường tròn. Kẻ các tiếp tuyến MA, MB với đường tròn (O). Gọi H là giao điểm của OM và AB.'],
    ['(O) & đường thẳng d', 'Cho đường tròn (O; R) và một đường thẳng d không cắt (O). Kẻ OH vuông góc với d tại H. Từ một điểm M bất kỳ trên d (M khác H), kẻ hai tiếp tuyến MA, MB với (O) (A, B là các tiếp điểm). Dây AB cắt OH tại I và cắt OM tại K.'],
    ['Đường tròn ngoại tiếp', 'Cho tam giác ABC nhọn nội tiếp đường tròn (O). Các đường cao AD, BE, CF cắt nhau tại H.'],
    ['Ngũ giác HSGS (Olympiad)', 'Bài toán 100. (HSGS V2 2018) Cho ngũ giác lồi ABCDE nội tiếp đường tròn (O) có CD song song với BE. Hai đường chéo CE và BD cắt nhau tại P . Điểm M thuộc đoạn thẳng BE sao cho ̂ M AB = ̂ P AE. Điểm K thuộc đường thẳng AC sao cho M K song song với AD, điểm L thuộc đường thẳng AD sao cho M L song song với AC. Đường tròn ngoại tiếp tam giác KBC lần lượt cắt BD, CE tại Q, S (Q khác B, S khác C). 1. Chứng minh rằng ba điểm K, M, Q thẳng hàng. 2. Đường tròn ngoại tiếp tam giác LDE lần lượt cắt BD, CE tại T, R (T khác D, R khác E). Chứng minh rằng năm điểm M, S, Q, R, T cùng thuộc một đường tròn.'],
    ['Hình chóp', 'Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh 3, SA vuông góc với đáy, SA = 4. Gọi M là trung điểm của SC, O là giao điểm của AC và BD.'],
    ['Đồ thị', 'Cho hàm số y = 2x - 1 có đồ thị (d) và (P): y = x² . Vẽ (d) và (P) trên cùng một hệ trục toạ độ.']
  ];
  var css = '.af-ov{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:9000;display:flex;align-items:center;justify-content:center}' +
    '.af-box{background:#fff;border-radius:14px;width:min(1040px,96vw);max-height:94vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.3);font:14px/1.45 "Segoe UI",Roboto,Arial,sans-serif;color:#1c1917}' +
    '.af-hd{display:flex;align-items:center;justify-content:space-between;padding:12px 18px;border-bottom:1px solid #e7e5e4}.af-hd b{font-size:16px}.af-x{border:0;background:none;font-size:22px;cursor:pointer;color:#78716c}' +
    '.af-bd{display:grid;grid-template-columns:1fr 1.2fr;gap:14px;padding:14px 18px;overflow:auto}' +
    '.af-bd textarea{width:100%;min-height:175px;resize:vertical;border:1px solid #d6d3d1;border-radius:10px;padding:10px;font:14.5px/1.5 "Segoe UI",Roboto,Arial,sans-serif;box-sizing:border-box}' +
    '.af-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.af-chip{border:1px solid #d6d3d1;background:#fafaf9;border-radius:16px;padding:3px 10px;font-size:12.5px;cursor:pointer}.af-chip:hover{background:#fef3c7;border-color:#f59e0b}' +
    '.af-pv{border:1px solid #e7e5e4;border-radius:10px;background:#fff;min-height:310px;display:flex;align-items:center;justify-content:center;overflow:hidden}.af-pv svg{max-width:100%;height:auto}' +
    '.af-log{margin-top:8px;font-size:12.5px;max-height:145px;overflow:auto}.af-log div{padding:1px 0}.af-ok{color:#166534}.af-miss{color:#b45309}.af-err{color:#b91c1c}' +
    '.af-tip{font-size:12px;color:#57534e;margin-top:6px}.af-ft{display:flex;justify-content:flex-end;gap:8px;padding:12px 18px;border-top:1px solid #e7e5e4}' +
    '.af-btn{border:1px solid #d6d3d1;background:#fff;border-radius:8px;padding:7px 14px;cursor:pointer;font-size:14px}.af-btn.pri{background:#9f1239;border-color:#9f1239;color:#fff}.af-btn:disabled{opacity:.45;cursor:default}' +
    '@media(max-width:760px){.af-bd{grid-template-columns:1fr}}';
  var last = null;
  function open() {
    if (!document.getElementById('af-css')) { var st = document.createElement('style'); st.id = 'af-css'; st.textContent = css; document.head.appendChild(st); }
    var ov = document.createElement('div'); ov.className = 'af-ov';
    ov.innerHTML = '<div class="af-box" role="dialog" aria-label="Nhập đề tạo hình"><div class="af-hd"><b>📐 Nhập đề → tự tạo hình (Hỗ trợ đề HSG / Olympiad)</b><button class="af-x" title="Đóng">×</button></div>' +
      '<div class="af-bd"><div><textarea class="af-ta" placeholder="Dán hoặc gõ đề bài, kể cả đề HSG / Olympiad nhiều ý có LaTeX hoặc copy từ PDF..."></textarea>' +
      '<div class="af-chips">' + SAMPLES.map(function (x, i) { return '<button type="button" class="af-chip" data-i="' + i + '">' + x[0] + '</button>'; }).join('') + '</div>' +
      '<div class="af-tip">Nhận ra: tam giác, tứ/ngũ/lục giác nội tiếp (O), song song, vuông góc, góc bằng nhau (∠MAB = ∠PAE), đường tròn ngoại/nội tiếp/Euler cắt nhau (tránh điểm trùng), cát tuyến, tiếp tuyến, trung điểm, chính giữa cung, trọng tâm, trực tâm, vectơ, hình chóp/lăng trụ, đồ thị.</div></div>' +
      '<div><div class="af-pv"><span style="color:#a8a29e">Hình xem trước sẽ hiện ở đây</span></div><div class="af-log"></div></div></div>' +
      '<div class="af-ft"><label style="margin-right:auto;font-size:13px;display:flex;align-items:center;gap:6px"><input type="checkbox" class="af-wt" checked> Chèn kèm đề bài phía trên hình</label><button class="af-btn af-cancel">Đóng</button><button class="af-btn pri af-ins" disabled>Chèn hình vào trang</button></div></div>';
    document.body.appendChild(ov);
    var ta = ov.querySelector('.af-ta'), pv = ov.querySelector('.af-pv'), lg = ov.querySelector('.af-log'), ins = ov.querySelector('.af-ins');
    function close() { ov.remove(); }
    ov.querySelector('.af-x').onclick = close; ov.querySelector('.af-cancel').onclick = close;
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) close(); });
    ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); e.stopPropagation(); });
    var tmr = null;
    function update() {
      var r = fromText(ta.value); last = r;
      if (r.item) {
        var it = JSON.parse(JSON.stringify(r.item));
        pv.innerHTML = MN.app && MN.app.widgetSVG ? MN.app.widgetSVG(it, { exporting: true }) : '';
        var svg = pv.querySelector('svg'); if (svg) { svg.setAttribute('viewBox', '0 0 ' + it.w + ' ' + it.h); svg.removeAttribute('width'); svg.removeAttribute('height'); svg.style.width = '100%'; }
      } else pv.innerHTML = '<span style="color:#a8a29e">' + (r.err ? U.esc(r.err) : 'Chưa có hình') + '</span>';
      lg.innerHTML = (r.log || []).map(function (x) { return '<div class="af-ok">✓ ' + U.esc(x) + '</div>'; }).join('') +
        (r.warn || []).map(function (x) { return '<div class="af-err">⚠ ' + U.esc(x) + '</div>'; }).join('') +
        (r.miss || []).map(function (x) { return '<div class="af-miss">⚠ Chưa hiểu: “' + U.esc(x) + '” — có thể vẽ thêm bằng tay</div>'; }).join('');
      ins.disabled = !r.item;
    }
    ta.addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(update, 250); });
    ov.querySelectorAll('.af-chip').forEach(function (b) { b.onclick = function () { ta.value = SAMPLES[+b.dataset.i][1]; update(); }; });
    ins.onclick = function () {
      if (!last || !last.item) return;
      var it = JSON.parse(JSON.stringify(last.item));
      it.id = U.uid(it.type === 'geo' ? 'h' : it.type === 'solid' ? 's' : 'g');
      if (MN.app && MN.app.insertWidget) MN.app.insertWidget(it, ta.value.trim(), ov.querySelector('.af-wt').checked);
      close();
    };
    setTimeout(function () { ta.focus(); }, 30);
  }
  MN.AutoFig = { fromText: fromText, open: open, SAMPLES: SAMPLES };
})(this);
