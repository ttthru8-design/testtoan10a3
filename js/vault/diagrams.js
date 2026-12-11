/* =====================================================================
   DARK ARTS OF SCHOOL SCIENCE — Meaningful Pedagogical SVG Diagrams
   Only renders crisp conceptual diagrams tailored to specific techniques
   ===================================================================== */
(function (root) {
  'use strict';

  function L(o) {
    return root.EduLang ? root.EduLang.L(o, false) : (o && (o.vi || o.en)) || '';
  }

  var BUILDERS = {
    'dot-from-sides': function () {
      return {
        caption: { vi: 'Tam giác vector đóng kín: a - b nối hai đầu mút A và B', en: 'Closed vector triangle: difference b - a closes the angle θ' },
        svg: '<svg viewBox="0 0 360 155" width="360" height="155" aria-hidden="true">' +
          '<defs><marker id="va1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#22d3ee"/></marker>' +
          '<marker id="va2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#ff7a1a"/></marker></defs>' +
          '<line x1="48" y1="122" x2="290" y2="122" stroke="#22d3ee" stroke-width="2.5" marker-end="url(#va1)"/>' +
          '<line x1="48" y1="122" x2="188" y2="30" stroke="#22d3ee" stroke-width="2.5" marker-end="url(#va1)"/>' +
          '<line x1="190" y1="31" x2="292" y2="120" stroke="#ff7a1a" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#va2)"/>' +
          '<path d="M 88,122 A 40,40 0 0,0 82,100" fill="none" stroke="#fde68a" stroke-width="1.6"/>' +
          '<text x="95" y="112" fill="#fde68a" font-size="13" font-family="JetBrains Mono">θ</text>' +
          '<text x="34" y="132" fill="#f4ead8" font-size="13" font-family="Lora">O</text>' +
          '<text x="172" y="141" fill="#22d3ee" font-size="13" font-family="JetBrains Mono">|a|</text>' +
          '<text x="100" y="68" fill="#22d3ee" font-size="13" font-family="JetBrains Mono">|b|</text>' +
          '<text x="242" y="68" fill="#ff7a1a" font-size="13" font-family="JetBrains Mono">|a - b|</text>' +
        '</svg>'
      };
    },
    'dot-from-sum-diff': function () {
      return {
        caption: { vi: 'Hai đường chéo a + b và a - b chia đôi hình bình hành', en: 'Parallelogram diagonals (a + b) and (a - b) link sum and difference norms' },
        svg: '<svg viewBox="0 0 360 155" width="360" height="155" aria-hidden="true">' +
          '<polygon points="48,125 228,125 292,35 112,35" fill="rgba(34,211,238,0.06)" stroke="#22d3ee" stroke-width="1.8"/>' +
          '<line x1="48" y1="125" x2="292" y2="35" stroke="#4ade80" stroke-width="2.3"/>' +
          '<line x1="112" y1="35" x2="228" y2="125" stroke="#ff7a1a" stroke-width="2.3" stroke-dasharray="5 3"/>' +
          '<text x="135" y="142" fill="#22d3ee" font-size="13" font-family="JetBrains Mono">|a|</text>' +
          '<text x="64" y="82" fill="#22d3ee" font-size="13" font-family="JetBrains Mono">|b|</text>' +
          '<text x="202" y="64" fill="#4ade80" font-size="13" font-family="JetBrains Mono">|a+b|</text>' +
          '<text x="148" y="106" fill="#ff7a1a" font-size="13" font-family="JetBrains Mono">|a-b|</text>' +
        '</svg>'
      };
    },
    'vector-projection-length': function () {
      return {
        caption: { vi: 'Chiếu vuông góc từ C lên phương AB: thành phần song song và phần trực giao', en: 'Orthogonal projection splits AC cleanly into parallel AH and perpendicular HC' },
        svg: '<svg viewBox="0 0 360 155" width="360" height="155" aria-hidden="true">' +
          '<line x1="36" y1="124" x2="324" y2="124" stroke="rgba(244,234,216,0.35)" stroke-width="1.5"/>' +
          '<line x1="46" y1="124" x2="224" y2="124" stroke="#22d3ee" stroke-width="3.2"/>' +
          '<line x1="46" y1="124" x2="224" y2="36" stroke="#f4ead8" stroke-width="2"/>' +
          '<line x1="224" y1="36" x2="224" y2="124" stroke="#ff7a1a" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<rect x="214" y="114" width="10" height="10" fill="none" stroke="#ff7a1a" stroke-width="1.5"/>' +
          '<circle cx="46" cy="124" r="3.5" fill="#f4ead8"/><circle cx="290" cy="124" r="3.5" fill="#22d3ee"/>' +
          '<circle cx="224" cy="36" r="3.5" fill="#f4ead8"/><circle cx="224" cy="124" r="3.5" fill="#ff7a1a"/>' +
          '<text x="40" y="142" fill="#f4ead8" font-size="12" font-family="JetBrains Mono">A</text>' +
          '<text x="219" y="142" fill="#ff7a1a" font-size="12" font-family="JetBrains Mono">H</text>' +
          '<text x="285" y="142" fill="#22d3ee" font-size="12" font-family="JetBrains Mono">B</text>' +
          '<text x="229" y="34" fill="#f4ead8" font-size="12" font-family="JetBrains Mono">C</text>' +
          '<text x="115" y="116" fill="#22d3ee" font-size="12" font-family="JetBrains Mono">proj</text>' +
        '</svg>'
      };
    },
    'quadratic-vertex-symmetry': function () {
      return {
        caption: { vi: 'Parabol đối xứng qua trục x = (x1 + x2) / 2 nối trung điểm hai điểm bằng độ cao', en: 'Parabola axis x = (x1 + x2) / 2 bisects any two points at equal height k' },
        svg: '<svg viewBox="0 0 360 155" width="360" height="155" aria-hidden="true">' +
          '<line x1="40" y1="130" x2="320" y2="130" stroke="rgba(244,234,216,0.35)" stroke-width="1.2"/>' +
          '<line x1="180" y1="16" x2="180" y2="144" stroke="#ff7a1a" stroke-width="1.6" stroke-dasharray="4 3"/>' +
          '<line x1="88" y1="54" x2="272" y2="54" stroke="#fde68a" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<path d="M 70,22 Q 180,210 290,22" fill="none" stroke="#22d3ee" stroke-width="2.8"/>' +
          '<circle cx="96" cy="54" r="4" fill="#fde68a"/><circle cx="264" cy="54" r="4" fill="#fde68a"/>' +
          '<circle cx="180" cy="116" r="4.5" fill="#ff7a1a"/>' +
          '<text x="72" y="48" fill="#fde68a" font-size="11.5" font-family="JetBrains Mono">(x1, k)</text>' +
          '<text x="245" y="48" fill="#fde68a" font-size="11.5" font-family="JetBrains Mono">(x2, k)</text>' +
          '<text x="188" y="114" fill="#ff7a1a" font-size="12" font-family="JetBrains Mono">I(h, y_min)</text>' +
        '</svg>'
      };
    },
    'geom-distance-locus': function () {
      return {
        caption: { vi: 'Phản chiếu B đối xứng qua trục để biến MA + MB thành đoạn thẳng AB*', en: 'Reflect A or B across the axis so shortest path MA + MB snaps to straight line AB*' },
        svg: '<svg viewBox="0 0 360 160" width="360" height="160" aria-hidden="true">' +
          '<line x1="30" y1="95" x2="330" y2="95" stroke="rgba(244,234,216,0.45)" stroke-width="1.6"/>' +
          '<line x1="76" y1="35" x2="206" y2="95" stroke="rgba(244,234,216,0.5)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<line x1="206" y1="95" x2="276" y2="52" stroke="rgba(244,234,216,0.5)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<line x1="76" y1="35" x2="276" y2="138" stroke="#22d3ee" stroke-width="2.5"/>' +
          '<line x1="276" y1="52" x2="276" y2="138" stroke="#ff7a1a" stroke-width="1.5" stroke-dasharray="3 3"/>' +
          '<circle cx="76" cy="35" r="4" fill="#f4ead8"/><circle cx="276" cy="52" r="4" fill="#f4ead8"/>' +
          '<circle cx="276" cy="138" r="4" fill="#22d3ee"/><circle cx="192" cy="95" r="4.5" fill="#4ade80"/>' +
          '<text x="58" y="29" fill="#f4ead8" font-size="12" font-family="JetBrains Mono">A</text>' +
          '<text x="284" y="55" fill="#f4ead8" font-size="12" font-family="JetBrains Mono">B</text>' +
          '<text x="284" y="142" fill="#22d3ee" font-size="12" font-family="JetBrains Mono">B*</text>' +
          '<text x="184" y="86" fill="#4ade80" font-size="12" font-family="JetBrains Mono">M_opt</text>' +
        '</svg>'
      };
    },
    'geom-midpoint-midline': function () {
      return {
        caption: { vi: 'Bốn trung điểm của tứ giác tạo hình bình hành Varignon có diện tích 1/2', en: 'Midpoints of any quadrilateral form the Varignon parallelogram of exact area 1/2' },
        svg: '<svg viewBox="0 0 360 155" width="360" height="155" aria-hidden="true">' +
          '<polygon points="48,118 110,26 296,42 264,132" fill="none" stroke="rgba(244,234,216,0.45)" stroke-width="1.6"/>' +
          '<line x1="48" y1="118" x2="296" y2="42" stroke="rgba(255,122,26,0.5)" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<line x1="110" y1="26" x2="264" y2="132" stroke="rgba(255,122,26,0.5)" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<polygon points="79,72 203,34 280,87 156,125" fill="rgba(34,211,238,0.14)" stroke="#22d3ee" stroke-width="2.4"/>' +
          '<text x="150" y="84" fill="#22d3ee" font-size="13" font-family="JetBrains Mono">S = 1/2 S_ABCD</text>' +
        '</svg>'
      };
    },
    'geom-centroid-ratio': function () {
      return {
        caption: { vi: 'Ba trung tuyến chia mọi tam giác thành 6 mảnh đồng diện tích S/6', en: 'Three medians partition every triangle into six equal sub-triangles (S/6)' },
        svg: '<svg viewBox="0 0 360 155" width="360" height="155" aria-hidden="true">' +
          '<polygon points="60,132 300,132 162,22" fill="rgba(34,211,238,0.06)" stroke="#22d3ee" stroke-width="2"/>' +
          '<line x1="162" y1="22" x2="180" y2="132" stroke="#ff7a1a" stroke-width="1.7"/>' +
          '<line x1="60" y1="132" x2="231" y2="77" stroke="#ff7a1a" stroke-width="1.7"/>' +
          '<line x1="300" y1="132" x2="111" y2="77" stroke="#ff7a1a" stroke-width="1.7"/>' +
          '<circle cx="174" cy="95" r="4" fill="#fde68a"/>' +
          '<text x="180" y="92" fill="#fde68a" font-size="13" font-family="JetBrains Mono">G (2:1)</text>' +
        '</svg>'
      };
    },
    'chem-weighted-concentration': function () {
      return {
        caption: { vi: 'Quy tắc đường chéo: tỉ lệ khối lượng tỉ lệ nghịch khoảng cách tới nồng độ đích', en: 'Alligation Cross: required stock weights balance inversely to concentration gaps' },
        svg: '<svg viewBox="0 0 360 150" width="360" height="150" aria-hidden="true">' +
          '<line x1="88" y1="36" x2="270" y2="114" stroke="#a78bfa" stroke-width="2"/>' +
          '<line x1="88" y1="114" x2="270" y2="36" stroke="#22d3ee" stroke-width="2"/>' +
          '<rect x="148" y="61" width="64" height="28" rx="6" fill="#070a1c" stroke="#ff7a1a" stroke-width="1.8"/>' +
          '<text x="180" y="80" text-anchor="middle" fill="#ff7a1a" font-size="13" font-family="JetBrains Mono">C đích</text>' +
          '<text x="58" y="40" fill="#a78bfa" font-size="13" font-family="JetBrains Mono">m1 : C1</text>' +
          '<text x="58" y="118" fill="#22d3ee" font-size="13" font-family="JetBrains Mono">m2 : C2</text>' +
          '<text x="278" y="40" fill="#22d3ee" font-size="13" font-family="JetBrains Mono">|C2 - C|</text>' +
          '<text x="278" y="118" fill="#a78bfa" font-size="13" font-family="JetBrains Mono">|C - C1|</text>' +
        '</svg>'
      };
    },
    'chem-electron-conservation': function () {
      return {
        caption: { vi: 'Sơ đồ bảo toàn e nối trực tiếp trạng thái ĐẦU đến CUỐI qua các oxit trung gian', en: 'Electron conservation leaps directly from INITIAL metal to FINAL products across oxides' },
        svg: '<svg viewBox="0 0 360 140" width="360" height="140" aria-hidden="true">' +
          '<rect x="16" y="46" width="84" height="44" rx="6" fill="rgba(167,139,250,0.14)" stroke="#a78bfa" stroke-width="1.8"/>' +
          '<rect x="136" y="46" width="88" height="44" rx="6" fill="rgba(244,234,216,0.06)" stroke="rgba(244,234,216,0.35)" stroke-dasharray="4 3" stroke-width="1.5"/>' +
          '<rect x="256" y="46" width="88" height="44" rx="6" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="1.8"/>' +
          '<path d="M 58,44 Q 180,4 300,44" fill="none" stroke="#ff7a1a" stroke-width="2.2"/>' +
          '<text x="58" y="73" text-anchor="middle" fill="#a78bfa" font-size="12" font-family="JetBrains Mono">Fe (0)</text>' +
          '<text x="180" y="73" text-anchor="middle" fill="#f4ead8" font-size="11" font-family="JetBrains Mono">[Oxit ?]</text>' +
          '<text x="300" y="73" text-anchor="middle" fill="#4ade80" font-size="12" font-family="JetBrains Mono">Fe3+ + NO</text>' +
          '<text x="180" y="20" text-anchor="middle" fill="#ff7a1a" font-size="11.5" font-family="JetBrains Mono">Σ e nhường = Σ e nhận</text>' +
        '</svg>'
      };
    },
    'bio-dna-replication-semi': function () {
      return {
        caption: { vi: 'Sau k lần tái bản bán bảo toàn: luôn còn đúng 2 phân tử lai giữ 2 mạch gốc', en: 'Semi-conservative replication retains 2 original strands inside 2 hybrid duplexes for all k >= 1' },
        svg: '<svg viewBox="0 0 360 155" width="360" height="155" aria-hidden="true">' +
          '<line x1="26" y1="68" x2="96" y2="68" stroke="#ff7a1a" stroke-width="3"/><line x1="26" y1="80" x2="96" y2="80" stroke="#ff7a1a" stroke-width="3"/>' +
          '<text x="60" y="54" text-anchor="middle" fill="#ff7a1a" font-size="11" font-family="JetBrains Mono">Gốc (F0)</text>' +
          '<line x1="100" y1="74" x2="140" y2="34" stroke="rgba(244,234,216,0.4)" stroke-width="1.5"/>' +
          '<line x1="100" y1="74" x2="140" y2="114" stroke="rgba(244,234,216,0.4)" stroke-width="1.5"/>' +
          '<line x1="145" y1="26" x2="215" y2="26" stroke="#ff7a1a" stroke-width="3"/><line x1="145" y1="36" x2="215" y2="36" stroke="#86efac" stroke-width="2.5" stroke-dasharray="5 2"/>' +
          '<line x1="145" y1="108" x2="215" y2="108" stroke="#ff7a1a" stroke-width="3"/><line x1="145" y1="118" x2="215" y2="118" stroke="#86efac" stroke-width="2.5" stroke-dasharray="5 2"/>' +
          '<line x1="222" y1="31" x2="262" y2="20" stroke="rgba(244,234,216,0.35)"/><line x1="222" y1="31" x2="262" y2="52" stroke="rgba(244,234,216,0.35)"/>' +
          '<line x1="266" y1="16" x2="340" y2="16" stroke="#ff7a1a" stroke-width="2.8"/><line x1="266" y1="23" x2="340" y2="23" stroke="#86efac" stroke-width="2.2"/>' +
          '<line x1="266" y1="48" x2="340" y2="48" stroke="#86efac" stroke-width="2.2"/><line x1="266" y1="55" x2="340" y2="55" stroke="#86efac" stroke-width="2.2"/>' +
          '<line x1="266" y1="98" x2="340" y2="98" stroke="#86efac" stroke-width="2.2"/><line x1="266" y1="105" x2="340" y2="105" stroke="#86efac" stroke-width="2.2"/>' +
          '<line x1="266" y1="130" x2="340" y2="130" stroke="#ff7a1a" stroke-width="2.8"/><line x1="266" y1="137" x2="340" y2="137" stroke="#86efac" stroke-width="2.2"/>' +
          '<text x="303" y="80" text-anchor="middle" fill="#86efac" font-size="11" font-family="JetBrains Mono">Mới 100%: 2^k - 2</text>' +
        '</svg>'
      };
    },
    'bio-mitosis-meiosis-counts': function () {
      return {
        caption: { vi: 'Đếm số NST luôn theo tâm động: tách tâm động mới làm số NST nhân đôi và crômatit về 0', en: 'Count centromeres for chromosome count: splitting the centromere jumps NST count and drops chromatids to 0' },
        svg: '<svg viewBox="0 0 360 135" width="360" height="135" aria-hidden="true">' +
          '<line x1="48" y1="30" x2="48" y2="102" stroke="#86efac" stroke-width="4" stroke-linecap="round"/><circle cx="48" cy="66" r="5" fill="#ff7a1a"/>' +
          '<text x="48" y="122" text-anchor="middle" fill="#f4ead8" font-size="11" font-family="JetBrains Mono">1 NST đơn (0 cr)</text>' +
          '<path d="M 85,66 L 122,66" stroke="rgba(244,234,216,0.5)" stroke-width="1.6"/><text x="103" y="58" text-anchor="middle" fill="#fde68a" font-size="10" font-family="JetBrains Mono">Pha S</text>' +
          '<line x1="164" y1="30" x2="184" y2="102" stroke="#86efac" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="184" y1="30" x2="164" y2="102" stroke="#22d3ee" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="174" cy="66" r="5.5" fill="#ff7a1a"/>' +
          '<text x="174" y="122" text-anchor="middle" fill="#f4ead8" font-size="11" font-family="JetBrains Mono">1 NST kép (2 cr)</text>' +
          '<path d="M 220,66 L 256,66" stroke="rgba(244,234,216,0.5)" stroke-width="1.6"/><text x="238" y="58" text-anchor="middle" fill="#ff7a1a" font-size="10" font-family="JetBrains Mono">Kì sau</text>' +
          '<line x1="286" y1="30" x2="286" y2="102" stroke="#86efac" stroke-width="4" stroke-linecap="round"/><circle cx="286" cy="66" r="4.5" fill="#ff7a1a"/>' +
          '<line x1="316" y1="30" x2="316" y2="102" stroke="#22d3ee" stroke-width="4" stroke-linecap="round"/><circle cx="316" cy="66" r="4.5" fill="#ff7a1a"/>' +
          '<text x="301" y="122" text-anchor="middle" fill="#86efac" font-size="11" font-family="JetBrains Mono">2 NST đơn (0 cr)</text>' +
        '</svg>'
      };
    }
  };

  function renderDiagramHTML(entryId) {
    var fn = BUILDERS[entryId];
    if (!fn) return '';
    var data = fn();
    if (!data || !data.svg) return '';
    return '<div class="v-diagram-box">' + data.svg +
      '<div class="v-diagram-cap">' + L(data.caption) + '</div></div>';
  }

  root.VaultDiagrams = { renderDiagramHTML: renderDiagramHTML };
})(typeof window !== 'undefined' ? window : globalThis);
