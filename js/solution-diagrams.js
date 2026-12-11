/**
 * EduStudio 10 — Parametric & Subject-Adaptive SVG Solution Diagrams
 * Generates responsive, math/physics-accurate explanatory SVG figures directly
 * from verified question parameters to help students visualize each solution.
 */
(function (root) {
  'use strict';

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripTags(html) {
    return String(html || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function parseMathNum(raw) {
    if (raw == null) return NaN;
    let s = String(raw).trim().replace(/,/g, '.').replace(/\s+/g, '');
    const fracMatch = s.match(/^(-?)\\d?frac\{(-?\d+(?:\.\d+)?)\}\{(-?\d+(?:\.\d+)?)\}$/);
    if (fracMatch) {
      const sign = fracMatch[1] === '-' ? -1 : 1;
      const num = parseFloat(fracMatch[2]);
      const den = parseFloat(fracMatch[3]);
      return den ? sign * (num / den) : NaN;
    }
    const plainFrac = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if (plainFrac) {
      const den = parseFloat(plainFrac[2]);
      return den ? parseFloat(plainFrac[1]) / den : NaN;
    }
    const v = parseFloat(s);
    return Number.isFinite(v) ? v : NaN;
  }

  function fmtNum(v) {
    if (!Number.isFinite(v)) return '?';
    if (Math.abs(v - Math.round(v)) < 1e-6) return String(Math.round(v));
    return String(Math.round(v * 100) / 100).replace('.', ',');
  }

  function extractNamedPoints(text) {
    const pts = [];
    const seen = new Set();
    // Matches A(4; 1), B(2; 5), O(0;0), (1; 0), E(\frac{9}{2}; 0)
    const re = /(?:([A-Z])(?:'|_[0-9])?)?\s*\(\s*([^;(),\n]{1,22})\s*[;,]\s*([^;(),\n]{1,22})\s*\)/g;
    let m;
    while ((m = re.exec(text)) !== null) {
      const label = m[1] || '';
      const rawX = m[2].trim();
      const rawY = m[3].trim();
      // Ignore units like (0 s; 0 m) handled differently in physics d-t
      if (/[a-zA-Z]/.test(rawX) && !/\\frac/.test(rawX)) continue;
      if (/[a-zA-Z]/.test(rawY) && !/\\frac/.test(rawY)) continue;
      const x = parseMathNum(rawX);
      const y = parseMathNum(rawY);
      if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x) > 50 || Math.abs(y) > 50) continue;
      const key = `${label}:${x.toFixed(3)}:${y.toFixed(3)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      pts.push({ label, x, y, disp: `${label}(${fmtNum(x)}; ${fmtNum(y)})` });
    }
    return pts;
  }

  function svgWrap(w, h, inner) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" class="sol-svg-canvas" style="width:100%;max-width:${w}px;height:auto;display:block;margin:0 auto">
      <defs>
        <marker id="solArrBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/>
        </marker>
        <marker id="solArrRed" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
        </marker>
        <marker id="solArrGreen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#059669"/>
        </marker>
        <marker id="solArrAmber" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#d97706"/>
        </marker>
        <marker id="solArrAxis" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#64748b"/>
        </marker>
      </defs>
      ${inner}
    </svg>`;
  }

  function drawOxyGrid(W, H, pad, minX, maxX, minY, maxY) {
    const spanX = Math.max(maxX - minX, 2);
    const spanY = Math.max(maxY - minY, 2);
    const plotW = W - pad * 2;
    const plotH = H - pad * 2;
    const toPx = (x, y) => [
      pad + ((x - minX) / spanX) * plotW,
      H - pad - ((y - minY) / spanY) * plotH
    ];

    let g = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    const step = Math.max(1, Math.ceil(Math.max(spanX, spanY) / 10));
    for (let x = Math.ceil(minX); x <= Math.floor(maxX); x += step) {
      const [px] = toPx(x, 0);
      g += `<line x1="${px.toFixed(1)}" y1="${pad - 6}" x2="${px.toFixed(1)}" y2="${H - pad + 6}" stroke="var(--sol-diag-grid, #e2e8f0)" stroke-width="1"/>`;
    }
    for (let y = Math.ceil(minY); y <= Math.floor(maxY); y += step) {
      const [, py] = toPx(0, y);
      g += `<line x1="${pad - 6}" y1="${py.toFixed(1)}" x2="${W - pad + 6}" y2="${py.toFixed(1)}" stroke="var(--sol-diag-grid, #e2e8f0)" stroke-width="1"/>`;
    }

    const [ox, oy] = toPx(0, 0);
    const axisX = Math.min(Math.max(oy, pad), H - pad);
    const axisY = Math.min(Math.max(ox, pad), W - pad);

    // Draw Ox & Oy if 0 inside range (or edge guide)
    if (minY <= 0 && maxY >= 0) {
      g += `<line x1="${pad - 10}" y1="${axisX.toFixed(1)}" x2="${W - pad + 14}" y2="${axisX.toFixed(1)}" stroke="#64748b" stroke-width="1.6" marker-end="url(#solArrAxis)"/>`;
      g += `<text x="${W - pad + 16}" y="${axisX + 4}" font-size="12" font-weight="700" fill="#475569">x</text>`;
    }
    if (minX <= 0 && maxX >= 0) {
      g += `<line x1="${axisY.toFixed(1)}" y1="${H - pad + 10}" x2="${axisY.toFixed(1)}" y2="${pad - 14}" stroke="#64748b" stroke-width="1.6" marker-end="url(#solArrAxis)"/>`;
      g += `<text x="${axisY + 6}" y="${pad - 12}" font-size="12" font-weight="700" fill="#475569">y</text>`;
    }
    if (minX <= 0 && maxX >= 0 && minY <= 0 && maxY >= 0) {
      g += `<text x="${(ox - 13).toFixed(1)}" y="${(oy + 14).toFixed(1)}" font-size="11" font-weight="700" fill="#64748b">O</text>`;
    }
    return { g, toPx };
  }

  function drawOxyCoordinates(pts, fullText) {
    if (pts.length < 2) return null;
    const W = 500, H = 310, pad = 38;
    const xs = pts.map(p => p.x).concat([0]);
    const ys = pts.map(p => p.y).concat([0]);
    const minX = Math.floor(Math.min(...xs)) - 1;
    const maxX = Math.ceil(Math.max(...xs)) + 1;
    const minY = Math.floor(Math.min(...ys)) - 1;
    const maxY = Math.ceil(Math.max(...ys)) + 1;

    const { g: baseG, toPx } = drawOxyGrid(W, H, pad, minX, maxX, minY, maxY);
    let inner = baseG;

    // If A, B, C exist -> draw triangle ABC cleanly
    const pA = pts.find(p => p.label === 'A');
    const pB = pts.find(p => p.label === 'B');
    const pC = pts.find(p => p.label === 'C');
    const pE = pts.find(p => p.label === 'E');
    if (pA && pB && pC) {
      const a = toPx(pA.x, pA.y), b = toPx(pB.x, pB.y), c = toPx(pC.x, pC.y);
      inner += `<polygon points="${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]}" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="2"/>`;
      // Centroid G if mentioned
      if (/trọng tâm|trung điểm/i.test(fullText)) {
        const gx = (pA.x + pB.x + pC.x) / 3, gy = (pA.y + pB.y + pC.y) / 3;
        const gPt = toPx(gx, gy);
        inner += `<circle cx="${gPt[0]}" cy="${gPt[1]}" r="4.5" fill="#d97706"/>`;
        inner += `<text x="${gPt[0] + 7}" y="${gPt[1] - 5}" font-size="11.5" font-weight="800" fill="#b45309">G(${fmtNum(gx)};${fmtNum(gy)})</text>`;
      }
      // Collinear E line
      if (pE && Math.abs((pB.x - pA.x) * (pE.y - pA.y) - (pB.y - pA.y) * (pE.x - pA.x)) < 0.05) {
        const ePt = toPx(pE.x, pE.y);
        inner += `<line x1="${a[0]}" y1="${a[1]}" x2="${ePt[0]}" y2="${ePt[1]}" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`;
      }
    } else if (pts.length === 2) {
      const p1 = toPx(pts[0].x, pts[0].y), p2 = toPx(pts[1].x, pts[1].y);
      inner += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#2563eb" stroke-width="2.2" marker-end="url(#solArrBlue)"/>`;
    }

    pts.slice(0, 8).forEach((p, idx) => {
      const [px, py] = toPx(p.x, p.y);
      const col = p.label === 'E' || p.label === 'M' ? '#059669' : '#1d4ed8';
      inner += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.8" fill="${col}" stroke="#fff" stroke-width="1.5"/>`;
      const dy = (idx % 2 === 0) ? -9 : 15;
      inner += `<text x="${(px + 6).toFixed(1)}" y="${(py + dy).toFixed(1)}" font-size="11.5" font-weight="800" fill="${col}">${esc(p.disp)}</text>`;
    });

    return {
      title: 'Hệ trục tọa độ Oxy biểu diễn các điểm trong bài',
      caption: 'Các điểm được đặt đúng vị trí tương đối trên hệ trục Oxy giúp kiểm tra nhanh độ dài, trung điểm, trọng tâm hoặc tính thẳng hàng.',
      svg: svgWrap(W, H, inner)
    };
  }

  function extractNamedVectors(text) {
    const vecs = [];
    const seen = new Set();
    const re = /(\d+\s*)?\\vec\s*\{?([a-zA-Z])\}?\s*=\s*\(\s*([^;(),\n]{1,20})\s*[;,]\s*([^;(),\n]{1,20})\s*\)/g;
    let m;
    while ((m = re.exec(text)) !== null) {
      const coef = (m[1] || '').trim();
      const label = coef ? (coef + m[2]) : m[2];
      const x = parseMathNum(m[3].trim());
      const y = parseMathNum(m[4].trim());
      if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x) > 30 || Math.abs(y) > 30) continue;
      const key = `${label}:${x}:${y}`;
      if (seen.has(key)) continue;
      seen.add(key);
      vecs.push({ name: label, x, y });
    }
    return vecs;
  }

  function drawOxyVectorsDiagram(vecs) {
    if (vecs.length < 1) return null;
    const W = 480, H = 290, pad = 38;
    const xs = vecs.map(v => v.x).concat([0]);
    const ys = vecs.map(v => v.y).concat([0]);
    const minX = Math.floor(Math.min(...xs)) - 1;
    const maxX = Math.ceil(Math.max(...xs)) + 1;
    const minY = Math.floor(Math.min(...ys)) - 1;
    const maxY = Math.ceil(Math.max(...ys)) + 1;
    const { g: baseG, toPx } = drawOxyGrid(W, H, pad, minX, maxX, minY, maxY);
    let inner = baseG;
    const [ox, oy] = toPx(0, 0);
    const palette = [['#2563eb', 'solArrBlue'], ['#059669', 'solArrGreen'], ['#dc2626', 'solArrRed'], ['#d97706', 'solArrAmber']];
    vecs.slice(0, 4).forEach((v, idx) => {
      const [col, marker] = palette[idx % palette.length];
      const [px, py] = toPx(v.x, v.y);
      inner += `<line x1="${ox.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${col}" stroke-width="2.6" marker-end="url(#${marker})"/>`;
      inner += `<text x="${(px + (v.x >= 0 ? 6 : -48)).toFixed(1)}" y="${(py + (v.y >= 0 ? -6 : 14)).toFixed(1)}" font-size="11.5" font-weight="800" fill="${col}">${esc(v.name)}(${esc(fmtNum(v.x))};${esc(fmtNum(v.y))})</text>`;
    });
    return {
      title: 'Biểu diễn các vectơ xuất phát từ gốc O trên mặt phẳng Oxy',
      caption: 'Đưa các vectơ thành phần về chung gốc $O(0;0)$ giúp quan sát nhanh độ dài, góc hợp và phép cộng trừ từng tọa độ.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawVectorChainDiagram(fullText) {
    const low = fullText.toLowerCase();
    const isMidpoint = /trung điểm/.test(low) && /\bAB\b/i.test(fullText);
    const isThreePt = /A,\s*B,\s*C/.test(fullText) || /\\vec\s*\{?(AB|BA|BC|AC|BD|CD)\}?\s*[+-]/.test(fullText);
    if (!isMidpoint && !isThreePt) return null;

    const W = 470, H = 195;
    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    if (isMidpoint && !/tam giác/i.test(low)) {
      const A = [75, 95], I = [235, 95], B = [395, 95];
      inner += `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#94a3b8" stroke-width="2"/>`;
      inner += `<line x1="${I[0]}" y1="${I[1]}" x2="${A[0] + 6}" y2="${A[1]}" stroke="#2563eb" stroke-width="3" marker-end="url(#solArrBlue)"/>`;
      inner += `<line x1="${I[0]}" y1="${I[1]}" x2="${B[0] - 6}" y2="${B[1]}" stroke="#dc2626" stroke-width="3" marker-end="url(#solArrRed)"/>`;
      inner += `<circle cx="${A[0]}" cy="${A[1]}" r="5" fill="#0f172a"/><circle cx="${I[0]}" cy="${I[1]}" r="5.5" fill="#d97706"/><circle cx="${B[0]}" cy="${B[1]}" r="5" fill="#0f172a"/>`;
      inner += `<text x="${A[0] - 6}" y="${A[1] - 12}" font-size="13" font-weight="800">A</text>`;
      inner += `<text x="${I[0] - 4}" y="${I[1] - 14}" font-size="13" font-weight="800" fill="#b45309">I (trung điểm)</text>`;
      inner += `<text x="${B[0] - 4}" y="${B[1] - 12}" font-size="13" font-weight="800">B</text>`;
      inner += `<text x="235" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">IA + IB = 0 (cùng độ dài, ngược hướng) • Với O bất kì: OA + OB = 2·OI</text>`;
      return {
        title: 'Sơ đồ hệ thức trung điểm đoạn thẳng AB',
        caption: 'Hai vectơ $\\overrightarrow{IA}$ và $\\overrightarrow{IB}$ đối nhau ($\\overrightarrow{IA} = -\\overrightarrow{IB}$), nên tổng bằng $\\vec{0}$.',
        svg: svgWrap(W, H, inner)
      };
    }

    const A = [90, 140], B = [235, 45], C = [380, 140];
    inner += `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="rgba(37,99,235,0.06)" stroke="#cbd5e1" stroke-width="1.5"/>`;
    inner += `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#2563eb" stroke-width="2.6" marker-end="url(#solArrBlue)"/>`;
    inner += `<line x1="${B[0]}" y1="${B[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#059669" stroke-width="2.6" marker-end="url(#solArrGreen)"/>`;
    inner += `<line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#dc2626" stroke-width="2.8" marker-end="url(#solArrRed)"/>`;
    inner += `<text x="${A[0] - 16}" y="${A[1] + 6}" font-size="13" font-weight="800">A</text>`;
    inner += `<text x="${B[0] - 5}" y="${B[1] - 10}" font-size="13" font-weight="800">B</text>`;
    inner += `<text x="${C[0] + 8}" y="${C[1] + 6}" font-size="13" font-weight="800">C</text>`;
    inner += `<text x="235" y="175" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Quy tắc 3 điểm nối tiếp: AB + BC = AC  |  Quy tắc hiệu chung gốc: AC − AB = BC</text>`;
    return {
      title: 'Quy tắc 3 điểm &amp; Quy tắc hiệu vectơ qua ba điểm A, B, C',
      caption: 'Nối ngọn vectơ thứ nhất với gốc vectơ thứ hai cho phép cộng $\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$; chung gốc $A$ cho phép trừ $\\overrightarrow{AC}-\\overrightarrow{AB}=\\overrightarrow{BC}$.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawStatsBoxplotDiagram(fullText) {
    const seqM = fullText.match(/(\d+(?:[.,]\d+)?(?:\s*;\s*\d+(?:[.,]\d+)?){3,})/);
    if (!seqM) return null;
    const vals = seqM[1].split(';').map(x => parseMathNum(x.trim())).filter(Number.isFinite).sort((a, b) => a - b);
    if (vals.length < 4) return null;

    const minV = vals[0], maxV = vals[vals.length - 1];
    const span = Math.max(maxV - minV, 2);
    const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
    const medOf = arr => {
      const m = Math.floor(arr.length / 2);
      return arr.length % 2 ? arr[m] : (arr[m - 1] + arr[m]) / 2;
    };
    const q2 = medOf(vals);
    const half = Math.floor(vals.length / 2);
    const q1 = medOf(vals.slice(0, half));
    const q3 = medOf(vals.slice(vals.length % 2 ? half + 1 : half));

    const W = 500, H = 195, xL = 45, xR = 455, yAxis = 125;
    const toX = v => xL + ((v - minV) / span) * (xR - xL);
    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    inner += `<line x1="${xL - 15}" y1="${yAxis}" x2="${xR + 18}" y2="${yAxis}" stroke="#64748b" stroke-width="1.8" marker-end="url(#solArrAxis)"/>`;
    const pxQ1 = toX(q1), pxQ2 = toX(q2), pxQ3 = toX(q3), pxMean = toX(mean);
    inner += `<rect x="${pxQ1.toFixed(1)}" y="66" width="${Math.max(4, pxQ3 - pxQ1).toFixed(1)}" height="32" rx="4" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2"/>`;
    inner += `<line x1="${pxQ2.toFixed(1)}" y1="64" x2="${pxQ2.toFixed(1)}" y2="100" stroke="#dc2626" stroke-width="2.8"/>`;
    inner += `<line x1="${toX(minV).toFixed(1)}" y1="82" x2="${pxQ1.toFixed(1)}" y2="82" stroke="#475569" stroke-width="1.6"/>`;
    inner += `<line x1="${pxQ3.toFixed(1)}" y1="82" x2="${toX(maxV).toFixed(1)}" y2="82" stroke="#475569" stroke-width="1.6"/>`;
    inner += `<line x1="${pxMean.toFixed(1)}" y1="54" x2="${pxMean.toFixed(1)}" y2="${yAxis}" stroke="#059669" stroke-width="2" stroke-dasharray="4,3"/>`;

    vals.forEach((v, idx) => {
      const px = toX(v);
      inner += `<circle cx="${px.toFixed(1)}" cy="${yAxis}" r="4.2" fill="#1d4ed8"/>`;
      if (idx === 0 || idx === vals.length - 1 || v !== vals[idx - 1]) {
        inner += `<text x="${px.toFixed(1)}" y="${yAxis + 18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">${esc(fmtNum(v))}</text>`;
      }
    });

    inner += `<text x="${pxQ1.toFixed(1)}" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Q₁=${esc(fmtNum(q1))}</text>`;
    inner += `<text x="${pxQ2.toFixed(1)}" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">Me=${esc(fmtNum(q2))}</text>`;
    inner += `<text x="${pxQ3.toFixed(1)}" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Q₃=${esc(fmtNum(q3))}</text>`;
    inner += `<text x="250" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">Trung bình x̄ = ${esc(fmtNum(mean))} • Khoảng tứ phân vị ΔQ = Q₃ − Q₁ = ${esc(fmtNum(q3 - q1))}</text>`;

    return {
      title: 'Trực quan hóa phân bố mẫu số liệu, Tứ phân vị &amp; Số trung bình',
      caption: 'Sắp xếp dãy số liệu theo thứ tự tăng dần trên trục số để đọc chính xác trung vị $Q_2$, $Q_1$, $Q_3$ và khoảng tứ phân vị $\\Delta_Q$.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawRelativeVelocityDiagram(fullText) {
    const low = fullText.toLowerCase();
    const isPerp = /vuông góc/.test(low);
    const isOpp = /ngược chiều/.test(low);
    const W = 460, H = 205;
    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    if (isPerp) {
      const O = [120, 155], A = [120, 52], B = [315, 155], C = [315, 52];
      inner += `<line x1="${O[0]}" y1="${O[1]}" x2="${A[0]}" y2="${A[1]}" stroke="#2563eb" stroke-width="2.6" marker-end="url(#solArrBlue)"/>`;
      inner += `<line x1="${O[0]}" y1="${O[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#059669" stroke-width="2.6" marker-end="url(#solArrGreen)"/>`;
      inner += `<line x1="${O[0]}" y1="${O[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#dc2626" stroke-width="3" marker-end="url(#solArrRed)"/>`;
      inner += `<line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#94a3b8" stroke-dasharray="4,4"/>`;
      inner += `<line x1="${B[0]}" y1="${B[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#94a3b8" stroke-dasharray="4,4"/>`;
      inner += `<text x="58" y="102" font-size="11.5" font-weight="800" fill="#2563eb">v₁,₂</text>`;
      inner += `<text x="215" y="174" font-size="11.5" font-weight="800" fill="#059669">v₂,₃ (nước / gió)</text>`;
      inner += `<text x="225" y="95" font-size="12" font-weight="800" fill="#dc2626">v₁,₃ = √(v₁,₂² + v₂,₃²)</text>`;
    } else {
      inner += `<line x1="70" y1="78" x2="275" y2="78" stroke="#2563eb" stroke-width="2.8" marker-end="url(#solArrBlue)"/>`;
      if (isOpp) {
        inner += `<line x1="390" y1="115" x2="215" y2="115" stroke="#dc2626" stroke-width="2.8" marker-end="url(#solArrRed)"/>`;
        inner += `<text x="230" y="165" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Ngược chiều: Vận tốc tương đối v₁₂ = v₁ + v₂ (cộng độ lớn!)</text>`;
      } else {
        inner += `<line x1="70" y1="115" x2="210" y2="115" stroke="#059669" stroke-width="2.8" marker-end="url(#solArrGreen)"/>`;
        inner += `<text x="230" y="165" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Cùng chiều: v₁,₃ = v₁,₂ + v₂,₃  |  Tương đối: v₁₂ = |v₁ − v₂|</text>`;
      }
      inner += `<text x="165" y="66" font-size="11.5" font-weight="800" fill="#2563eb">v₁</text>`;
      inner += `<text x="285" y="103" font-size="11.5" font-weight="800" fill="${isOpp ? '#dc2626' : '#059669'}">v₂</text>`;
    }
    return {
      title: 'Sơ đồ vectơ cộng vận tốc v₁,₃ = v₁,₂ + v₂,₃',
      caption: 'Xác định hướng tương đối giữa hai vectơ thành phần (cùng chiều, ngược chiều hay vuông góc) trước khi tính độ lớn.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawFreeFallDiagram(fullText) {
    const hM = fullText.match(/(?:độ cao|cao)\s*(?:h\s*=)?\s*(\d+(?:[.,]\d+)?)\s*m/i);
    const W = 420, H = 225;
    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    inner += `<line x1="90" y1="30" x2="90" y2="195" stroke="#64748b" stroke-width="1.8" marker-end="url(#solArrAxis)"/>`;
    inner += `<line x1="60" y1="185" x2="360" y2="185" stroke="#334155" stroke-width="2.2"/>`;
    inner += `<circle cx="155" cy="40" r="8" fill="#2563eb"/>`;
    inner += `<line x1="155" y1="48" x2="155" y2="176" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5,4" marker-end="url(#solArrBlue)"/>`;
    inner += `<line x1="205" y1="40" x2="205" y2="185" stroke="#dc2626" stroke-width="1.6"/>`;
    inner += `<text x="168" y="44" font-size="11.5" font-weight="800" fill="#1d4ed8">Thả rơi (v₀ = 0)</text>`;
    inner += `<text x="214" y="114" font-size="12" font-weight="800" fill="#dc2626">${hM ? `h = ${esc(hM[1])} m` : 'Độ cao h = ½gt²'}</text>`;
    inner += `<text x="98" y="198" font-size="11" font-weight="700" fill="#475569">Oy hướng xuống</text>`;
    inner += `<text x="235" y="156" font-size="11.5" font-weight="800" fill="#059669">t = √(2h/g) • v = √(2gh)</text>`;
    return {
      title: 'Mô hình chuyển động rơi tự do theo trục Oy hướng xuống',
      caption: 'Rơi tự do có vận tốc ban đầu $v_0 = 0$, gia tốc $a = g$ hướng thẳng đứng xuống dưới, thời gian rơi không phụ thuộc khối lượng.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawPulleyForceDiagram() {
    const W = 450, H = 225;
    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    inner += `<rect x="45" y="95" width="225" height="90" fill="rgba(148,163,184,0.16)" stroke="#475569" stroke-width="1.8"/>`;
    inner += `<circle cx="275" cy="90" r="14" fill="#f8fafc" stroke="#334155" stroke-width="2"/>`;
    inner += `<rect x="95" y="62" width="56" height="33" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`;
    inner += `<text x="123" y="83" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">m₁</text>`;
    inner += `<line x1="151" y1="76" x2="275" y2="76" stroke="#334155" stroke-width="2"/>`;
    inner += `<line x1="289" y1="90" x2="289" y2="145" stroke="#334155" stroke-width="2"/>`;
    inner += `<line x1="151" y1="76" x2="205" y2="76" stroke="#059669" stroke-width="2.4" marker-end="url(#solArrGreen)"/>`;
    inner += `<text x="176" y="67" font-size="11.5" font-weight="800" fill="#059669">T</text>`;
    inner += `<rect x="268" y="145" width="42" height="32" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`;
    inner += `<text x="289" y="165" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">m₂</text>`;
    inner += `<line x1="289" y1="177" x2="289" y2="210" stroke="#dc2626" stroke-width="2.4" marker-end="url(#solArrRed)"/>`;
    inner += `<text x="297" y="205" font-size="11.5" font-weight="800" fill="#dc2626">P₂ = m₂g</text>`;
    inner += `<text x="330" y="95" font-size="11.5" font-weight="800" fill="#1d4ed8">a = (P₂ − Fms)/(m₁+m₂)</text>`;
    inner += `<text x="330" y="118" font-size="11" font-weight="700" fill="#059669">T = m₁a (nếu nhẵn)</text>`;
    return {
      title: 'Phân tích lực hệ 2 vật nối dây vắt qua ròng rọc',
      caption: 'Dây nhẹ không dãn giúp hai vật có cùng độ lớn gia tốc $a$ và lực căng dây $T$ tại hai đầu bằng nhau.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawLinearOptimizationRegion(pts, fullText) {
    if (pts.length < 3) return null;
    const W = 500, H = 310, pad = 40;
    const xs = pts.map(p => p.x).concat([0]);
    const ys = pts.map(p => p.y).concat([0]);
    const minX = Math.min(-0.5, Math.floor(Math.min(...xs)) - 1);
    const maxX = Math.ceil(Math.max(...xs)) + 1.5;
    const minY = Math.min(-0.5, Math.floor(Math.min(...ys)) - 1);
    const maxY = Math.ceil(Math.max(...ys)) + 1.5;

    // Sort convex polygon vertices radially around centroid
    const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
    const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
    const sorted = [...pts].sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx));

    const { g: baseG, toPx } = drawOxyGrid(W, H, pad, minX, maxX, minY, maxY);
    let inner = baseG;

    const polyPoints = sorted.map(p => toPx(p.x, p.y).map(n => n.toFixed(1)).join(',')).join(' ');
    inner += `<polygon points="${polyPoints}" fill="rgba(37,99,235,0.20)" stroke="#1d4ed8" stroke-width="2.4"/>`;

    // Highlight optimal vertex if identified in text (e.g. "B(6;4)" or "(3;2)")
    sorted.forEach((p, idx) => {
      const [px, py] = toPx(p.x, p.y);
      const isOpt = new RegExp(`(?:lớn nhất|nhỏ nhất|đạt|tối đa|tối thiểu)[^.]{0,50}\\(\\s*${p.x}\\s*;\\s*${p.y}\\s*\\)|\\b${p.label || 'X'}\\(\\s*${p.x}\\s*;\\s*${p.y}\\s*\\)[^.]{0,30}(?:lớn nhất|26|8)`, 'i').test(fullText);
      inner += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${isOpt ? 6.5 : 4.5}" fill="${isOpt ? '#dc2626' : '#1d4ed8'}" stroke="#fff" stroke-width="1.6"/>`;
      const tx = p.x === 0 ? px + 8 : px + 7;
      const ty = p.y === 0 ? py - 8 : (idx % 2 === 0 ? py - 9 : py + 15);
      inner += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-size="11.5" font-weight="800" fill="${isOpt ? '#dc2626' : '#1e293b'}">${esc(p.label ? `${p.label}(${fmtNum(p.x)};${fmtNum(p.y)})` : `(${fmtNum(p.x)};${fmtNum(p.y)})`)}</text>`;
    });

    inner += `<text x="${pad + 8}" y="${pad + 14}" font-size="11.5" font-weight="700" fill="#1d4ed8">Miền nghiệm đa giác lồi (tô đậm)</text>`;

    return {
      title: 'Miền nghiệm hệ bất phương trình & các điểm cực biên',
      caption: 'Hàm mục tiêu bậc nhất F(x;y) = ax + by luôn đạt giá trị lớn nhất / nhỏ nhất tại một trong các đỉnh của miền nghiệm đa giác.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawGeometryPolyFigure(fullText) {
    const low = fullText.toLowerCase();
    const isSquare = low.includes('hình vuông');
    const isRect = low.includes('hình chữ nhật');
    const isPara = low.includes('hình bình hành');
    const isCentroid = low.includes('trọng tâm') && low.includes('tam giác');
    const isCosOrSinLaw = (low.includes('tam giác') || low.includes('cảng')) && !low.includes('tọa độ') && /cạnh|góc|định lí côsin|định lí sin/i.test(low);

    if (isSquare || isRect || isPara) {
      const W = 480, H = 260;
      const sideM = fullText.match(/cạnh\s*(?:bằng|=)?\s*(\d+(?:[.,]\d+)?)/i);
      const abM = fullText.match(/AB\s*=\s*(\d+(?:[.,]\d+)?)/i);
      const adM = fullText.match(/AD\s*=\s*(\d+(?:[.,]\d+)?)/i);
      const wBox = isRect ? 210 : 155;
      const hBox = 140;
      const skew = isPara ? 46 : 0;
      const ax = 120 + skew, ay = 46;
      const bx = ax + wBox, by = ay;
      const cx = ax + wBox - skew, cy = ay + hBox;
      const dx = ax - skew, dy = ay + hBox;

      let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
      inner += `<polygon points="${ax},${ay} ${bx},${by} ${cx},${cy} ${dx},${dy}" fill="rgba(37,99,235,0.06)" stroke="#94a3b8" stroke-width="1.6"/>`;
      // Diagonals AC and BD
      inner += `<line x1="${ax}" y1="${ay}" x2="${cx}" y2="${cy}" stroke="#059669" stroke-width="2" marker-end="url(#solArrGreen)"/>`;
      inner += `<line x1="${dx}" y1="${dy}" x2="${bx}" y2="${by}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#solArrRed)"/>`;
      // Vector AB & AD from origin A
      inner += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#2563eb" stroke-width="2.8" marker-end="url(#solArrBlue)"/>`;
      inner += `<line x1="${ax}" y1="${ay}" x2="${dx}" y2="${dy}" stroke="#d97706" stroke-width="2.8" marker-end="url(#solArrAmber)"/>`;

      if (!isPara) {
        inner += `<path d="M${ax + 14},${ay} L${ax + 14},${ay + 14} L${ax},${ay + 14}" fill="none" stroke="#64748b" stroke-width="1.3"/>`;
      }
      inner += `<text x="${ax - 16}" y="${ay - 6}" font-size="13" font-weight="800" fill="#0f172a">A</text>`;
      inner += `<text x="${bx + 6}" y="${by - 6}" font-size="13" font-weight="800" fill="#0f172a">B</text>`;
      inner += `<text x="${cx + 7}" y="${cy + 15}" font-size="13" font-weight="800" fill="#0f172a">C</text>`;
      inner += `<text x="${dx - 16}" y="${dy + 15}" font-size="13" font-weight="800" fill="#0f172a">D</text>`;

      if (sideM) inner += `<text x="${(ax + bx) / 2 - 14}" y="${ay - 10}" font-size="12" font-weight="700" fill="#2563eb">a = ${esc(sideM[1])}</text>`;
      if (abM) inner += `<text x="${(ax + bx) / 2 - 22}" y="${ay - 10}" font-size="12" font-weight="700" fill="#2563eb">AB = ${esc(abM[1])}</text>`;
      if (adM) inner += `<text x="${dx - 54}" y="${(ay + dy) / 2}" font-size="12" font-weight="700" fill="#b45309">AD = ${esc(adM[1])}</text>`;

      inner += `<text x="20" y="232" font-size="11.5" font-weight="700" fill="#059669">━━▶ Tổng: vectơ AB + vectơ AD = vectơ AC (Quy tắc hình bình hành)</text>`;
      inner += `<text x="20" y="249" font-size="11.5" font-weight="700" fill="#dc2626">- - ▶ Hiệu: vectơ AB − vectơ AD = vectơ DB (Hướng về đầu vectơ bị trừ)</text>`;

      return {
        title: `Sơ đồ vectơ trong ${isSquare ? 'hình vuông' : (isRect ? 'hình chữ nhật' : 'hình bình hành')} ABCD`,
        caption: 'Biểu diễn trực quan phép cộng ($\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$) và phép trừ chung gốc A ($\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$).',
        svg: svgWrap(W, H, inner)
      };
    }

    if (isCentroid) {
      const W = 460, H = 265;
      const A = [230, 36], B = [95, 222], C = [365, 222];
      const M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
      const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];

      let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
      inner += `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="rgba(37,99,235,0.06)" stroke="#334155" stroke-width="2"/>`;
      inner += `<line x1="${A[0]}" y1="${A[1]}" x2="${M[0]}" y2="${M[1]}" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>`;
      // Vectors GA, GB, GC
      inner += `<line x1="${G[0]}" y1="${G[1]}" x2="${A[0]}" y2="${A[1]}" stroke="#dc2626" stroke-width="2.4" marker-end="url(#solArrRed)"/>`;
      inner += `<line x1="${G[0]}" y1="${G[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#2563eb" stroke-width="2.4" marker-end="url(#solArrBlue)"/>`;
      inner += `<line x1="${G[0]}" y1="${G[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#2563eb" stroke-width="2.4" marker-end="url(#solArrBlue)"/>`;
      inner += `<line x1="${G[0]}" y1="${G[1]}" x2="${M[0]}" y2="${M[1]}" stroke="#059669" stroke-width="2.4" marker-end="url(#solArrGreen)"/>`;
      inner += `<circle cx="${G[0]}" cy="${G[1]}" r="5" fill="#d97706"/>`;
      inner += `<circle cx="${M[0]}" cy="${M[1]}" r="4.5" fill="#059669"/>`;

      inner += `<text x="${A[0] - 5}" y="${A[1] - 10}" font-size="13" font-weight="800" fill="#0f172a">A</text>`;
      inner += `<text x="${B[0] - 16}" y="${B[1] + 15}" font-size="13" font-weight="800" fill="#0f172a">B</text>`;
      inner += `<text x="${C[0] + 6}" y="${C[1] + 15}" font-size="13" font-weight="800" fill="#0f172a">C</text>`;
      inner += `<text x="${G[0] + 9}" y="${G[1] + 4}" font-size="12.5" font-weight="800" fill="#b45309">G</text>`;
      inner += `<text x="${M[0] - 6}" y="${M[1] + 18}" font-size="12.5" font-weight="800" fill="#059669">M (trung điểm BC)</text>`;
      inner += `<text x="16" y="253" font-size="11.5" font-weight="700" fill="#475569">GA + GB + GC = 0 • GB + GC = 2·GM = −GA • AM = 3·GM</text>`;

      return {
        title: 'Tam giác ABC với trọng tâm G và trung điểm M của BC',
        caption: 'Vì $G$ chia trung tuyến $AM$ theo tỉ lệ $GA = 2GM$ nên $\\overrightarrow{GA} = -2\\overrightarrow{GM}$ và $\\overrightarrow{GB} + \\overrightarrow{GC} = 2\\overrightarrow{GM} = -\\overrightarrow{GA}$.',
        svg: svgWrap(W, H, inner)
      };
    }

    if (isCosOrSinLaw) {
      const W = 440, H = 230;
      const A = [100, 178], B = [220, 44], C = [345, 178];
      let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
      inner += `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="rgba(37,99,235,0.08)" stroke="#1d4ed8" stroke-width="2.2"/>`;
      inner += `<text x="${A[0] - 16}" y="${A[1] + 8}" font-size="13" font-weight="800">A</text>`;
      inner += `<text x="${B[0] - 5}" y="${B[1] - 10}" font-size="13" font-weight="800">B</text>`;
      inner += `<text x="${C[0] + 8}" y="${C[1] + 8}" font-size="13" font-weight="800">C</text>`;
      inner += `<text x="${(B[0] + C[0]) / 2 + 8}" y="${(B[1] + C[1]) / 2}" font-size="12" font-weight="700" fill="#2563eb">a = BC</text>`;
      inner += `<text x="${(A[0] + B[0]) / 2 - 42}" y="${(A[1] + B[1]) / 2}" font-size="12" font-weight="700" fill="#2563eb">c = AB</text>`;
      inner += `<text x="${(A[0] + C[0]) / 2 - 18}" y="${A[1] + 19}" font-size="12" font-weight="700" fill="#2563eb">b = AC</text>`;
      inner += `<text x="16" y="216" font-size="11.5" font-weight="700" fill="#475569">Định lí côsin: a² = b² + c² − 2bc·cos A • Định lí sin: a/sin A = b/sin B = c/sin C = 2R</text>`;
      return {
        title: 'Sơ đồ hệ thức lượng trong tam giác ABC',
        caption: 'Kí hiệu chuẩn: cạnh a đối diện góc A, cạnh b đối diện góc B, cạnh c đối diện góc C.',
        svg: svgWrap(W, H, inner)
      };
    }

    return null;
  }

  function drawNumberLineSets(fullText) {
    const W = 520, H = 220;
    // Match intervals like [-3; 4), (1; +∞), [-2; 2), [2; 4]
    const intRe = /([A-Z]|C_?\{\\mathbb\{R\}\}[A-Z]?|A\\cap B|A\\cup B|A\\setminus B)?\s*=?\s*([(\[])\s*([^;()\[\]]{1,18})\s*;\s*([^;()\[\]]{1,18})\s*([)\]])/g;
    const intervals = [];
    let m;
    while ((m = intRe.exec(fullText)) !== null) {
      const leftBr = m[2], rawL = m[3].trim(), rawR = m[4].trim(), rightBr = m[5];
      const lInf = /-\s*(\\infty|∞)/.test(rawL);
      const rInf = /(\+|\\infty|∞)/.test(rawR) && !/-\s*(\\infty|∞)/.test(rawR) && /infty|∞/.test(rawR);
      const lVal = lInf ? -Infinity : parseMathNum(rawL);
      const rVal = rInf ? Infinity : parseMathNum(rawR);
      if (!lInf && !Number.isFinite(lVal)) continue;
      if (!rInf && !Number.isFinite(rVal)) continue;
      intervals.push({
        label: (m[1] || `Tập ${intervals.length + 1}`).replace(/\\mathbb\{R\}/g, 'ℝ').replace(/\\cap/g, '∩').replace(/\\cup/g, '∪').replace(/\\setminus/g, '\\'),
        leftBr, rightBr, lVal, rVal, rawL, rawR,
        text: `${leftBr}${rawL.replace(/\\infty/g, '∞')}; ${rawR.replace(/\\infty/g, '∞')}${rightBr}`
      });
      if (intervals.length >= 4) break;
    }

    if (intervals.length < 1) return null;
    const finiteVals = [];
    intervals.forEach(iv => {
      if (Number.isFinite(iv.lVal)) finiteVals.push(iv.lVal);
      if (Number.isFinite(iv.rVal)) finiteVals.push(iv.rVal);
    });
    const minF = finiteVals.length ? Math.min(...finiteVals) - 2 : -5;
    const maxF = finiteVals.length ? Math.max(...finiteVals) + 2 : 5;
    const span = Math.max(maxF - minF, 4);
    const xL = 70, xR = W - 36;
    const mapX = v => {
      if (v === -Infinity) return xL - 12;
      if (v === Infinity) return xR + 12;
      return xL + ((v - minF) / span) * (xR - xL);
    };

    const rowH = 44;
    const totalH = 54 + intervals.length * rowH;
    let inner = `<rect x="0" y="0" width="${W}" height="${totalH}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    const colors = ['#2563eb', '#d97706', '#059669', '#7c3aed'];

    intervals.forEach((iv, idx) => {
      const y = 38 + idx * rowH;
      const col = colors[idx % colors.length];
      inner += `<text x="12" y="${y + 4}" font-size="11.5" font-weight="800" fill="${col}">${esc(iv.label)}</text>`;
      inner += `<line x1="${xL}" y1="${y}" x2="${xR}" y2="${y}" stroke="#cbd5e1" stroke-width="2" marker-end="url(#solArrAxis)"/>`;
      const px1 = mapX(iv.lVal), px2 = mapX(iv.rVal);
      inner += `<line x1="${Math.max(xL, px1)}" y1="${y}" x2="${Math.min(xR, px2)}" y2="${y}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;

      if (Number.isFinite(iv.lVal)) {
        const fill = iv.leftBr === '[' ? col : '#ffffff';
        inner += `<circle cx="${px1}" cy="${y}" r="5" fill="${fill}" stroke="${col}" stroke-width="2.4"/>`;
        inner += `<text x="${px1 - 6}" y="${y + 18}" font-size="11" font-weight="700" fill="#334155">${esc(fmtNum(iv.lVal))}</text>`;
      } else {
        inner += `<text x="${xL}" y="${y - 8}" font-size="10.5" font-weight="700" fill="${col}">← −∞</text>`;
      }
      if (Number.isFinite(iv.rVal)) {
        const fill = iv.rightBr === ']' ? col : '#ffffff';
        inner += `<circle cx="${px2}" cy="${y}" r="5" fill="${fill}" stroke="${col}" stroke-width="2.4"/>`;
        inner += `<text x="${px2 - 6}" y="${y + 18}" font-size="11" font-weight="700" fill="#334155">${esc(fmtNum(iv.rVal))}</text>`;
      } else {
        inner += `<text x="${xR - 26}" y="${y - 8}" font-size="10.5" font-weight="700" fill="${col}">+∞ →</text>`;
      }
      inner += `<text x="${xR - 75}" y="${y - 12}" font-size="10.5" font-weight="700" fill="${col}">${esc(iv.text)}</text>`;
    });

    inner += `<text x="14" y="${totalH - 10}" font-size="11" font-weight="700" fill="#475569">Chấm đặc (●) = lấy đầu mút [ ] • Chấm rỗng (○) = không lấy đầu mút ( )</text>`;

    return {
      title: 'Biểu diễn các tập hợp trên trục số thực ℝ',
      caption: 'So sánh thẳng hàng các đoạn/khoảng giúp tránh nhầm ngoặc vuông [ ] với ngoặc tròn ( ) khi lấy giao, hợp, hiệu hoặc tìm tham số m.',
      svg: svgWrap(W, totalH, inner)
    };
  }

  function drawVennDiagram(fullText) {
    const W = 440, H = 230;
    const totalM = fullText.match(/(?:có|sĩ số)\s*(\d+)\s*học sinh/i);
    const interM = fullText.match(/(?:cả hai|giao)[^=\d]{0,20}(?:=|:)?\s*(\d+)/i);
    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    inner += `<rect x="24" y="20" width="392" height="175" rx="14" fill="rgba(148,163,184,0.08)" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>`;
    inner += `<circle cx="170" cy="108" r="66" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2.2"/>`;
    inner += `<circle cx="270" cy="108" r="66" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="2.2"/>`;
    inner += `<text x="115" y="66" font-size="13" font-weight="800" fill="#1d4ed8">Tập A</text>`;
    inner += `<text x="295" y="66" font-size="13" font-weight="800" fill="#047857">Tập B</text>`;
    inner += `<text x="120" y="112" font-size="11.5" font-weight="700" fill="#1e3a8a">Chỉ A</text>`;
    inner += `<text x="206" y="112" font-size="12" font-weight="800" fill="#b45309">A ∩ B${interM ? ` (${interM[1]})` : ''}</text>`;
    inner += `<text x="285" y="112" font-size="11.5" font-weight="700" fill="#065f46">Chỉ B</text>`;
    inner += `<text x="36" y="182" font-size="11" font-weight="700" fill="#475569">Ngoài A∪B (không chọn môn nào)${totalM ? ` • Tổng: ${totalM[1]} HS` : ''}</text>`;
    inner += `<text x="24" y="216" font-size="11.5" font-weight="700" fill="#0f172a">Công thức: n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</text>`;
    return {
      title: 'Biểu đồ Ven phân tách các phần tử giao & riêng',
      caption: 'Phần giao A ∩ B bị tính 2 lần khi cộng n(A) + n(B), nên phải trừ đi n(A ∩ B) để ra đúng số phần tử của hợp A ∪ B.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawUnitCircleTrig(fullText) {
    const angM = fullText.match(/(\d{2,3})\s*(?:\^\s*\\circ|°)/);
    const deg = angM ? Math.min(175, Math.max(5, parseInt(angM[1], 10))) : 120;
    const rad = (deg * Math.PI) / 180;
    const W = 440, H = 240, cx = 220, cy = 190, R = 130;
    const mx = cx + R * Math.cos(rad);
    const my = cy - R * Math.sin(rad);

    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    inner += `<path d="M${cx - R},${cy} A${R},${R} 0 0,1 ${cx + R},${cy}" fill="rgba(37,99,235,0.06)" stroke="#334155" stroke-width="2"/>`;
    inner += `<line x1="${cx - R - 26}" y1="${cy}" x2="${cx + R + 30}" y2="${cy}" stroke="#64748b" stroke-width="1.6" marker-end="url(#solArrAxis)"/>`;
    inner += `<line x1="${cx}" y1="${cy + 16}" x2="${cx}" y2="${cy - R - 28}" stroke="#64748b" stroke-width="1.6" marker-end="url(#solArrAxis)"/>`;
    // Projections cos and sin
    inner += `<line x1="${mx}" y1="${my}" x2="${mx}" y2="${cy}" stroke="#059669" stroke-width="2" stroke-dasharray="4,3"/>`;
    inner += `<line x1="${mx}" y1="${my}" x2="${cx}" y2="${my}" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>`;
    inner += `<line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#2563eb" stroke-width="2.6" marker-end="url(#solArrBlue)"/>`;
    inner += `<circle cx="${mx}" cy="${my}" r="5" fill="#2563eb"/>`;
    inner += `<text x="${mx + (deg > 90 ? -65 : 8)}" y="${my - 8}" font-size="12" font-weight="800" fill="#1d4ed8">M(cos ${deg}°; sin ${deg}°)</text>`;
    inner += `<text x="${cx + 8}" y="${my + 4}" font-size="11.5" font-weight="700" fill="#dc2626">sin α &gt; 0</text>`;
    inner += `<text x="${deg > 90 ? mx - 18 : mx - 10}" y="${cy + 16}" font-size="11.5" font-weight="700" fill="#059669">cos ${deg}° ${deg > 90 ? '< 0' : '> 0'}</text>`;
    inner += `<text x="16" y="226" font-size="11.5" font-weight="700" fill="#475569">Với 0° ≤ α ≤ 180°: tung độ luôn ≥ 0 (sin α ≥ 0), góc tù α &gt; 90° có hoành độ cos α &lt; 0.</text>`;
    return {
      title: `Nửa đường tròn đơn vị với góc lượng giác α = ${deg}°`,
      caption: 'Hoành độ điểm M cho biết cos α (dương ở góc nhọn, âm ở góc tù); tung độ điểm M cho biết sin α.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawLogicQuantifierFigure(fullText) {
    const W = 480, H = 170;
    const hasEx = /exists|∃/.test(fullText);
    const hasForall = /forall|∀/.test(fullText);
    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    inner += `<rect x="18" y="20" width="200" height="84" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>`;
    inner += `<text x="118" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">1. Đổi Lượng Từ</text>`;
    inner += `<text x="118" y="68" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">${hasEx ? '∃ (Tồn tại) ──▶ ∀ (Với mọi)' : (hasForall ? '∀ (Với mọi) ──▶ ∃ (Tồn tại)' : '∀  ◀────▶  ∃')}</text>`;
    inner += `<text x="118" y="90" text-anchor="middle" font-size="11" fill="#475569">Giữ nguyên tập hợp (VD: x ∈ ℝ)</text>`;

    inner += `<rect x="262" y="20" width="200" height="84" rx="12" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.6"/>`;
    inner += `<text x="362" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#be123c">2. Phủ Định Dấu Quan Hệ</text>`;
    inner += `<text x="362" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">≤ ──▶ &gt;   |   &lt; ──▶ ≥</text>`;
    inner += `<text x="362" y="88" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">= ──▶ ≠</text>`;
    inner += `<text x="240" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">Quy tắc vàng: Phủ định của bất đẳng thức có dấu "=" luôn MẤT dấu "=" (thành dấu chặt)</text>`;
    return {
      title: 'Sơ đồ quy tắc phủ định mệnh đề chứa ∀, ∃',
      caption: 'Thực hiện đồng thời 2 bước: đảo lượng từ (∃ ↔ ∀) VÀ phủ định mệnh đề chứa biến phía sau.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawPhysicsBrakingFigure(fullText) {
    const W = 520, H = 185;
    const vM = fullText.match(/v_?0\s*=\s*[^=]*?=\s*(\d+(?:[.,]\d+)?)\s*\\?text\{?\s*m\/s|(\d+(?:[.,]\d+)?)\s*m\/s/);
    const tM = fullText.match(/(\d+(?:[.,]\d+)?)\s*\\?text\{?\s*s/);
    const sReactM = fullText.match(/s_\{?\\text\{phản ứng\}\}?\s*=[^=]*?=\s*(\d+(?:[.,]\d+)?)/i);
    const sBrakeM = fullText.match(/s_p\s*=[^=]*?=\s*(\d+(?:[.,]\d+)?)/i);

    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    inner += `<line x1="30" y1="95" x2="490" y2="95" stroke="#475569" stroke-width="2.5"/>`;
    // Stage 1 bar
    inner += `<rect x="45" y="62" width="135" height="28" rx="6" fill="rgba(217,119,6,0.22)" stroke="#d97706" stroke-width="1.8"/>`;
    inner += `<text x="112" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">1. Phản xạ${sReactM ? ` (${sReactM[1]} m)` : ''}</text>`;
    inner += `<text x="112" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Thẳng đều: s₁ = v₀·τ${tM ? ` (τ=${tM[1]}s)` : ''}</text>`;

    // Stage 2 bar
    inner += `<rect x="180" y="62" width="280" height="28" rx="6" fill="rgba(37,99,235,0.2)" stroke="#2563eb" stroke-width="1.8"/>`;
    inner += `<text x="320" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">2. Hãm phanh đến dừng${sBrakeM ? ` (${sBrakeM[1]} m)` : ''}</text>`;
    inner += `<text x="320" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Chậm dần đều: s₂ = v₀² / (2|a|)${vM ? `, v₀=${vM[1] || vM[2]} m/s` : ''}</text>`;

    inner += `<circle cx="45" cy="95" r="5" fill="#d97706"/><circle cx="180" cy="95" r="5" fill="#2563eb"/><circle cx="460" cy="95" r="5" fill="#059669"/>`;
    inner += `<text x="45" y="116" text-anchor="middle" font-size="10.5" font-weight="700">Phát hiện</text>`;
    inner += `<text x="180" y="116" text-anchor="middle" font-size="10.5" font-weight="700">Đạp phanh</text>`;
    inner += `<text x="460" y="116" text-anchor="middle" font-size="10.5" font-weight="700">Dừng (v=0)</text>`;
    inner += `<text x="260" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Nếu xe trước &amp; xe sau cùng v₀, cùng a ⇒ s₂ bằng nhau ⇒ Khoảng cách tối thiểu = s₁</text>`;

    return {
      title: 'Sơ đồ 2 giai đoạn phản xạ và hãm phanh của xe',
      caption: 'Trong thời gian phản xạ τ tài xế chưa đạp phanh nên xe vẫn chạy thẳng đều quãng đường s₁ = v₀·τ.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawPhysicsVTGraph(fullText) {
    const W = 500, H = 245, ox = 60, oy = 185, pw = 390, ph = 135;
    // Detect 3-phase a-t problem (e.g. 0-5-15-25s -> v=10 m/s)
    const is3Phase = /giai đoạn 1.*0.?[-–].?5\s*s.*giai đoạn 2.*5.?[-–].?15\s*s.*giai đoạn 3.*15.?[-–].?25\s*s/i.test(fullText);
    const isTwoCarMeeting = /xe\s*I.*xe\s*II/i.test(fullText) && /gặp nhau/i.test(fullText);

    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    inner += `<line x1="${ox}" y1="${oy + 10}" x2="${ox}" y2="${oy - ph - 20}" stroke="#64748b" stroke-width="1.8" marker-end="url(#solArrAxis)"/>`;
    inner += `<line x1="${ox - 10}" y1="${oy}" x2="${ox + pw + 20}" y2="${oy}" stroke="#64748b" stroke-width="1.8" marker-end="url(#solArrAxis)"/>`;
    inner += `<text x="${ox - 32}" y="${oy - ph - 12}" font-size="12" font-weight="800" fill="#475569">v (m/s)</text>`;
    inner += `<text x="${ox + pw + 10}" y="${oy + 18}" font-size="12" font-weight="800" fill="#475569">t (s)</text>`;

    if (is3Phase) {
      const tX = t => ox + (t / 25) * pw;
      const vY = v => oy - (v / 12) * ph;
      const p0 = [tX(0), vY(0)], p1 = [tX(5), vY(10)], p2 = [tX(15), vY(10)], p3 = [tX(25), vY(0)];
      inner += `<polygon points="${p0[0]},${oy} ${p1[0]},${p1[1]} ${p1[0]},${oy}" fill="rgba(37,99,235,0.18)"/>`;
      inner += `<rect x="${p1[0]}" y="${p1[1]}" width="${p2[0] - p1[0]}" height="${oy - p1[1]}" fill="rgba(5,150,105,0.16)"/>`;
      inner += `<polygon points="${p2[0]},${p2[1]} ${p2[0]},${oy} ${p3[0]},${oy}" fill="rgba(217,119,6,0.18)"/>`;
      inner += `<polyline points="${p0.join(',')} ${p1.join(',')} ${p2.join(',')} ${p3.join(',')}" fill="none" stroke="#1d4ed8" stroke-width="3"/>`;
      inner += `<line x1="${ox}" y1="${p1[1]}" x2="${p1[0]}" y2="${p1[1]}" stroke="#94a3b8" stroke-dasharray="4,3"/>`;
      inner += `<text x="${ox - 24}" y="${p1[1] + 4}" font-size="11" font-weight="800">10</text>`;
      [[5, '5'], [15, '15'], [25, '25']].forEach(([tv, lbl]) => {
        inner += `<line x1="${tX(tv)}" y1="${oy}" x2="${tX(tv)}" y2="${p1[1]}" stroke="#cbd5e1" stroke-dasharray="3,3"/>`;
        inner += `<text x="${tX(tv) - 6}" y="${oy + 16}" font-size="11" font-weight="700">${lbl}</text>`;
      });
      inner += `<text x="${(p0[0] + p1[0]) / 2}" y="${oy - 22}" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">d₁=25m</text>`;
      inner += `<text x="${(p1[0] + p2[0]) / 2}" y="${oy - 55}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">d₂=100m</text>`;
      inner += `<text x="${(p2[0] + p3[0]) / 2 - 14}" y="${oy - 24}" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">d₃=50m</text>`;
      inner += `<text x="64" y="${H - 12}" font-size="11.5" font-weight="700" fill="#0f172a">Quy đổi từ đồ thị a–t sang v–t: Tổng độ dịch chuyển d = S_thang = 25 + 100 + 50 = 175 m</text>`;
      return {
        title: 'Đồ thị v–t quy đổi từ đồ thị gia tốc a–t',
        caption: 'Chuyển đổi từ a–t sang v–t biến bài toán tìm độ dịch chuyển thành tính diện tích 3 hình cơ bản cực trực quan.',
        svg: svgWrap(W, H, inner)
      };
    }

    if (isTwoCarMeeting) return null; // Often already has Image 3

    // General v-t area schematic for kinematics
    inner += `<polygon points="${ox},${oy - 32} ${ox + 280},${oy - 120} ${ox + 280},${oy} ${ox},${oy}" fill="rgba(37,99,235,0.16)"/>`;
    inner += `<line x1="${ox}" y1="${oy - 32}" x2="${ox + 280}" y2="${oy - 120}" stroke="#2563eb" stroke-width="2.8"/>`;
    inner += `<line x1="${ox}" y1="${oy - 32}" x2="${ox + 280}" y2="${oy - 32}" stroke="#94a3b8" stroke-dasharray="4,4"/>`;
    inner += `<text x="${ox - 24}" y="${oy - 28}" font-size="11.5" font-weight="800">v₀</text>`;
    inner += `<text x="${ox + 150}" y="${oy - 50}" font-size="12" font-weight="800" fill="#1d4ed8">Diện tích d = v₀t + ½at²</text>`;
    inner += `<text x="${ox + 165}" y="${oy - 95}" font-size="11.5" font-weight="700" fill="#dc2626">Độ dốc = gia tốc a</text>`;
    inner += `<text x="64" y="${H - 12}" font-size="11" font-weight="700" fill="#475569">Nếu đồ thị cắt trục hoành (v = 0) ⇒ Vật đổi chiều chuyển động (phân biệt s và d).</text>`;

    return {
      title: 'Ý nghĩa hình học trên đồ thị vận tốc – thời gian (v–t)',
      caption: 'Độ dốc đường thẳng biểu diễn gia tốc a; diện tích giới hạn giữa đường v(t) và trục thời gian Ot bằng độ dịch chuyển d.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawPhysicsDiagram(fullText, hasExistingImg) {
    const low = fullText.toLowerCase();
    if (/phản ứng|phản xạ/.test(low) && /phanh/.test(low)) {
      return drawPhysicsBrakingFigure(fullText);
    }
    if (/đồ thị gia tốc/.test(low) && /giai đoạn 1/i.test(fullText)) {
      return drawPhysicsVTGraph(fullText);
    }
    if (hasExistingImg) {
      // Only add helper diagram when existing figure is static and projection/conversion adds value
      if (/mặt phẳng nghiêng/.test(low)) {
        return drawInclinedPlaneDiagram(fullText);
      }
      return null;
    }

    if (/hệ vật|ròng rọc|lực căng dây/i.test(low)) return drawPulleyForceDiagram();

    if (/tổng hợp vận tốc|cộng vận tốc|thuyền|nước chảy|hai ô tô chạy/i.test(low)) {
      return drawRelativeVelocityDiagram(fullText);
    }

    if (/ném ngang|ném xiên|máy bay.*thả|tầm xa|vận tốc chạm đất/i.test(low)) {
      const W = 470, H = 230;
      const isOblique = /ném xiên/.test(low);
      let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
      if (!isOblique) {
        inner += `<rect x="40" y="45" width="38" height="145" fill="#cbd5e1" stroke="#64748b"/>`;
        inner += `<line x1="40" y1="190" x2="430" y2="190" stroke="#334155" stroke-width="2.2"/>`;
        inner += `<path d="M78,45 Q240,45 360,190" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="6,4"/>`;
        inner += `<line x1="78" y1="45" x2="148" y2="45" stroke="#dc2626" stroke-width="2.4" marker-end="url(#solArrRed)"/>`;
        inner += `<circle cx="78" cy="45" r="5" fill="#1d4ed8"/>`;
        // Mid point decomposition vx, vy
        inner += `<line x1="230" y1="90" x2="290" y2="90" stroke="#059669" stroke-width="2" marker-end="url(#solArrGreen)"/>`;
        inner += `<line x1="230" y1="90" x2="230" y2="142" stroke="#d97706" stroke-width="2" marker-end="url(#solArrAmber)"/>`;
        inner += `<line x1="230" y1="90" x2="290" y2="142" stroke="#2563eb" stroke-width="2.2" marker-end="url(#solArrBlue)"/>`;
        inner += `<text x="115" y="34" font-size="11.5" font-weight="800" fill="#dc2626">v₀ (ngang)</text>`;
        inner += `<text x="295" y="94" font-size="11" font-weight="700" fill="#059669">vₓ = v₀ (đều)</text>`;
        inner += `<text x="165" y="135" font-size="11" font-weight="700" fill="#b45309">vᵧ = gt</text>`;
        inner += `<text x="292" y="148" font-size="11" font-weight="800" fill="#1d4ed8">v = √(vₓ² + vᵧ²)</text>`;
        inner += `<text x="20" y="122" font-size="11.5" font-weight="800">h</text>`;
        inner += `<text x="215" y="210" font-size="11.5" font-weight="800" fill="#0f172a">Tầm xa L = v₀·√(2h/g) • Thời gian chạm đất t = √(2h/g)</text>`;
      } else {
        inner += `<line x1="40" y1="186" x2="430" y2="186" stroke="#334155" stroke-width="2.2"/>`;
        inner += `<path d="M75,186 Q240,20 405,186" fill="none" stroke="#2563eb" stroke-width="2.6"/>`;
        inner += `<line x1="75" y1="186" x2="145" y2="112" stroke="#dc2626" stroke-width="2.4" marker-end="url(#solArrRed)"/>`;
        inner += `<circle cx="240" cy="103" r="4.5" fill="#d97706"/>`;
        inner += `<line x1="240" y1="103" x2="305" y2="103" stroke="#059669" stroke-width="2.2" marker-end="url(#solArrGreen)"/>`;
        inner += `<text x="240" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Tại đỉnh: vᵧ = 0, v = vₓ = v₀cos α ≠ 0</text>`;
        inner += `<text x="240" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Tầm xa L = (v₀²·sin 2α)/g (Cực đại khi α = 45°; α₁ + α₂ = 90° cho cùng L)</text>`;
      }
      return {
        title: isOblique ? 'Quỹ đạo chuyển động ném xiên (phân tách Ox, Oy)' : 'Quỹ đạo ném ngang (thẳng đều Ox + rơi tự do Oy)',
        caption: 'Chuyển động ném luôn được phân tích thành 2 chuyển động độc lập theo phương ngang Ox và phương thẳng đứng Oy.',
        svg: svgWrap(W, H, inner)
      };
    }

    if (/tổng hợp lực|hai lực đồng quy|hợp lực/.test(low)) {
      const W = 460, H = 220;
      let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
      const O = [100, 175], F1 = [285, 175], F2 = [190, 75], F = [375, 75];
      inner += `<line x1="${O[0]}" y1="${O[1]}" x2="${F1[0]}" y2="${F1[1]}" stroke="#2563eb" stroke-width="2.6" marker-end="url(#solArrBlue)"/>`;
      inner += `<line x1="${O[0]}" y1="${O[1]}" x2="${F2[0]}" y2="${F2[1]}" stroke="#059669" stroke-width="2.6" marker-end="url(#solArrGreen)"/>`;
      inner += `<line x1="${F1[0]}" y1="${F1[1]}" x2="${F[0]}" y2="${F[1]}" stroke="#94a3b8" stroke-dasharray="5,4"/>`;
      inner += `<line x1="${F2[0]}" y1="${F2[1]}" x2="${F[0]}" y2="${F[1]}" stroke="#94a3b8" stroke-dasharray="5,4"/>`;
      inner += `<line x1="${O[0]}" y1="${O[1]}" x2="${F[0]}" y2="${F[1]}" stroke="#dc2626" stroke-width="3" marker-end="url(#solArrRed)"/>`;
      inner += `<text x="190" y="193" font-size="12" font-weight="800" fill="#2563eb">F₁</text>`;
      inner += `<text x="128" y="118" font-size="12" font-weight="800" fill="#059669">F₂</text>`;
      inner += `<text x="275" y="112" font-size="12.5" font-weight="800" fill="#dc2626">F = F₁ + F₂</text>`;
      inner += `<text x="148" y="160" font-size="11.5" font-weight="700" fill="#b45309">α</text>`;
      inner += `<text x="230" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">F² = F₁² + F₂² + 2F₁F₂ cos α • |F₁ − F₂| ≤ F ≤ F₁ + F₂</text>`;
      return {
        title: 'Quy tắc hình bình hành tổng hợp lực đồng quy',
        caption: 'Hợp lực $\\vec{F}$ là đường chéo xuất phát từ điểm đồng quy $O$; độ lớn nằm trong đoạn $[|F_1 - F_2|; F_1 + F_2]$.',
        svg: svgWrap(W, H, inner)
      };
    }

    if (/mặt phẳng nghiêng/.test(low)) return drawInclinedPlaneDiagram(fullText);

    if (/định luật iii|tương tác|phản lực|cùng phương ngược chiều/.test(low) && /vật/.test(low)) {
      const W = 460, H = 175;
      let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
      inner += `<circle cx="155" cy="82" r="28" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>`;
      inner += `<circle cx="305" cy="82" r="28" fill="#dcfce7" stroke="#059669" stroke-width="2.2"/>`;
      inner += `<text x="155" y="87" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">Vật A</text>`;
      inner += `<text x="305" y="87" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">Vật B</text>`;
      inner += `<line x1="155" y1="82" x2="82" y2="82" stroke="#dc2626" stroke-width="2.6" marker-end="url(#solArrRed)"/>`;
      inner += `<line x1="305" y1="82" x2="378" y2="82" stroke="#2563eb" stroke-width="2.6" marker-end="url(#solArrBlue)"/>`;
      inner += `<text x="95" y="68" font-size="11.5" font-weight="800" fill="#dc2626">F_BA (đặt lên A)</text>`;
      inner += `<text x="315" y="68" font-size="11.5" font-weight="800" fill="#2563eb">F_AB (đặt lên B)</text>`;
      inner += `<text x="230" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">F_AB = −F_BA: Cùng giá, cùng độ lớn, ngược chiều, đặt vào 2 VẬT KHÁC NHAU (không triệt tiêu!)</text>`;
      return {
        title: 'Cặp lực và phản lực (Định luật III Newton)',
        caption: 'Hai lực trực đối cân bằng đặt lên CÙNG một vật; còn cặp lực–phản lực đặt vào HAI vật khác nhau nên KHÔNG cân bằng nhau.',
        svg: svgWrap(W, H, inner)
      };
    }

    if (/rơi tự do|thả rơi/i.test(low)) return drawFreeFallDiagram(fullText);

    if (/đồ thị/.test(low) || /biến đổi đều|nhanh dần|chậm dần|gia tốc/.test(low)) {
      return drawPhysicsVTGraph(fullText);
    }

    return null;
  }

  function drawInclinedPlaneDiagram() {
    const W = 460, H = 225;
    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    inner += `<polygon points="65,185 385,185 385,68" fill="rgba(148,163,184,0.16)" stroke="#475569" stroke-width="2"/>`;
    // Block tilted along slope atan2(-117, 320) ≈ -20°
    inner += `<g transform="translate(230,118) rotate(-20)">`;
    inner += `<rect x="-24" y="-22" width="48" height="22" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>`;
    inner += `<line x1="0" y1="-11" x2="0" y2="-75" stroke="#059669" stroke-width="2.4" marker-end="url(#solArrGreen)"/>`;
    inner += `<text x="8" y="-65" font-size="12" font-weight="800" fill="#059669">N</text>`;
    inner += `<line x1="0" y1="-11" x2="62" y2="-11" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4,3"/>`;
    inner += `<text x="45" y="-17" font-size="11" font-weight="800" fill="#7c3aed">T / Ox</text>`;
    inner += `</g>`;
    // Gravity straight down from center ~(230, 108)
    inner += `<line x1="226" y1="108" x2="226" y2="178" stroke="#dc2626" stroke-width="2.5" marker-end="url(#solArrRed)"/>`;
    inner += `<text x="234" y="172" font-size="12" font-weight="800" fill="#dc2626">P = mg</text>`;
    inner += `<text x="115" y="178" font-size="11.5" font-weight="800" fill="#b45309">α</text>`;
    inner += `<text x="16" y="212" font-size="11" font-weight="700" fill="#0f172a">Chiếu trọng lực P lên mặt nghiêng: Pₓ = P·sin α (kéo trượt) • Pᵧ = P·cos α ⇒ N = P·cos α</text>`;
    return {
      title: 'Phân tích lực trên mặt phẳng nghiêng góc α',
      caption: 'Chọn trục $Ox$ song song mặt phẳng nghiêng và $Oy$ vuông góc mặt phẳng nghiêng để tách trọng lực $\\vec{P}$ thành $P_x$ và $P_y$.',
      svg: svgWrap(W, H, inner)
    };
  }

  function drawEnglishDiagram(qText, solText) {
    const combined = (qText + ' ' + solText).toLowerCase();
    if (/quá khứ tiếp diễn|while|when|song song|xen vào|xen ngang|all yesterday/.test(combined)) {
      const W = 500, H = 165;
      const isParallel = /song song/.test(combined);
      let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
      inner += `<line x1="30" y1="100" x2="465" y2="100" stroke="#64748b" stroke-width="2" marker-end="url(#solArrAxis)"/>`;
      inner += `<text x="35" y="122" font-size="11" font-weight="700" fill="#64748b">Quá khứ (Past)</text>`;
      inner += `<text x="395" y="122" font-size="11" font-weight="700" fill="#64748b">Hiện tại (Now)</text>`;
      inner += `<line x1="415" y1="88" x2="415" y2="112" stroke="#334155" stroke-width="2"/>`;
      // Continuous wave
      inner += `<path d="M65,68 Q90,52 115,68 T165,68 T215,68 T265,68" fill="none" stroke="#2563eb" stroke-width="3"/>`;
      inner += `<text x="165" y="45" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">Hành động đang kéo dài: was/were + V-ing</text>`;
      if (isParallel) {
        inner += `<path d="M65,88 Q90,74 115,88 T165,88 T215,88 T265,88" fill="none" stroke="#059669" stroke-width="2.6"/>`;
        inner += `<text x="175" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">2 hành động diễn ra SONG SONG cùng lúc → Cả 2 chia Quá khứ tiếp diễn</text>`;
      } else {
        inner += `<circle cx="170" cy="100" r="6" fill="#dc2626"/><line x1="170" y1="54" x2="170" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>`;
        inner += `<text x="230" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">Hành động ngắn XEN VÀO tại một thời điểm → Chia Quá khứ đơn (V2/V-ed)</text>`;
      }
      return {
        title: 'Sơ đồ trục thời gian phối hợp thì Quá khứ (Past Timeline)',
        caption: 'Phân biệt hành động nền đang diễn ra (Quá khứ tiếp diễn) với hành động ngắn cắt ngang hoặc xảy ra song song.',
        svg: svgWrap(W, H, inner)
      };
    }

    if (/trật tự|arrangement|meaningful (conversation|paragraph|exchange|letter)/i.test(combined)) {
      const W = 500, H = 155;
      let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
      const boxes = [
        [18, '#eff6ff', '#2563eb', '1. MỞ CHỦ ĐỀ', 'Lời chào / Câu chủ đề'],
        [176, '#ecfdf5', '#059669', '2. TRIỂN KHAI', 'Firstly / Khai triển ý'],
        [334, '#fffbeb', '#d97706', '3. KẾT THÚC', 'Kết quả / Cảm ơn']
      ];
      boxes.forEach(([bx, bg, st, t1, t2], idx) => {
        inner += `<rect x="${bx}" y="30" width="144" height="72" rx="10" fill="${bg}" stroke="${st}" stroke-width="1.8"/>`;
        inner += `<text x="${bx + 72}" y="58" text-anchor="middle" font-size="11.5" font-weight="800" fill="${st}">${t1}</text>`;
        inner += `<text x="${bx + 72}" y="80" text-anchor="middle" font-size="10.8" fill="#1e293b">${t2}</text>`;
        if (idx < 2) inner += `<line x1="${bx + 144}" y1="66" x2="${bx + 176}" y2="66" stroke="#64748b" stroke-width="2" marker-end="url(#solArrAxis)"/>`;
      });
      inner += `<text x="250" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Mẹo nối câu: Từ nối (However/Therefore) &amp; Đại từ (They/This) luôn đứng SAU danh từ gốc!</text>`;
      return {
        title: 'Sơ đồ mạch liên kết khi sắp xếp hội thoại / đoạn văn',
        caption: 'Đặt câu mở không phụ thuộc vào câu trước lên đầu, sau đó ghép cặp Hỏi–Đáp hoặc Nguyên nhân–Kết quả.',
        svg: svgWrap(W, H, inner)
      };
    }
    return null;
  }

  function drawLiteratureMindmap(qMeta) {
    const W = 500, H = 195;
    const isPoem = qMeta && qMeta.part === 'part1';
    let inner = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="var(--sol-diag-bg, #ffffff)"/>`;
    inner += `<rect x="18" y="34" width="128" height="106" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>`;
    inner += `<rect x="176" y="20" width="160" height="134" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>`;
    inner += `<rect x="366" y="34" width="116" height="106" rx="12" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.8"/>`;
    inner += `<line x1="146" y1="87" x2="176" y2="87" stroke="#64748b" stroke-width="2" marker-end="url(#solArrAxis)"/>`;
    inner += `<line x1="336" y1="87" x2="366" y2="87" stroke="#64748b" stroke-width="2" marker-end="url(#solArrAxis)"/>`;

    inner += `<text x="82" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">1. MỞ ĐOẠN</text>`;
    inner += `<text x="82" y="80" text-anchor="middle" font-size="10.8" fill="#1e293b">${isPoem ? 'Giới thiệu tác giả,' : 'Giới thiệu vấn đề'}</text>`;
    inner += `<text x="82" y="98" text-anchor="middle" font-size="10.8" fill="#1e293b">${isPoem ? 'tác phẩm & đoạn thơ' : 'nghị luận trọng tâm'}</text>`;
    inner += `<text x="82" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">(1–2 câu mở)</text>`;

    inner += `<text x="256" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">2. THÂN ĐOẠN</text>`;
    inner += `<text x="256" y="65" text-anchor="middle" font-size="10.8" fill="#0f172a">${isPoem ? '• Phân tích tín hiệu nghệ thuật' : '• Giải thích bản chất vấn đề'}</text>`;
    inner += `<text x="256" y="86" text-anchor="middle" font-size="10.8" fill="#0f172a">${isPoem ? '  (từ láy, ẩn dụ, nhịp thơ...)' : '• Bàn luận ý nghĩa / tác hại'}</text>`;
    inner += `<text x="256" y="107" text-anchor="middle" font-size="10.8" fill="#0f172a">${isPoem ? '• Làm rõ nội dung & tâm trạng' : '• Nêu 1–2 dẫn chứng tiêu biểu'}</text>`;
    inner += `<text x="256" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">(Trọng tâm 2.5 điểm)</text>`;

    inner += `<text x="424" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#be123c">3. KẾT ĐOẠN</text>`;
    inner += `<text x="424" y="82" text-anchor="middle" font-size="10.8" fill="#1e293b">Đánh giá giá trị</text>`;
    inner += `<text x="424" y="100" text-anchor="middle" font-size="10.8" fill="#1e293b">&amp; bài học liên hệ</text>`;
    inner += `<text x="424" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e11d48">(Viết liền 1 đoạn)</text>`;

    inner += `<text x="250" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Lưu ý hình thức: KHÔNG xuống dòng giữa đoạn (~150 chữ), cân đối 3 phần rõ mạch.</text>`;
    return {
      title: 'Sơ đồ cấu trúc triển khai đoạn văn 150 chữ (5.0 điểm)',
      caption: 'Giúp học sinh giữ đúng hình thức đoạn văn hoàn chỉnh, không sót ý và đạt đủ điểm cấu trúc.',
      svg: svgWrap(W, H, inner)
    };
  }

  function generateForQuestion(qMeta, rawItem) {
    const subj = (qMeta && qMeta.subject) || 'math';
    const qRaw = String((rawItem && (rawItem.question || rawItem.prompt)) || (qMeta && qMeta.question_html) || '');
    const sRaw = String((rawItem && (rawItem.solution || rawItem.sampleParagraph)) || '');
    const stText = Array.isArray(rawItem && rawItem.statements)
      ? rawItem.statements.map(st => `${st.text || ''} ${st.solution || ''}`).join(' ')
      : '';
    const hasExistingImg = /<img\b|<svg\b/i.test(qRaw);
    const fullText = stripTags(qRaw + ' ' + stText + ' ' + sRaw);

    try {
      if (subj === 'math') {
        const pts = extractNamedPoints(fullText);
        if (/tối ưu|miền nghiệm|bất phương trình bậc nhất hai ẩn/i.test(fullText) && pts.length >= 3) {
          return drawLinearOptimizationRegion(pts, fullText);
        }
        if (/biểu đồ ven|không thích môn nào|thích cả hai/i.test(fullText)) {
          return drawVennDiagram(fullText);
        }
        if (/khoảng|đoạn|tập hợp|c_?\{\\mathbb\{r\}\}|giao|hợp|tham số/i.test((qMeta.topic || '') + ' ' + fullText)) {
          const nl = drawNumberLineSets(fullText);
          if (nl) return nl;
        }
        if (/trung vị|tứ phân vị|phương sai|độ lệch chuẩn|trung bình|ngoại lệ/i.test((qMeta.topic || '') + ' ' + fullText)) {
          const sb = drawStatsBoxplotDiagram(fullText);
          if (sb) return sb;
        }
        const vecs = extractNamedVectors(qRaw + ' ' + stText + ' ' + sRaw);
        if (vecs.length >= 1) {
          return drawOxyVectorsDiagram(vecs);
        }
        if (/tọa độ|oxy/i.test((qMeta.topic || '') + ' ' + fullText) && pts.length >= 2) {
          return drawOxyCoordinates(pts, fullText);
        }
        if (/mệnh đề phủ định|phủ định của mệnh đề/i.test(fullText)) {
          return drawLogicQuantifierFigure(fullText);
        }
        if (/giá trị lượng giác|bù nhau|phụ nhau|sin.*cos/i.test((qMeta.topic || '') + ' ' + fullText) && !hasExistingImg) {
          return drawUnitCircleTrig(fullText);
        }
        if (!hasExistingImg) {
          const geo = drawGeometryPolyFigure(fullText);
          if (geo) return geo;
          const vchain = drawVectorChainDiagram(fullText);
          if (vchain) return vchain;
        }
        if (pts.length >= 2 && !hasExistingImg) {
          return drawOxyCoordinates(pts, fullText);
        }
        return null;
      }

      if (subj === 'physics') {
        const d = drawPhysicsDiagram(fullText, hasExistingImg);
        if (d) return d;
        if (!hasExistingImg && /<svg[\s\S]*?<\/svg>/i.test(sRaw)) {
          const mSvg = sRaw.match(/<svg[\s\S]*?<\/svg>/i);
          if (mSvg) {
            return {
              title: 'Hình vẽ / Đồ thị minh họa từ lời giải chuẩn',
              caption: 'Sơ đồ hình học giúp đối chiếu trực quan các đại lượng vận tốc, quãng đường và thời gian.',
              svg: mSvg[0]
            };
          }
        }
        return null;
      }

      if (subj === 'english') {
        return drawEnglishDiagram(stripTags(qRaw), stripTags(sRaw));
      }

      if (subj === 'literature') {
        return drawLiteratureMindmap(qMeta);
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  root.SolutionDiagrams = {
    generateForQuestion
  };
})(typeof window !== 'undefined' ? window : globalThis);
