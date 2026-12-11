/* MathNote Quest – Ngân hàng "bí kíp" + bộ sinh câu hỏi vô hạn (Toán 10 & Vật lí 10 – HK I)
 * Mỗi câu sinh ra gồm: stem (LaTeX $...$), choices [{t, ok, why}], steps (lời giải từng bước),
 * tip (mẹo nhận dạng / bản chất), num (đáp số dạng số, dùng cho chế độ "Tự nhập đáp số").
 * Mỗi phương án SAI đều gắn "why" = lỗi tư duy điển hình sinh ra nó → học sinh hiểu vì sao sai.
 */
(function (root) {
  'use strict';
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nz = (a, b) => { let v; do { v = ri(a, b); } while (v === 0); return v; };
  // số kiểu Việt Nam: 2,5 ; bỏ số 0 thừa
  const f = (x, d = 2) => { const r = Math.round(x * Math.pow(10, d)) / Math.pow(10, d); return String(r).replace('-', '−').replace('.', '{,}'); };
  const sg = v => (v < 0 ? '- ' + Math.abs(v) : '+ ' + v);
  const par = v => (v < 0 ? '(' + v + ')' : String(v));

  // Tạo 4 phương án từ đáp án đúng + các lỗi sai điển hình (loại trùng, bù nếu thiếu)
  function mcq(correct, wrongs, fmt) {
    fmt = fmt || (v => '$' + f(v) + '$');
    const seen = new Set();
    const out = [];
    const ct = typeof correct === 'string' ? correct : fmt(correct);
    seen.add(ct); out.push({ t: ct, ok: true });
    wrongs.forEach(w => {
      if (out.length >= 4) return;
      const t = typeof w.v === 'string' ? w.v : fmt(w.v);
      if (seen.has(t) || (typeof w.v === 'number' && !isFinite(w.v))) return;
      seen.add(t); out.push({ t, ok: false, why: w.why });
    });
    let k = 1;
    while (out.length < 4 && typeof correct === 'number') {
      const v = correct + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.abs(correct) > 20 ? Math.round(Math.abs(correct) / 10) : 1);
      const t = fmt(v); k++;
      if (!seen.has(t)) { seen.add(t); out.push({ t, ok: false, why: 'Kết quả tính toán bị lệch – hãy làm lại cẩn thận từng bước như lời giải.' }); }
      if (k > 30) break;
    }
    return shuffle(out);
  }

  /* ========================== TOÁN 10 ========================== */
  const SET = {
    tapcon() {
      const n = ri(2, 5);
      const els = shuffle(['a', 'b', 'c', 'd', 'e', '1', '2', '3', 'x', 'y']).slice(0, n);
      const ans = Math.pow(2, n);
      return {
        stem: `Tập hợp $A=\\{${els.join(';\\,')}\\}$ có bao nhiêu tập con?`, num: ans,
        choices: mcq(ans, [
          { v: ans - 1, why: `$2^{${n}}-1$ là số tập con KHÁC RỖNG – em đã quên tập $\\varnothing$ (rỗng luôn là tập con).` },
          { v: n * n, why: 'Không phải $n^2$. Mỗi phần tử có đúng 2 lựa chọn (có mặt / vắng mặt) nên số tập con là $2^n$.' },
          { v: 2 * n, why: 'Nhầm $2\\cdot n$ với $2^n$: các lựa chọn của từng phần tử NHÂN với nhau chứ không cộng.' }
        ], v => '$' + v + '$'),
        steps: [`$A$ có $n=${n}$ phần tử.`, 'Lập một tập con = với MỖI phần tử quyết định "lấy" hoặc "không lấy" → 2 cách.', `Quy tắc nhân: $2\\cdot2\\cdots2=2^{${n}}=${ans}$ (đã gồm cả $\\varnothing$ và chính $A$).`],
        tip: 'Bản chất: tập con ↔ dãy quyết định có/không cho từng phần tử ⇒ $2^n$.'
      };
    },
    phepToan() {
      const a = ri(-6, -1), c = ri(a + 1, a + 4), b = ri(c + 1, c + 5), d = ri(b + 1, b + 5);
      const A = `[${a};${b})`, B = `(${c};${d}]`;
      const op = pick(['cap', 'cup', 'minus']);
      let q, cor, ws, steps;
      if (op === 'cap') {
        q = 'A\\cap B'; cor = `(${c};${b})`;
        ws = [{ v: `[${c};${b})`, why: `Tại $x=${c}$: $B$ dùng ngoặc tròn nên $${c}\\notin B$ ⇒ $${c}\\notin A\\cap B$.` },
          { v: `(${c};${b}]`, why: `$${b}\\notin A$ (ngoặc tròn ở $A$) nên $${b}$ không thuộc giao.` },
          { v: `[${a};${d}]`, why: 'Đây là hợp $A\\cup B$ (lấy TẤT CẢ), còn giao chỉ lấy phần CHUNG.' }];
        steps = ['Vẽ hai khoảng trên cùng một trục số.', 'Giao = phần bị tô bởi CẢ HAI tập.', `Phần chung từ ${c} đến ${b}; xét đầu mút: ${c}∉B, ${b}∉A ⇒ $A\\cap B=(${c};${b})$.`];
      } else if (op === 'cup') {
        q = 'A\\cup B'; cor = `[${a};${d}]`;
        ws = [{ v: `(${a};${d}]`, why: `$${a}\\in A$ (ngoặc vuông) nên $${a}\\in A\\cup B$.` },
          { v: `[${a};${d})`, why: `$${d}\\in B$ (ngoặc vuông) nên $${d}$ thuộc hợp.` },
          { v: `(${c};${b})`, why: 'Đó là giao $A\\cap B$, không phải hợp.' }];
        steps = ['Hợp = lấy mọi phần tử thuộc ÍT NHẤT một tập.', `Trải từ ${a} (thuộc A) đến ${d} (thuộc B), không bị đứt quãng vì hai tập chồng lên nhau.`, `$A\\cup B=[${a};${d}]$.`];
      } else {
        q = 'A\\setminus B'; cor = `[${a};${c}]`;
        ws = [{ v: `[${a};${c})`, why: `$${c}\\notin B$ nên $${c}$ KHÔNG bị bỏ đi ⇒ vẫn thuộc $A\\setminus B$ (ngoặc vuông).` },
          { v: `(${c};${b})`, why: 'Đó là phần chung (giao). $A\\setminus B$ là phần của $A$ NẰM NGOÀI $B$.' },
          { v: `[${a};${b})`, why: 'Phải bỏ đi phần của $A$ nằm trong $B$.' }];
        steps = ['$A\\setminus B$ = phần tử thuộc $A$ nhưng không thuộc $B$.', `Bỏ khỏi $A$ đoạn $(${c};${b})$ (phần thuộc $B$).`, `Còn lại $[${a};${c}]$ – chú ý ${c}∉B nên giữ ${c}.`];
      }
      return { stem: `Cho $A=${A}$ và $B=${B}$. Tìm $${q}$.`, choices: mcq('$' + cor + '$', ws.map(w => ({ v: '$' + w.v + '$', why: w.why }))), steps, tip: 'Luôn vẽ trục số, gạch phần bỏ đi; ngoặc tròn = không lấy đầu mút.' };
    },
    phuDinh() {
      const ex = pick([`x^2${sg(ri(1, 9))}`, `x^2${sg(-ri(1, 6))}x${sg(ri(1, 9))}`, `${ri(2, 5)}x${sg(nz(-7, 7))}`]);
      const rel = pick(['>', '\\ge', '<', '\\le']);
      const neg = { '>': '\\le', '\\ge': '<', '<': '\\ge', '\\le': '>' }[rel];
      const bad = { '>': '<', '\\ge': '\\le', '<': '>', '\\le': '\\ge' }[rel];
      const qf = pick(['\\forall', '\\exists']), nq = qf === '\\forall' ? '\\exists' : '\\forall';
      const P = `${qf} x\\in\\mathbb{R},\\ ${ex}${rel}0`;
      return {
        stem: `Mệnh đề phủ định của mệnh đề "$${P}$" là`,
        choices: mcq(`$${nq} x\\in\\mathbb{R},\\ ${ex}${neg}0$`, [
          { v: `$${nq} x\\in\\mathbb{R},\\ ${ex}${bad}0$`, why: `Phủ định của "$${rel}$" là "$${neg}$" chứ không phải "$${bad}$" (đừng quên trường hợp bằng nhau).` },
          { v: `$${qf} x\\in\\mathbb{R},\\ ${ex}${neg}0$`, why: `Phải đổi lượng từ: $${qf}$ → $${nq}$.` },
          { v: `$${nq} x\\in\\mathbb{R},\\ ${ex}${rel}0$`, why: 'Mới đổi lượng từ mà chưa phủ định tính chất phía sau.' }]),
        steps: [`Đổi lượng từ: $${qf}$ ↔ $${nq}$.`, `Phủ định tính chất: "$${rel}0$" thành "$${neg}0$".`, `Kết quả: $${nq} x\\in\\mathbb{R},\\ ${ex}${neg}0$.`],
        tip: 'Hai bước: ĐỔI LƯỢNG TỪ + PHỦ ĐỊNH TÍNH CHẤT. Phủ định của ">" là "≤".'
      };
    }
  };

  const BPT = {
    diem() {
      for (let t = 0; t < 300; t++) {
        const a = nz(-4, 4), b = nz(-4, 4), c = ri(-6, 8), rel = pick(['<', '>', '\\le', '\\ge']);
        const test = (x, y) => { const v = a * x + b * y; return rel === '<' ? v < c : rel === '>' ? v > c : rel === '\\le' ? v <= c : v >= c; };
        const pts = []; const used = new Set();
        while (pts.length < 4) { const p = [ri(-4, 4), ri(-4, 4)]; const k = p.join(','); if (!used.has(k)) { used.add(k); pts.push(p); } }
        const okPts = pts.filter(p => test(p[0], p[1]));
        if (okPts.length !== 1) continue;
        const P = okPts[0];
        const lhs = `${a}x${sg(b)}y`;
        return {
          stem: `Điểm nào sau đây thuộc miền nghiệm của bất phương trình $${lhs}${rel}${c}$?`,
          choices: shuffle(pts.map(p => {
            const v = a * p[0] + b * p[1];
            return { t: `$(${p[0]};${p[1]})$`, ok: p === P, why: `Thay vào: $${a}\\cdot${par(p[0])}${sg(b)}\\cdot${par(p[1])}=${v}$, mà $${v}${rel}${c}$ là SAI.` };
          })),
          steps: ['Thay tọa độ từng điểm vào vế trái.', `Với $(${P[0]};${P[1]})$: $${a}\\cdot${par(P[0])}${sg(b)}\\cdot${par(P[1])}=${a * P[0] + b * P[1]}$ thỏa mãn $${rel}${c}$.`],
          tip: 'Điểm thuộc miền nghiệm ⇔ tọa độ của nó làm bất phương trình ĐÚNG.'
        };
      }
      return BPT.maxF();
    },
    maxF() {
      for (let t = 0; t < 300; t++) {
        const p = ri(4, 10), q = ri(4, 10), u = ri(1, p - 1), v = ri(1, q - 1);
        if (u / p + v / q <= 1.15) continue;
        const m = ri(1, 6), n = ri(1, 6);
        const V = [['O', 0, 0], ['A', p, 0], ['B', u, v], ['C', 0, q]];
        const vals = V.map(x => m * x[1] + n * x[2]);
        if (new Set(vals).size < 4) continue;
        const mx = Math.max(...vals), at = V[vals.indexOf(mx)];
        return {
          stem: `Miền nghiệm của một hệ bất phương trình là tứ giác $OABC$ với $O(0;0)$, $A(${p};0)$, $B(${u};${v})$, $C(0;${q})$. Giá trị lớn nhất của $F=${m}x+${n}y$ trên miền đó là`,
          num: mx,
          choices: shuffle(V.map((x, i) => ({ t: '$' + vals[i] + '$', ok: vals[i] === mx, why: `Đây là giá trị của $F$ tại đỉnh $${x[0]}$ – chưa phải lớn nhất. Phải tính tại TẤT CẢ các đỉnh rồi so sánh.` }))),
          steps: ['Giá trị lớn nhất / nhỏ nhất của $F=ax+by$ trên miền đa giác đạt tại một ĐỈNH.', V.map((x, i) => `$F(${x[0]})=${vals[i]}$`).join(', '), `So sánh ⇒ $\\max F=${mx}$ tại $${at[0]}$.`],
          tip: 'Bài toán tối ưu: tìm đỉnh → thay vào F → chọn số lớn nhất.'
        };
      }
    }
  };

  // bảng giá trị lượng giác đặc biệt
  const TRIG = {
    0: ['0', '1', '0'], 30: ['\\tfrac12', '\\tfrac{\\sqrt3}{2}', '\\tfrac{\\sqrt3}{3}'], 45: ['\\tfrac{\\sqrt2}{2}', '\\tfrac{\\sqrt2}{2}', '1'],
    60: ['\\tfrac{\\sqrt3}{2}', '\\tfrac12', '\\sqrt3'], 90: ['1', '0', null], 120: ['\\tfrac{\\sqrt3}{2}', '-\\tfrac12', '-\\sqrt3'],
    135: ['\\tfrac{\\sqrt2}{2}', '-\\tfrac{\\sqrt2}{2}', '-1'], 150: ['\\tfrac12', '-\\tfrac{\\sqrt3}{2}', '-\\tfrac{\\sqrt3}{3}'], 180: ['0', '-1', '0']
  };
  const negS = s => (s.startsWith('-') ? s.slice(1) : (s === '0' ? '0' : '-' + s));
  const LG = {
    dacBiet() {
      const ang = pick([30, 45, 60, 120, 135, 150]), fi = ri(0, 2), fn = ['\\sin', '\\cos', '\\tan'][fi];
      const cor = TRIG[ang][fi];
      const sup = 180 - ang;
      return {
        stem: `Giá trị của $${fn}${ang}^\\circ$ bằng`,
        choices: mcq('$' + cor + '$', [
          { v: '$' + negS(cor) + '$', why: ang > 90 ? (fi === 0 ? 'Với góc tù, $\\sin$ vẫn DƯƠNG (điểm nằm phía trên trục hoành).' : 'Sai dấu: góc tù có $\\cos<0$ và $\\tan<0$.') : 'Góc nhọn có sin, cos, tan đều dương.' },
          { v: '$' + (TRIG[ang][fi === 0 ? 1 : 0]) + '$', why: 'Nhầm giữa $\\sin$ (tung độ) và $\\cos$ (hoành độ) trên nửa đường tròn đơn vị.' },
          { v: '$' + (TRIG[ang < 90 ? 90 - ang : ({ 120: 150, 150: 120, 135: 120 })[ang]][fi] || '0') + '$', why: 'Nhầm sang giá trị của góc khác – nhớ lại bảng góc đặc biệt (30°, 45°, 60° và các góc bù).' },
          { v: '$' + (TRIG[ang < 90 ? ang : 180 - ang][fi === 2 ? 0 : 2] || '1') + '$', why: 'Nhầm hàm: hãy xác định đúng $\\sin$, $\\cos$ hay $\\tan$.' }]
          .concat(shuffle(['\\tfrac12', '\\tfrac{\\sqrt3}{2}', '\\sqrt3', '-1', '\\tfrac{\\sqrt2}{2}', '-\\tfrac12']).map(v => ({ v: '$' + v + '$', why: 'Không khớp bảng giá trị lượng giác đặc biệt – vẽ nửa đường tròn đơn vị để kiểm tra.' })))),
        steps: ang > 90 ? [`$${ang}^\\circ=180^\\circ-${sup}^\\circ$ (hai góc bù nhau).`, `$\\sin(180^\\circ-\\alpha)=\\sin\\alpha$, còn $\\cos,\\tan$ đổi dấu.`, `⇒ $${fn}${ang}^\\circ=${cor}$.`] : [`Tra bảng góc đặc biệt: $${fn}${ang}^\\circ=${cor}$.`],
        tip: 'Nửa đường tròn đơn vị: $M(\\cos\\alpha;\\sin\\alpha)$ – sin là TUNG độ (luôn ≥ 0), cos là HOÀNH độ.'
      };
    },
    pytago() {
      const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
      const obtuse = Math.random() < 0.6;
      const give = pick(['sin', 'cos']);
      if (give === 'sin') {
        const cor = obtuse ? `-\\tfrac{${b}}{${c}}` : `\\tfrac{${b}}{${c}}`;
        return {
          stem: `Cho $\\sin\\alpha=\\dfrac{${a}}{${c}}$ với $${obtuse ? '90^\\circ<\\alpha<180^\\circ' : '0^\\circ<\\alpha<90^\\circ'}$. Tính $\\cos\\alpha$.`, num: (obtuse ? -1 : 1) * b / c,
          choices: mcq('$' + cor + '$', [
            { v: '$' + negS(cor) + '$', why: obtuse ? 'Góc tù ⇒ $\\cos\\alpha<0$. Phải chọn dấu theo vị trí góc!' : 'Góc nhọn ⇒ $\\cos\\alpha>0$.' },
            { v: `$\\tfrac{${a}}{${b}}$`, why: 'Đó là $\\tan$ (hoặc tỉ số khác), không phải $\\cos$.' },
            { v: `$${obtuse ? '-' : ''}\\tfrac{${c - a}}{${c}}$`, why: 'Sai: $\\cos\\alpha\\ne 1-\\sin\\alpha$. Hệ thức đúng là $\\sin^2\\alpha+\\cos^2\\alpha=1$.' }]),
          steps: ['$\\cos^2\\alpha=1-\\sin^2\\alpha=1-\\dfrac{' + a * a + '}{' + c * c + '}=\\dfrac{' + b * b + '}{' + c * c + '}$.', `⇒ $\\cos\\alpha=\\pm\\dfrac{${b}}{${c}}$.`, obtuse ? 'Góc tù ⇒ lấy dấu âm.' : 'Góc nhọn ⇒ lấy dấu dương.'],
          tip: 'Tính bình phương bằng $\\sin^2+\\cos^2=1$, rồi CHỌN DẤU theo góc nhọn/tù.'
        };
      }
      const cor = `\\tfrac{${b}}{${c}}`;
      return {
        stem: `Cho $\\cos\\alpha=${obtuse ? '-' : ''}\\dfrac{${a}}{${c}}$ với $0^\\circ\\le\\alpha\\le180^\\circ$. Tính $\\sin\\alpha$.`, num: b / c,
        choices: mcq('$' + cor + '$', [
          { v: `$-\\tfrac{${b}}{${c}}$`, why: 'Với $0^\\circ\\le\\alpha\\le180^\\circ$, $\\sin\\alpha\\ge0$ LUÔN LUÔN – không có trường hợp âm.' },
          { v: `$\\pm\\tfrac{${b}}{${c}}$`, why: 'Không lấy cả hai dấu: trên nửa đường tròn đơn vị sin luôn không âm.' },
          { v: `$\\tfrac{${c - a}}{${c}}$`, why: 'Sai hệ thức – phải dùng $\\sin^2\\alpha+\\cos^2\\alpha=1$.' }]),
        steps: [`$\\sin^2\\alpha=1-\\cos^2\\alpha=\\dfrac{${b * b}}{${c * c}}$.`, `Vì $\\sin\\alpha\\ge0$ ⇒ $\\sin\\alpha=\\dfrac{${b}}{${c}}$.`],
        tip: 'Trong HK I (góc 0°–180°): sin luôn ≥ 0, chỉ cos và tan mới có thể âm.'
      };
    },
    buNhau() {
      const al = ri(10, 80);
      const opts = [
        { t: `$\\sin(180^\\circ-\\alpha)=\\sin\\alpha$`, ok: true },
        { t: `$\\cos(180^\\circ-\\alpha)=\\cos\\alpha$`, ok: false, why: 'Hai góc bù nhau có cos ĐỐI nhau: $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$.' },
        { t: `$\\tan(180^\\circ-\\alpha)=\\tan\\alpha$`, ok: false, why: '$\\tan(180^\\circ-\\alpha)=-\\tan\\alpha$ (vì tan = sin/cos, mà cos đổi dấu).' },
        { t: `$\\sin(180^\\circ-\\alpha)=-\\sin\\alpha$`, ok: false, why: 'Hai điểm đối xứng qua trục tung có cùng TUNG độ ⇒ sin bằng nhau.' }];
      return {
        stem: `Với mọi góc $\\alpha$ ($0^\\circ<\\alpha<180^\\circ$, ví dụ $\\alpha=${al}^\\circ$), khẳng định nào sau đây đúng?`,
        choices: shuffle(opts),
        steps: ['Điểm $M$ ứng với $\\alpha$ và $M\'$ ứng với $180^\\circ-\\alpha$ đối xứng nhau qua trục $Oy$.', 'Đối xứng qua $Oy$: tung độ giữ nguyên, hoành độ đổi dấu.', '⇒ sin giữ nguyên; cos, tan, cot đổi dấu.'],
        tip: 'Bù nhau: "SIN BẰNG – CÒN LẠI ĐỐI".'
      };
    }
  };

  const TG = {
    cosin() {
      const b = ri(3, 12), c = ri(3, 12), A = pick([60, 120, 90]);
      const cA = A === 60 ? 0.5 : A === 120 ? -0.5 : 0;
      const a2 = b * b + c * c - 2 * b * c * cA, a = Math.sqrt(a2);
      return {
        stem: `Tam giác $ABC$ có $AB=${c}$, $AC=${b}$, $\\widehat{A}=${A}^\\circ$. Tính $BC$ (làm tròn đến hàng phần trăm).`, num: Math.round(a * 100) / 100,
        choices: mcq(a, [
          { v: Math.sqrt(b * b + c * c + 2 * b * c * cA), why: 'Sai dấu: định lí côsin là $a^2=b^2+c^2\\mathbf{-}2bc\\cos A$.' },
          { v: A === 90 ? b + c : Math.sqrt(b * b + c * c), why: A === 90 ? 'Không cộng độ dài trực tiếp – dùng Pi-ta-go.' : 'Quên số hạng $-2bc\\cos A$ (chỉ đúng khi $A=90^\\circ$).' },
          { v: a2, why: 'Đó là $BC^2$ – em quên lấy căn bậc hai.' }]),
        steps: ['Định lí côsin: $BC^2=AB^2+AC^2-2\\cdot AB\\cdot AC\\cdot\\cos A$.', `$BC^2=${c * c}+${b * b}-2\\cdot${c}\\cdot${b}\\cdot(${f(cA)})=${f(a2)}$.`, `$BC=\\sqrt{${f(a2)}}\\approx${f(a)}$.`],
        tip: 'Biết 2 cạnh + góc XEN GIỮA ⇒ định lí côsin tìm cạnh thứ ba.'
      };
    },
    dienTich() {
      const b = ri(3, 14), c = ri(3, 14), A = pick([30, 150, 45, 60, 120, 135]);
      const s = Math.sin(A * Math.PI / 180), S = 0.5 * b * c * s;
      return {
        stem: `Tam giác $ABC$ có $AB=${c}$ cm, $AC=${b}$ cm, $\\widehat{A}=${A}^\\circ$. Diện tích tam giác (cm², làm tròn đến hàng phần trăm) là`, num: Math.round(S * 100) / 100,
        choices: mcq(S, [
          { v: b * c * s, why: 'Quên hệ số $\\tfrac12$: $S=\\tfrac12bc\\sin A$.' },
          { v: Math.abs(0.5 * b * c * Math.cos(A * Math.PI / 180)), why: 'Nhầm $\\cos$ với $\\sin$. Diện tích dùng $\\sin$ của góc xen giữa (chiều cao $=AC\\sin A$).' },
          { v: 0.5 * b * c, why: 'Chỉ đúng khi góc vuông. Phải nhân thêm $\\sin A$.' }]),
        steps: ['$S=\\dfrac12\\cdot AB\\cdot AC\\cdot\\sin A$ (chiều cao từ $B$ là $AB\\sin A$).', `$S=\\dfrac12\\cdot${c}\\cdot${b}\\cdot\\sin${A}^\\circ\\approx${f(S)}$ cm².`],
        tip: 'Bản chất: $\\tfrac12\\times$ đáy $\\times$ chiều cao, mà chiều cao $=$ cạnh kề $\\times\\sin$ góc.'
      };
    },
    banKinh() {
      const a = ri(2, 16), A = pick([30, 45, 60, 90, 120, 135, 150]);
      const R = a / (2 * Math.sin(A * Math.PI / 180));
      return {
        stem: `Tam giác $ABC$ có $BC=${a}$ và $\\widehat{A}=${A}^\\circ$. Bán kính $R$ đường tròn ngoại tiếp (làm tròn đến hàng phần trăm) là`, num: Math.round(R * 100) / 100,
        choices: mcq(R, [
          { v: 2 * R, why: '$\\dfrac{a}{\\sin A}=2R$ – đây là ĐƯỜNG KÍNH, em quên chia 2.' },
          { v: a * Math.sin(A * Math.PI / 180) / 2, why: 'Đảo ngược công thức: phải chia cho $\\sin A$, không nhân.' },
          { v: a / (2 * Math.abs(Math.cos(A * Math.PI / 180)) || 1), why: 'Định lí sin dùng $\\sin$ của góc ĐỐI DIỆN cạnh $a$, không dùng cos.' }]),
        steps: ['Định lí sin: $\\dfrac{a}{\\sin A}=2R$.', `$R=\\dfrac{${a}}{2\\sin${A}^\\circ}\\approx${f(R)}$.`],
        tip: 'Cạnh và góc ĐỐI DIỆN ⇒ định lí sin.'
      };
    }
  };

  const VT = {
    toaDo() {
      let x1, y1, x2, y2;
      do { x1 = ri(-6, 6); y1 = ri(-6, 6); x2 = ri(-6, 6); y2 = ri(-6, 6); } while (x1 === x2 || y1 === y2 || !x1 || !y1 || !x2 || !y2);
      return {
        stem: `Trong mặt phẳng $Oxy$, cho $A(${x1};${y1})$, $B(${x2};${y2})$. Tọa độ $\\overrightarrow{AB}$ là`,
        choices: mcq(`$(${x2 - x1};${y2 - y1})$`, [
          { v: `$(${x1 - x2};${y1 - y2})$`, why: 'Lấy tọa độ điểm ĐẦU trừ điểm CUỐI là ngược. Công thức: CUỐI − ĐẦU.' },
          { v: `$(${x1 + x2};${y1 + y2})$`, why: 'Cộng tọa độ không cho vectơ; (cộng rồi chia 2 mới là trung điểm).' },
          { v: `$(${x2 - x1};${y1 - y2})$`, why: 'Hoành độ đúng nhưng tung độ bị trừ ngược.' }]),
        steps: ['$\\overrightarrow{AB}=(x_B-x_A;\\,y_B-y_A)$.', `$=(${x2}-${par(x1)};\\,${y2}-${par(y1)})=(${x2 - x1};${y2 - y1})$.`],
        tip: 'Vectơ = "đi từ A đến B": muốn biết đi bao xa thì lấy CUỐI − ĐẦU.'
      };
    },
    tichVH() {
      const a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5), d = nz(-5, 5), v = a * c + b * d;
      return {
        stem: `Cho $\\vec u=(${a};${b})$, $\\vec v=(${c};${d})$. Tích vô hướng $\\vec u\\cdot\\vec v$ bằng`, num: v,
        choices: mcq(v, [
          { v: a * d + b * c, why: 'Không nhân chéo! Nhân HOÀNH với HOÀNH, TUNG với TUNG rồi cộng.' },
          { v: a * c - b * d, why: 'Hai tích được CỘNG chứ không trừ: $x_1x_2+y_1y_2$.' },
          { v: (a + c) * (b + d), why: 'Không có công thức này – tích vô hướng là $x_1x_2+y_1y_2$.' }], x => '$' + x + '$'),
        steps: ['$\\vec u\\cdot\\vec v=x_1x_2+y_1y_2$.', `$=${par(a)}\\cdot${par(c)}+${par(b)}\\cdot${par(d)}=${v}$.`, v === 0 ? 'Tích bằng 0 ⇒ hai vectơ vuông góc.' : (v > 0 ? 'Tích dương ⇒ góc giữa hai vectơ nhọn.' : 'Tích âm ⇒ góc giữa hai vectơ tù.')],
        tip: 'Dấu của tích vô hướng cho biết góc: >0 nhọn, =0 vuông, <0 tù.'
      };
    },
    doDai() {
      const [p, q, r] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15]]);
      const x = p * pick([1, -1]), y = q * pick([1, -1]);
      return {
        stem: `Độ dài của vectơ $\\vec a=(${x};${y})$ là`, num: r,
        choices: mcq(r, [
          { v: Math.abs(x) + Math.abs(y), why: 'Độ dài không phải tổng tọa độ – dùng Pi-ta-go: $\\sqrt{x^2+y^2}$.' },
          { v: x * x + y * y, why: 'Đó là bình phương độ dài, em quên lấy căn.' },
          { v: Math.abs(x + y), why: 'Sai công thức – phải là $\\sqrt{x^2+y^2}$.' }], v => '$' + v + '$'),
        steps: ['$|\\vec a|=\\sqrt{x^2+y^2}$ (Pi-ta-go với hai thành phần vuông góc).', `$=\\sqrt{${x * x}+${y * y}}=\\sqrt{${r * r}}=${r}$.`],
        tip: 'Vectơ $(x;y)$ = đi ngang $x$, đi dọc $y$ ⇒ độ dài là cạnh huyền.'
      };
    },
    trongTam() {
      let P; do { P = [0, 0, 0].map(() => [ri(-6, 8), ri(-6, 8)]); } while ((P[0][0] + P[1][0] + P[2][0]) % 3 || (P[0][1] + P[1][1] + P[2][1]) % 3 || (P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) === (P[2][0] - P[0][0]) * (P[1][1] - P[0][1]) || (P[0][0] + P[1][0] + P[2][0]) === 0 || (P[0][1] + P[1][1] + P[2][1]) === 0);
      const sx = P[0][0] + P[1][0] + P[2][0], sy = P[0][1] + P[1][1] + P[2][1];
      return {
        stem: `Tam giác $ABC$ có $A(${P[0].join(';')})$, $B(${P[1].join(';')})$, $C(${P[2].join(';')})$. Trọng tâm $G$ có tọa độ`,
        choices: mcq(`$(${sx / 3};${sy / 3})$`, [
          { v: `$(${f(sx / 2)};${f(sy / 2)})$`.replace(/\{,\}/g, ','), why: 'Trọng tâm là TRUNG BÌNH CỘNG của 3 đỉnh ⇒ chia 3, không chia 2.' },
          { v: `$(${sx};${sy})$`, why: 'Quên chia 3.' },
          { v: `$(${f((P[0][0] + P[1][0]) / 2)};${f((P[0][1] + P[1][1]) / 2)})$`.replace(/\{,\}/g, ','), why: 'Đó là trung điểm cạnh $AB$, không phải trọng tâm.' },
          { v: `$(${sx / 3 + 1};${sy / 3 - 1})$`, why: 'Cộng nhầm tọa độ – hãy cộng lại cẩn thận rồi chia 3.' }]),
        steps: ['$x_G=\\dfrac{x_A+x_B+x_C}{3}$, $y_G=\\dfrac{y_A+y_B+y_C}{3}$.', `$G\\left(\\dfrac{${sx}}{3};\\dfrac{${sy}}{3}\\right)=(${sx / 3};${sy / 3})$.`],
        tip: 'Trọng tâm = "điểm cân bằng" = trung bình cộng tọa độ các đỉnh.'
      };
    },
    vuongGoc() {
      let a, b, c, m; do { a = nz(-5, 5); b = nz(-5, 5); c = nz(-6, 6); } while ((b * c) % a !== 0);
      m = -b * c / a;
      return {
        stem: `Cho $\\vec u=(${a};${b})$, $\\vec v=(m;${c})$. Giá trị $m$ để $\\vec u\\perp\\vec v$ là`, num: m,
        choices: mcq(m, [
          { v: -m, why: 'Sai dấu khi chuyển vế: $' + a + 'm' + sg(b * c) + '=0$.' },
          { v: (a * c) / b, why: 'Điều kiện vuông góc là tích vô hướng $=0$, không phải tỉ lệ tọa độ (đó là cùng phương).' },
          { v: m + 1, why: 'Tính nhầm – hãy giải lại phương trình $x_1x_2+y_1y_2=0$.' }], x => '$' + f(x) + '$'),
        steps: ['$\\vec u\\perp\\vec v\\Leftrightarrow\\vec u\\cdot\\vec v=0$.', `$${a}m+${par(b)}\\cdot${par(c)}=0\\Leftrightarrow m=${f(m)}$.`],
        tip: 'Vuông góc ⇔ tích vô hướng bằng 0. Cùng phương ⇔ tọa độ tỉ lệ.'
      };
    }
  };

  const median = s => { const a = s.slice().sort((x, y) => x - y), n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
  const TK = {
    trungBinh() {
      const n = ri(5, 7), xs = Array.from({ length: n }, () => ri(2, 20)), sum = xs.reduce((s, x) => s + x, 0), m = sum / n;
      return {
        stem: `Số trung bình của mẫu số liệu $${xs.join(';\\ ')}$ là (làm tròn đến hàng phần trăm)`, num: Math.round(m * 100) / 100,
        choices: mcq(m, [
          { v: median(xs), why: 'Đó là TRUNG VỊ (số đứng giữa), không phải trung bình cộng.' },
          { v: sum / (n - 1), why: `Mẫu có ${n} giá trị, phải chia cho ${n}.` },
          { v: (Math.max(...xs) + Math.min(...xs)) / 2, why: 'Trung bình cộng dùng TẤT CẢ các giá trị, không chỉ lớn nhất và nhỏ nhất.' }]),
        steps: [`Tổng: $${xs.join('+')}=${sum}$.`, `$\\bar x=\\dfrac{${sum}}{${n}}\\approx${f(m)}$.`],
        tip: 'Trung bình bị ảnh hưởng bởi giá trị ngoại lệ; trung vị thì không.'
      };
    },
    trungVi() {
      let xs; do { xs = Array.from({ length: 6 }, () => ri(1, 30)); } while (median(xs) === (xs[2] + xs[3]) / 2);
      const me = median(xs), srt = xs.slice().sort((a, b) => a - b);
      return {
        stem: `Trung vị của mẫu số liệu $${xs.join(';\\ ')}$ là`, num: me,
        choices: mcq(me, [
          { v: (xs[2] + xs[3]) / 2, why: 'Em lấy 2 số ở giữa khi CHƯA SẮP XẾP. Phải sắp xếp tăng dần trước!' },
          { v: srt[2], why: 'Mẫu có số giá trị CHẴN ⇒ trung vị là trung bình cộng của 2 số chính giữa.' },
          { v: xs.reduce((s, x) => s + x, 0) / 6, why: 'Đó là số trung bình, không phải trung vị.' }]),
        steps: [`Sắp xếp: $${srt.join(';\\ ')}$.`, `$n=6$ chẵn ⇒ $M_e=\\dfrac{${srt[2]}+${srt[3]}}{2}=${f(me)}$.`],
        tip: 'Trung vị: SẮP XẾP trước, rồi lấy số giữa (n lẻ) hoặc TB hai số giữa (n chẵn).'
      };
    },
    tuPhanVi() {
      const xs = Array.from({ length: 8 }, () => ri(1, 40)).sort((a, b) => a - b);
      const Q1 = (xs[1] + xs[2]) / 2, Q3 = (xs[5] + xs[6]) / 2, d = Q3 - Q1;
      return {
        stem: `Mẫu số liệu đã sắp xếp: $${xs.join(';\\ ')}$. Khoảng tứ phân vị $\\Delta_Q$ bằng`, num: d,
        choices: mcq(d, [
          { v: xs[7] - xs[0], why: 'Đó là KHOẢNG BIẾN THIÊN (max − min), không phải khoảng tứ phân vị.' },
          { v: xs[5] - xs[2], why: 'Lấy nhầm vị trí – $Q_1$ là trung vị của nửa dưới (4 số đầu), $Q_3$ của nửa trên.' },
          { v: Q3, why: 'Đó mới là $Q_3$. Phải lấy $Q_3-Q_1$.' }]),
        steps: [`Nửa dưới $${xs.slice(0, 4).join(';')}$ ⇒ $Q_1=\\dfrac{${xs[1]}+${xs[2]}}{2}=${f(Q1)}$.`, `Nửa trên $${xs.slice(4).join(';')}$ ⇒ $Q_3=\\dfrac{${xs[5]}+${xs[6]}}{2}=${f(Q3)}$.`, `$\\Delta_Q=Q_3-Q_1=${f(d)}$.`],
        tip: '$\\Delta_Q$ đo độ phân tán của 50% số liệu ở giữa – không bị ảnh hưởng bởi giá trị ngoại lệ.'
      };
    },
    lamTron() {
      const x = ri(10000, 99999) / 1000 + ri(0, 9) / 10000;
      const d = pick([1, 2]), cor = Math.round(x * Math.pow(10, d)) / Math.pow(10, d), tr = Math.floor(x * Math.pow(10, d)) / Math.pow(10, d);
      const place = d === 1 ? 'hàng phần mười' : 'hàng phần trăm';
      return {
        stem: `Làm tròn số $${f(x, 4)}$ đến ${place} được`, num: cor,
        choices: mcq(cor, [
          { v: tr === cor ? cor + Math.pow(10, -d) : tr, why: tr === cor ? 'Chữ số bỏ đi < 5 ⇒ giữ nguyên, không cộng thêm.' : 'Đó là CẮT BỎ chứ chưa làm tròn: chữ số ngay sau ≥ 5 phải cộng thêm 1.' },
          { v: Math.round(x * Math.pow(10, 3 - d)) / Math.pow(10, 3 - d), why: 'Làm tròn sai hàng.' },
          { v: Math.round(x), why: 'Đó là làm tròn đến hàng đơn vị.' }], v => '$' + f(v, 3) + '$'),
        steps: [`Xét chữ số ngay sau ${place}.`, '≥ 5 thì cộng 1 vào chữ số giữ lại; < 5 thì giữ nguyên.', `⇒ $${f(cor, 3)}$.`],
        tip: 'Quy tắc làm tròn: nhìn chữ số NGAY SAU hàng cần làm tròn.'
      };
    }
  };

  /* ========================== VẬT LÍ 10 ========================== */
  const DH = {
    vanToc() {
      const v0k = pick([18, 36, 54, 72]), v0 = v0k / 3.6, a = pick([0.5, 1, 1.5, 2, 2.5]), t = ri(2, 10), v = v0 + a * t;
      return {
        stem: `Một ô tô đang chạy với tốc độ $${v0k}$ km/h thì tăng tốc đều với gia tốc $${f(a)}$ m/s². Tốc độ của ô tô sau $${t}$ s là (m/s)`, num: v,
        choices: mcq(v, [
          { v: v0k + a * t, why: `Quên đổi đơn vị: $${v0k}$ km/h $=\\dfrac{${v0k}}{3{,}6}=${f(v0)}$ m/s.` },
          { v: v0 + a, why: 'Quên nhân với thời gian: $v=v_0+at$.' },
          { v: v0 + 0.5 * a * t * t, why: 'Nhầm với công thức quãng đường.' }]),
        steps: [`Đổi $v_0=${v0k}$ km/h $=${f(v0)}$ m/s.`, `$v=v_0+at=${f(v0)}+${f(a)}\\cdot${t}=${f(v)}$ m/s.`],
        tip: 'Gia tốc = mỗi giây vận tốc tăng thêm bao nhiêu ⇒ sau t giây tăng thêm $at$.'
      };
    },
    quangDuong() {
      const v0 = ri(0, 15), a = pick([0.5, 1, 2, 3]), t = ri(2, 10), s = v0 * t + 0.5 * a * t * t;
      return {
        stem: `Vật chuyển động nhanh dần đều với $v_0=${v0}$ m/s, $a=${f(a)}$ m/s². Quãng đường đi được trong $${t}$ s đầu là (m)`, num: s,
        choices: mcq(s, [
          { v: v0 * t + a * t * t, why: 'Quên hệ số $\\tfrac12$: $s=v_0t+\\tfrac12at^2$ (diện tích hình thang dưới đồ thị $v-t$).' },
          { v: 0.5 * a * t * t, why: 'Quên phần $v_0t$ do vận tốc ban đầu.' },
          { v: (v0 + a * t) * t, why: 'Lấy vận tốc CUỐI nhân thời gian là sai – vận tốc thay đổi liên tục.' }]),
        steps: ['$s=v_0t+\\dfrac12at^2$.', `$s=${v0}\\cdot${t}+\\dfrac12\\cdot${f(a)}\\cdot${t}^2=${f(s)}$ m.`],
        tip: 'Quãng đường = diện tích dưới đồ thị $v-t$.'
      };
    },
    phanh() {
      const vk = pick([36, 54, 72, 90]), v0 = vk / 3.6, a = pick([2, 2.5, 4, 5]), s = v0 * v0 / (2 * a);
      return {
        stem: `Ô tô chạy $${vk}$ km/h thì hãm phanh, chuyển động chậm dần đều với độ lớn gia tốc $${f(a)}$ m/s². Quãng đường từ lúc hãm đến khi dừng là (m)`, num: s,
        choices: mcq(s, [
          { v: v0 * v0 / a, why: 'Quên số 2: $v^2-v_0^2=2as$.' },
          { v: vk * vk / (2 * a), why: 'Quên đổi km/h sang m/s.' },
          { v: v0 / (2 * a), why: 'Phải bình phương vận tốc.' }]),
        steps: [`$v_0=${f(v0)}$ m/s, dừng lại $v=0$.`, '$0-v_0^2=2(-a)s\\Rightarrow s=\\dfrac{v_0^2}{2a}$.', `$s=\\dfrac{${f(v0)}^2}{2\\cdot${f(a)}}=${f(s)}$ m.`],
        tip: 'Không biết thời gian ⇒ dùng công thức độc lập thời gian $v^2-v_0^2=2as$. Vận tốc gấp đôi ⇒ đường phanh gấp 4!'
      };
    },
    roiTuDo() {
      const t = ri(1, 6), g = 10, h = 0.5 * g * t * t;
      return {
        stem: `Thả một hòn đá rơi tự do, sau $${t}$ s thì chạm đất. Lấy $g=10$ m/s². Độ cao thả vật là (m)`, num: h,
        choices: mcq(h, [
          { v: g * t * t, why: 'Quên $\\tfrac12$: $h=\\tfrac12gt^2$.' },
          { v: g * t, why: 'Đó là vận tốc lúc chạm đất ($v=gt$), không phải độ cao.' },
          { v: 0.5 * g * t, why: 'Phải bình phương thời gian.' }]),
        steps: ['Rơi tự do = nhanh dần đều, $v_0=0$, $a=g$.', `$h=\\dfrac12gt^2=\\dfrac12\\cdot10\\cdot${t}^2=${h}$ m.`],
        tip: 'Mọi vật rơi tự do (bỏ qua không khí) có cùng gia tốc $g$, không phụ thuộc khối lượng.'
      };
    },
    nemNgang() {
      const h = pick([5, 20, 45, 80, 125]), v0 = ri(2, 20), t = Math.sqrt(2 * h / 10), L = v0 * t;
      return {
        stem: `Ném ngang một vật từ độ cao $${h}$ m với $v_0=${v0}$ m/s, $g=10$ m/s². Tầm xa của vật là (m)`, num: L,
        choices: mcq(L, [
          { v: v0 * (2 * h / 10), why: 'Thời gian rơi là $t=\\sqrt{2h/g}$ – em quên căn.' },
          { v: v0 * h / 10, why: 'Sai công thức thời gian rơi.' },
          { v: Math.sqrt(2 * h / 10), why: 'Đó là thời gian rơi; tầm xa $L=v_0t$.' }]),
        steps: ['Phương thẳng đứng: rơi tự do ⇒ $t=\\sqrt{\\dfrac{2h}{g}}=' + f(t) + '$ s.', 'Phương ngang: thẳng đều ⇒ $L=v_0t=' + v0 + '\\cdot' + f(t) + '=' + f(L) + '$ m.'],
        tip: 'Ném ngang = tách thành 2 chuyển động độc lập: ngang đều + dọc rơi tự do. Thời gian rơi chỉ phụ thuộc độ cao!'
      };
    }
  };

  const NT = {
    newton2() {
      const F = ri(2, 30), mg = pick([200, 400, 500, 800, 1000, 2500]), m = mg / 1000, a = F / m;
      return {
        stem: `Một lực $F=${F}$ N tác dụng lên vật có khối lượng $${mg}$ g (bỏ qua ma sát). Gia tốc của vật là (m/s²)`, num: a,
        choices: mcq(a, [
          { v: F / mg, why: `Quên đổi đơn vị: $${mg}$ g $=${f(m, 3)}$ kg.` },
          { v: F * m, why: 'Định luật II: $a=\\dfrac{F}{m}$, không phải $F\\cdot m$.' },
          { v: m / F, why: 'Đảo ngược công thức.' }]),
        steps: [`Đổi $m=${f(m, 3)}$ kg.`, `$a=\\dfrac{F}{m}=\\dfrac{${F}}{${f(m, 3)}}=${f(a)}$ m/s².`],
        tip: 'Lực càng lớn ⇒ gia tốc càng lớn; khối lượng (mức quán tính) càng lớn ⇒ gia tốc càng nhỏ.'
      };
    },
    maSat() {
      const m = ri(2, 10), mu = pick([0.1, 0.2, 0.25, 0.3]), Fms = mu * m * 10, F = Math.ceil(Fms) + ri(2, 20), a = (F - Fms) / m;
      return {
        stem: `Kéo vật $m=${m}$ kg trên sàn nằm ngang bằng lực $F=${F}$ N theo phương ngang. Hệ số ma sát trượt $\\mu=${f(mu)}$, $g=10$ m/s². Gia tốc của vật là (m/s²)`, num: a,
        choices: mcq(a, [
          { v: F / m, why: 'Quên lực ma sát trượt $F_{ms}=\\mu mg$ cản chuyển động.' },
          { v: (F + Fms) / m, why: 'Ma sát luôn NGƯỢC chiều chuyển động ⇒ phải TRỪ.' },
          { v: (F - mu * m) / m, why: 'Ma sát $=\\mu N=\\mu mg$, em quên nhân $g$.' }]),
        steps: ['Phân tích lực: $\\vec F,\\ \\vec F_{ms},\\ \\vec P,\\ \\vec N$; theo phương thẳng đứng $N=P=mg$.', `$F_{ms}=\\mu mg=${f(mu)}\\cdot${m}\\cdot10=${f(Fms)}$ N.`, `$a=\\dfrac{F-F_{ms}}{m}=\\dfrac{${F}-${f(Fms)}}{${m}}=${f(a)}$ m/s².`],
        tip: 'Quy trình: vẽ lực → chọn chiều dương → chiếu $\\sum\\vec F=m\\vec a$.'
      };
    },
    tongHop() {
      const [p, q, r] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [12, 16, 20]]);
      const ang = pick([90, 90, 60, 120]);
      const F = ang === 90 ? r : Math.sqrt(p * p + q * q + 2 * p * q * Math.cos(ang * Math.PI / 180));
      return {
        stem: `Hai lực $F_1=${p}$ N và $F_2=${q}$ N cùng tác dụng vào một vật, hợp với nhau góc $${ang}^\\circ$. Độ lớn hợp lực là (N, làm tròn đến hàng phần trăm)`, num: Math.round(F * 100) / 100,
        choices: mcq(F, [
          { v: p + q, why: 'Chỉ khi hai lực CÙNG CHIỀU mới cộng trực tiếp. Lực là vectơ!' },
          { v: Math.abs(q - p), why: 'Đó là trường hợp hai lực ngược chiều.' },
          { v: ang === 90 ? Math.sqrt(p * p + q * q) + 1 : Math.sqrt(p * p + q * q - 2 * p * q * Math.cos(ang * Math.PI / 180)), why: 'Sai dấu: $F^2=F_1^2+F_2^2+2F_1F_2\\cos\\alpha$ (quy tắc hình bình hành, khác định lí côsin trong tam giác).' }]),
        steps: ['Quy tắc hình bình hành: $F^2=F_1^2+F_2^2+2F_1F_2\\cos\\alpha$.', `$F=\\sqrt{${p * p}+${q * q}+2\\cdot${p}\\cdot${q}\\cdot\\cos${ang}^\\circ}\\approx${f(F)}$ N.`],
        tip: '$|F_1-F_2|\\le F\\le F_1+F_2$ – dùng để loại nhanh đáp án vô lí.'
      };
    }
  };

  /* ===== Câu hỏi khái niệm (hiểu bản chất) – mỗi phương án sai có lời giải thích ===== */
  const C = (stem, ok, wrongs, steps, tip) => () => ({ stem, choices: shuffle([{ t: ok, ok: true }].concat(wrongs.map(w => ({ t: w[0], ok: false, why: w[1] })))), steps, tip });
  const CONCEPT = {
    newton3: C('Một quả bóng đập vào tường. Lực bóng tác dụng lên tường và lực tường tác dụng lên bóng',
      'có độ lớn bằng nhau, cùng giá, ngược chiều, đặt vào hai vật khác nhau',
      [['là hai lực cân bằng', 'Hai lực cân bằng phải đặt vào CÙNG một vật. Lực – phản lực đặt vào hai vật khác nhau nên không triệt tiêu nhau.'],
        ['lực tường lớn hơn vì tường nặng hơn', 'Định luật III: độ lớn LUÔN bằng nhau, không phụ thuộc khối lượng.'],
        ['lực bóng lớn hơn vì bóng chuyển động', 'Chuyển động không làm thay đổi độ lớn cặp lực – phản lực.']],
      ['Định luật III Newton: $\\vec F_{AB}=-\\vec F_{BA}$.', 'Cặp lực này cùng loại, xuất hiện và mất đi đồng thời, đặt vào HAI vật.'],
      'Tác dụng của hai lực khác nhau là do khối lượng (quán tính) hai vật khác nhau, chứ lực vẫn bằng nhau.'),
    quanTinh: C('Khi xe buýt đang chạy thẳng đều bỗng phanh gấp, hành khách bị ngã về phía trước vì',
      'quán tính: người có xu hướng giữ nguyên vận tốc cũ',
      [['có một lực đẩy người về phía trước', 'Không có lực nào đẩy về phía trước – chỉ là chân bị giữ lại theo xe còn thân tiếp tục chuyển động.'],
        ['trọng lực của người tăng lên', 'Trọng lực $P=mg$ không đổi khi phanh.'],
        ['xe tác dụng lực kéo người về phía trước', 'Xe chỉ tác dụng lực lên chân người theo hướng NGƯỢC lại (làm chân chậm lại).']],
      ['Định luật I: vật giữ nguyên vận tốc nếu không có lực tác dụng (hoặc hợp lực bằng 0).', 'Chân dừng theo xe, phần thân trên tiếp tục chuyển động ⇒ ngã về trước.'],
      'Quán tính là tính chất của mọi vật, khối lượng là số đo mức quán tính.'),
    roiNang: C('Bỏ qua sức cản không khí, thả đồng thời một viên bi sắt và một viên bi nhựa cùng kích thước từ cùng độ cao. Khi đó',
      'hai viên bi chạm đất cùng lúc',
      [['bi sắt chạm đất trước vì nặng hơn', 'Gia tốc rơi tự do $g$ như nhau với mọi vật – không phụ thuộc khối lượng (đây là quan niệm sai của Aristotle).'],
        ['bi nhựa chạm đất trước vì nhẹ hơn', 'Khối lượng không ảnh hưởng tới gia tốc rơi tự do.'],
        ['không xác định được', 'Xác định được: cùng $h$, cùng $g$ ⇒ cùng $t=\\sqrt{2h/g}$.']],
      ['Rơi tự do: $a=g$ cho mọi vật.', '$t=\\sqrt{2h/g}$ chỉ phụ thuộc $h$ và $g$.'],
      'Thí nghiệm ống Newton: hút hết không khí, lông chim và hòn bi rơi nhanh như nhau.'),
    dichChuyen: C('Một người đi bộ 3 km về hướng Đông rồi quay lại đi 1 km về hướng Tây. Nhận xét nào đúng?',
      'Quãng đường 4 km, độ dịch chuyển 2 km về hướng Đông',
      [['Quãng đường 2 km, độ dịch chuyển 4 km', 'Quãng đường là tổng đường đi (luôn ≥ độ lớn độ dịch chuyển).'],
        ['Quãng đường và độ dịch chuyển đều bằng 4 km', 'Độ dịch chuyển chỉ phụ thuộc điểm đầu và điểm cuối.'],
        ['Độ dịch chuyển bằng 4 km về hướng Tây', 'Điểm cuối nằm phía Đông điểm xuất phát 2 km.']],
      ['Quãng đường $s=3+1=4$ km.', 'Độ dịch chuyển: vectơ nối vị trí đầu → cuối: $3-1=2$ km, hướng Đông.'],
      'Quãng đường là vô hướng (cộng hết), độ dịch chuyển là VECTƠ (có hướng, có thể bù trừ).'),
    menhDeKeoTheo: C('Mệnh đề "$P\\Rightarrow Q$" chỉ SAI khi',
      '$P$ đúng và $Q$ sai',
      [['$P$ sai và $Q$ đúng', 'Khi giả thiết $P$ sai thì $P\\Rightarrow Q$ luôn đúng.'],
        ['$P$ sai và $Q$ sai', 'Giả thiết sai ⇒ mệnh đề kéo theo đúng.'],
        ['$P$ đúng và $Q$ đúng', 'Đúng ⇒ đúng là mệnh đề đúng.']],
      ['"Nếu P thì Q" là một lời hứa; chỉ "thất hứa" khi P xảy ra mà Q không xảy ra.'],
      'Ví dụ: "Nếu trời mưa thì em mang ô" chỉ sai khi trời mưa mà em không mang ô.'),
    vectoBang: C('Hai vectơ được gọi là bằng nhau khi',
      'chúng cùng hướng và có cùng độ dài',
      [['chúng có cùng độ dài', 'Thiếu điều kiện về hướng: hai vectơ cùng độ dài nhưng ngược hướng thì là hai vectơ ĐỐI nhau.'],
        ['chúng cùng phương và cùng độ dài', 'Cùng phương có thể ngược hướng. Phải CÙNG HƯỚNG.'],
        ['chúng có chung điểm đầu', 'Vectơ bằng nhau không cần chung điểm đầu – có thể "tịnh tiến" đi bất kì đâu.']],
      ['$\\vec a=\\vec b\\Leftrightarrow$ cùng hướng và $|\\vec a|=|\\vec b|$.'],
      'Hình bình hành $ABCD$: $\\overrightarrow{AB}=\\overrightarrow{DC}$ (chú ý thứ tự đỉnh!).')
  };

  /* ========================== VÙNG ĐẤT (ZONE) ========================== */
  const ZONES = [
    { id: 'tap-hop', subj: 'math', name: 'Rừng Mệnh Đề & Tập Hợp', emoji: '🌲', color: '#16a34a', monster: 'Slime Tập Hợp', boss: 'Rồng Lượng Từ ∀∃',
      gens: [SET.tapcon, SET.phepToan, SET.phuDinh, CONCEPT.menhDeKeoTheo],
      bossRe: /Mệnh đề|Tập hợp|tập hợp|Điều kiện|tập con/i,
      lesson: ['<b>Mệnh đề</b> là câu khẳng định có tính đúng/sai xác định. Phủ định: đổi $\\forall\\leftrightarrow\\exists$ VÀ phủ định tính chất ($>$ thành $\\le$).',
        '<b>$P\\Rightarrow Q$</b> chỉ sai khi $P$ đúng mà $Q$ sai. $P\\Leftrightarrow Q$ đúng khi cả hai chiều đều đúng.',
        '<b>Tập hợp</b>: số tập con của tập có $n$ phần tử là $2^n$ (gồm cả $\\varnothing$).',
        '<b>Giao/Hợp/Hiệu</b>: luôn biểu diễn trên trục số. Ngoặc vuông = lấy đầu mút, ngoặc tròn = không lấy.',
        '<b>Bẫy hay gặp</b>: phủ định "$>$" thành "$<$" (sai), quên đầu mút khi tìm $A\\setminus B$.'] },
    { id: 'bpt', subj: 'math', name: 'Đầm Lầy Bất Phương Trình', emoji: '🐊', color: '#0d9488', monster: 'Cá Sấu Miền Nghiệm', boss: 'Thủy Quái Tối Ưu',
      gens: [BPT.diem, BPT.maxF], bossRe: /bất phương trình|miền nghiệm/i,
      lesson: ['<b>Miền nghiệm</b> của $ax+by<c$ là một nửa mặt phẳng bờ là đường thẳng $ax+by=c$.',
        'Cách xác định: vẽ đường bờ, thay một điểm thử (thường là $O(0;0)$) – thỏa mãn thì miền chứa điểm đó.',
        'Dấu $<,>$: bờ KHÔNG thuộc miền (nét đứt); dấu $\\le,\\ge$: bờ thuộc miền.',
        '<b>Bài toán tối ưu</b>: $F=ax+by$ đạt max/min tại một <b>đỉnh</b> của miền đa giác ⇒ tìm đỉnh, thay vào, so sánh.'] },
    { id: 'luong-giac', subj: 'math', name: 'Tháp Lượng Giác', emoji: '🗼', color: '#7c3aed', monster: 'Bóng Ma Sin-Cos', boss: 'Pháp Sư Bù Nhau',
      gens: [LG.dacBiet, LG.pytago, LG.buNhau], bossRe: /lượng giác/i,
      lesson: ['Trên nửa đường tròn đơn vị, điểm $M$ ứng với góc $\\alpha$ có tọa độ $M(\\cos\\alpha;\\sin\\alpha)$.',
        '⇒ $\\sin\\alpha\\ge0$ với mọi $\\alpha\\in[0^\\circ;180^\\circ]$; góc tù có $\\cos<0$, $\\tan<0$.',
        '<b>Bù nhau</b>: $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$; $\\cos,\\tan$ đổi dấu. <b>Phụ nhau</b>: $\\sin(90^\\circ-\\alpha)=\\cos\\alpha$.',
        '$\\sin^2\\alpha+\\cos^2\\alpha=1$; $\\tan\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}$; $1+\\tan^2\\alpha=\\dfrac{1}{\\cos^2\\alpha}$.'] },
    { id: 'tam-giac', subj: 'math', name: 'Hẻm Núi Tam Giác', emoji: '⛰️', color: '#ea580c', monster: 'Golem Côsin', boss: 'Titan Hệ Thức Lượng',
      gens: [TG.cosin, TG.dienTich, TG.banKinh], bossRe: /côsin|diện tích tam giác|Hệ thức lượng|định lí sin/i,
      lesson: ['<b>Định lí côsin</b>: $a^2=b^2+c^2-2bc\\cos A$ – dùng khi biết 2 cạnh + góc xen giữa, hoặc biết 3 cạnh tìm góc.',
        '<b>Định lí sin</b>: $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}=2R$ – dùng khi biết cạnh và góc ĐỐI DIỆN.',
        '<b>Diện tích</b>: $S=\\tfrac12bc\\sin A=\\dfrac{abc}{4R}=pr=\\sqrt{p(p-a)(p-b)(p-c)}$.',
        'Bài toán thực tế (đo chiều cao, khoảng cách): vẽ hình, đánh dấu cái đã biết, chọn tam giác "đủ dữ kiện" để giải trước.'] },
    { id: 'vecto', subj: 'math', name: 'Mê Cung Vectơ', emoji: '🧭', color: '#2563eb', monster: 'Mũi Tên Lạc Lối', boss: 'Hiệp Sĩ Tích Vô Hướng',
      gens: [VT.toaDo, VT.tichVH, VT.doDai, VT.trongTam, VT.vuongGoc, CONCEPT.vectoBang], bossRe: /vectơ|Tọa độ|Trọng tâm|trung điểm|thẳng hàng|hình bình hành/i,
      lesson: ['Vectơ = đoạn thẳng CÓ HƯỚNG. Bằng nhau ⇔ cùng hướng + cùng độ dài.',
        '<b>Quy tắc 3 điểm</b>: $\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$; <b>hình bình hành</b>: $\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$; <b>hiệu</b>: $\\overrightarrow{OB}-\\overrightarrow{OA}=\\overrightarrow{AB}$.',
        '<b>Tọa độ</b>: $\\overrightarrow{AB}=(x_B-x_A;y_B-y_A)$; trung điểm = TB cộng 2 điểm; trọng tâm = TB cộng 3 đỉnh.',
        '<b>Tích vô hướng</b>: $\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos(\\vec a,\\vec b)=x_1x_2+y_1y_2$. Vuông góc ⇔ tích $=0$.'] },
    { id: 'thong-ke', subj: 'math', name: 'Thung Lũng Thống Kê', emoji: '📊', color: '#db2777', monster: 'Yêu Tinh Số Liệu', boss: 'Hydra Ngoại Lệ',
      gens: [TK.trungBinh, TK.trungVi, TK.tuPhanVi, TK.lamTron], bossRe: /Trung vị|Tứ phân vị|Phương sai|Độ lệch|Mốt|trung bình|ngoại lệ|phân tán|biến thiên|xu thế|gần đúng|Sai số|Quy tròn|Làm tròn/i,
      lesson: ['<b>Số trung bình</b> $\\bar x$ dùng mọi giá trị – nhạy với ngoại lệ. <b>Trung vị</b>: sắp xếp rồi lấy số giữa. <b>Mốt</b>: giá trị xuất hiện nhiều nhất.',
        '<b>Tứ phân vị</b>: $Q_2=M_e$; $Q_1$, $Q_3$ là trung vị nửa dưới, nửa trên. $\\Delta_Q=Q_3-Q_1$.',
        'Giá trị ngoại lệ: $x>Q_3+1{,}5\\Delta_Q$ hoặc $x<Q_1-1{,}5\\Delta_Q$.',
        '<b>Phương sai</b> $s^2=\\dfrac1n\\sum(x_i-\\bar x)^2$; độ lệch chuẩn $s=\\sqrt{s^2}$ cùng đơn vị với dữ liệu.',
        '<b>Số gần đúng</b>: làm tròn nhìn chữ số ngay sau hàng cần giữ.'] },
    { id: 'dong-hoc', subj: 'phys', name: 'Đường Đua Động Học', emoji: '🏎️', color: '#dc2626', monster: 'Xe Ma Gia Tốc', boss: 'Thiên Thạch Rơi Tự Do',
      gens: [DH.vanToc, DH.quangDuong, DH.phanh, DH.roiTuDo, DH.nemNgang, CONCEPT.dichChuyen, CONCEPT.roiNang], bossRe: /Chuyển động|rơi tự do|Độ dịch chuyển|Tốc độ|vận tốc|Đồ thị|ném/i,
      lesson: ['<b>Độ dịch chuyển</b> là vectơ (đầu → cuối); <b>quãng đường</b> là độ dài đường đi. Vận tốc = độ dịch chuyển / thời gian.',
        '<b>Biến đổi đều</b>: $v=v_0+at$; $s=v_0t+\\tfrac12at^2$; $v^2-v_0^2=2as$. Nhanh dần: $a\\cdot v>0$; chậm dần: $a\\cdot v<0$.',
        'Đồ thị $v-t$: độ dốc = gia tốc, DIỆN TÍCH dưới đồ thị = độ dịch chuyển.',
        '<b>Rơi tự do</b>: $v_0=0$, $a=g$; $h=\\tfrac12gt^2$, $v=gt$. <b>Ném ngang</b>: $t=\\sqrt{2h/g}$, $L=v_0t$.',
        'Luôn đổi đơn vị: $1$ km/h $=\\dfrac{1}{3{,}6}$ m/s.'] },
    { id: 'newton', subj: 'phys', name: 'Pháo Đài Newton', emoji: '🏰', color: '#9333ea', monster: 'Hiệp Sĩ Lực', boss: 'Vua Ba Định Luật',
      gens: [NT.newton2, NT.maSat, NT.tongHop, CONCEPT.newton3, CONCEPT.quanTinh], bossRe: /Newton|lực|Quán tính|Trọng|Cân bằng/i,
      lesson: ['<b>Định luật I</b>: hợp lực bằng 0 ⇒ vật đứng yên hoặc chuyển động thẳng đều (quán tính).',
        '<b>Định luật II</b>: $\\vec a=\\dfrac{\\vec F_{hl}}{m}$ – gia tốc cùng hướng hợp lực.',
        '<b>Định luật III</b>: $\\vec F_{AB}=-\\vec F_{BA}$, đặt vào 2 vật khác nhau ⇒ không triệt tiêu.',
        '<b>Các lực</b>: trọng lực $P=mg$; ma sát trượt $F_{ms}=\\mu N$; lực căng dây dọc theo dây.',
        '<b>Quy trình giải</b>: vẽ lực → chọn hệ trục → viết $\\sum\\vec F=m\\vec a$ → chiếu lên từng trục → giải.'] }
  ];

  root.MNQuestData = { ZONES, f };
})(window);
