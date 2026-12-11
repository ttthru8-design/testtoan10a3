/**
 * EduStudio 10 — Subject-Adaptive Solution Renderer
 * Supports Mathematics (C1), Physics (C2), English (C3), Literature (C4),
 * KaTeX rendering, collapsible reasoning steps, and action controls (D3).
 */
(function (root) {
  'use strict';

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escPreservingEntities(v) {
    return String(v == null ? '' : v)
      .replace(/&(?!([a-zA-Z]{2,10}|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeMathSegments(raw) {
    const s = String(raw || '');
    if (!s.includes('$') && !s.includes('\\(') && !s.includes('\\[')) {
      return s.replace(/(<span\b[^>]*class="edu-curr"[^>]*>&#36;<\/span>)|&#36;/g, (m, keep) => keep || '<span class="edu-curr">&#36;</span>');
    }
    let out = '';
    let i = 0;
    let inMath = false;
    let delim = '';
    while (i < s.length) {
      if (s[i] === '\\' && i + 1 < s.length && !inMath) {
        if (s[i + 1] === '(') { inMath = true; delim = '\\)'; out += '\\('; i += 2; continue; }
        if (s[i + 1] === '[') { inMath = true; delim = '\\]'; out += '\\['; i += 2; continue; }
        out += s[i] + s[i + 1]; i += 2; continue;
      }
      if (!inMath) {
        if (s[i] === '$' && s[i + 1] === '$') { inMath = true; delim = '$$'; out += '$$'; i += 2; continue; }
        if (s[i] === '$') { inMath = true; delim = '$'; out += '$'; i += 1; continue; }
        if (s.startsWith('<span class="edu-curr">&#36;</span>', i)) {
          out += '<span class="edu-curr">&#36;</span>';
          i += '<span class="edu-curr">&#36;</span>'.length;
          continue;
        }
        if (s.startsWith('&#36;', i)) { out += '<span class="edu-curr">&#36;</span>'; i += 5; continue; }
        out += s[i]; i += 1;
      } else {
        if (delim === '\\)' && s[i] === '\\' && s[i + 1] === ')') { inMath = false; delim = ''; out += '\\)'; i += 2; continue; }
        if (delim === '\\]' && s[i] === '\\' && s[i + 1] === ']') { inMath = false; delim = ''; out += '\\]'; i += 2; continue; }
        if (delim === '$$' && s[i] === '$' && s[i + 1] === '$') { inMath = false; delim = ''; out += '$$'; i += 2; continue; }
        if (delim === '$' && s[i] === '$' && s[i - 1] !== '\\') { inMath = false; delim = ''; out += '$'; i += 1; continue; }
        if (s.startsWith('&lt;', i)) {
          const next = s[i + 4] || '';
          out += '\\lt' + (/[a-zA-Z0-9\\]/.test(next) ? ' ' : '');
          i += 4; continue;
        }
        if (s.startsWith('&gt;', i)) {
          const next = s[i + 4] || '';
          out += '\\gt' + (/[a-zA-Z0-9\\]/.test(next) ? ' ' : '');
          i += 4; continue;
        }
        if (s[i] === '<') {
          const next = s[i + 1] || '';
          out += '\\lt' + (/[a-zA-Z0-9\\]/.test(next) ? ' ' : '');
          i += 1; continue;
        }
        if (s[i] === '>') {
          const next = s[i + 1] || '';
          out += '\\gt' + (/[a-zA-Z0-9\\]/.test(next) ? ' ' : '');
          i += 1; continue;
        }
        out += s[i]; i += 1;
      }
    }
    return out;
  }

  function formatRichHtml(rawHtml) {
    let s = String(rawHtml || '');
    s = normalizeMathSegments(s);
    // Preserve valid HTML structure from banks while normalizing line breaks in plain entries without double-escaping entities
    if (!/<(div|p|span|ul|ol|li|table|thead|tbody|tr|th|td|figure|figcaption|img|a|code|pre|br|b|i|strong|em|u|sub|sup|small|blockquote|h[1-6])\b/i.test(s)) {
      s = escPreservingEntities(s).replace(/\r?\n/g, '<br>');
    }
    return s;
  }

  function sanitizeExcerpt(raw) {
    let s = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!s) return '';
    // Count unescaped $ delimiters left-to-right; if truncated mid-formula (odd count), trim before the orphaned opening $
    let i = 0;
    let openStart = -1;
    let openDelim = '';
    while (i < s.length) {
      if (s[i] === '\\' && i + 1 < s.length) { i += 2; continue; }
      if (s[i] === '$') {
        const isDisp = s[i + 1] === '$';
        const d = isDisp ? '$$' : '$';
        if (openStart === -1) {
          openStart = i; openDelim = d;
        } else if (openDelim === d) {
          openStart = -1; openDelim = '';
        }
        i += d.length;
        continue;
      }
      i++;
    }
    if (openStart !== -1 && !/^\$\d/.test(s.slice(openStart))) {
      s = s.slice(0, openStart).replace(/[\s,;:.]+$/, '') + '…';
    }
    return s;
  }

  function formatExcerptHtml(raw) {
    return formatRichHtml(sanitizeExcerpt(raw));
  }

  function renderMathInto(container) {
    if (!container || typeof root.renderMathInElement !== 'function') return;
    try {
      root.renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (e) {}
  }

  function subjectInfo(subj) {
    switch (subj) {
      case 'math': return { label: 'Toán học 10', badge: 'Toán 10', cls: 'sol-tag' };
      case 'physics': return { label: 'Vật lí 10', badge: 'Vật lí 10', cls: 'sol-tag sol-tag--gold' };
      case 'english': return { label: 'Tiếng Anh 10', badge: 'Tiếng Anh 10', cls: 'sol-tag sol-tag--emerald' };
      case 'literature': return { label: 'Ngữ văn 10', badge: 'Ngữ văn 10', cls: 'sol-tag sol-tag--rose' };
      default: return { label: subj || 'Môn học', badge: subj || 'Edu', cls: 'sol-tag' };
    }
  }

  function partLabel(subj, part) {
    if (subj === 'literature') return part === 'part1' ? 'Câu 1: Đoạn thơ' : 'Câu 2: Nghị luận XH';
    if (part === 'part1') return 'Phần I • Trắc nghiệm';
    if (part === 'part2') return 'Phần II • Đúng / Sai';
    if (part === 'part3') return 'Phần III • Trả lời ngắn';
    if (part === 'part4') return 'Phần IV • Tự luận';
    return part || '';
  }

  /**
   * Builds structured presentation strictly from authentic question data & optional CMS content
   * (never fabricates unverified formulas or invented answers).
   */
  function normalizeSolutionModel(qMeta, rawItem, dbContent, auxData) {
    const subj = qMeta.subject || 'math';
    const c = dbContent || {};
    const item = rawItem || {};

    let derivedAnswer = c.answer || '';
    if (!derivedAnswer && item) {
      if (item.answer != null && item.answer !== '') {
        derivedAnswer = String(item.answer);
        if (Array.isArray(item.accepted) && item.accepted.length > 1) {
          derivedAnswer += ' (Chấp nhận: ' + item.accepted.join(' | ') + ')';
        }
      } else if (Array.isArray(item.statements)) {
        derivedAnswer = item.statements
          .map(st => `${st.id || ''}: ${st.answer ? 'Đúng' : 'Sai'}`)
          .join(' • ');
      } else if (subj === 'literature') {
        derivedAnswer = 'Chấm theo rubric 5.0 điểm (Hình thức 0.5 • Trọng tâm 0.5 • Nội dung 2.5 • Diễn đạt 1.0 • Sáng tạo 0.5)';
      }
    }

    const questionHtml = qMeta.question_html || item.question || item.prompt || qMeta.excerpt || '';
    const options = Array.isArray(item.options) ? item.options : null;
    const statements = Array.isArray(item.statements) ? item.statements : null;
    const detailed = c.detailed_solution || item.solution || item.sampleParagraph || '';

    const ped = (root.SolutionPedagogy && typeof root.SolutionPedagogy.enrichModel === 'function')
      ? root.SolutionPedagogy.enrichModel(qMeta, item, c, auxData)
      : {};

    return {
      subject: subj,
      resolvedTopic: ped.resolvedTopic || qMeta.topic || '--',
      questionHtml,
      options,
      statements,
      poem: item.poem || '',
      work: item.work || '',
      author: item.author || '',
      keyArts: Array.isArray(item.keyArts) ? item.keyArts : [],
      keyMeanings: Array.isArray(item.keyMeanings) ? item.keyMeanings : [],
      keyIdeas: Array.isArray(item.keyIdeas) ? item.keyIdeas : [],
      suggestedEvidences: Array.isArray(item.suggestedEvidences) ? item.suggestedEvidences : [],
      answer: derivedAnswer,
      analysis: c.analysis || ped.analysis || '',
      knowledge: Object.keys(c.knowledge || {}).length ? c.knowledge : (ped.knowledge || {}),
      reasoningSteps: (Array.isArray(c.reasoning_steps) && c.reasoning_steps.length) ? c.reasoning_steps : (ped.reasoning_steps || []),
      detailedSolution: detailed,
      hasCustomDetailed: Boolean(c.detailed_solution),
      alternativeMethods: (Array.isArray(c.alternative_methods) && c.alternative_methods.length) ? c.alternative_methods : (ped.alternative_methods || []),
      wrongOptions: (Array.isArray(c.wrong_options) && c.wrong_options.length) ? c.wrong_options : (ped.wrong_options || []),
      commonMistakes: (Array.isArray(c.common_mistakes) && c.common_mistakes.length) ? c.common_mistakes : (ped.common_mistakes || []),
      takeaway: c.takeaway || ped.takeaway || '',
      casioGuide: c.casio_guide || ped.casio_guide || null,
      engMeta: c.eng_meta || ped.eng_meta || null,
      litMeta: c.lit_meta || ped.lit_meta || null,
      diagram: ped.diagram || null,
      reviewStatus: c.review_status || 'published',
      version: c.version || 1
    };
  }

  function renderDiagramBox(diagram) {
    if (!diagram || !diagram.svg) return '';
    return `
      <figure class="sol-diagram-box">
        <div class="sol-diagram-head">
          <span>📐 Hình vẽ &amp; Sơ đồ trực quan minh họa</span>
          <span class="sol-tag">${esc(diagram.title || 'Minh họa trực quan')}</span>
        </div>
        <div class="sol-diagram-stage">${diagram.svg}</div>
        ${diagram.caption ? `<figcaption class="sol-diagram-caption">${formatRichHtml(diagram.caption)}</figcaption>` : ''}
      </figure>
    `;
  }

  function renderSection(title, bodyHtml, openByDefault) {
    if (!bodyHtml) return '';
    return `
      <section class="sol-section">
        <div class="sol-section-head"><span>${esc(title)}</span></div>
        <div class="sol-section-body">${bodyHtml}</div>
      </section>
    `;
  }

  function renderStepAccordions(steps) {
    if (!Array.isArray(steps) || !steps.length) return '';
    return steps.map((st, idx) => {
      const heading = typeof st === 'string' ? `Bước ${idx + 1}` : (st.title || `Bước ${idx + 1}`);
      const content = typeof st === 'string' ? st : (st.detail || st.content || '');
      const whyText = (typeof st === 'object') ? (st.reason || st.why || '') : '';
      const why = whyText
        ? `<div class="sol-step-why"><b>💡 Tại sao lại làm như vậy?</b> ${formatRichHtml(whyText)}</div>`
        : '';
      return `
        <details class="sol-step" open>
          <summary>${esc(heading)} ▾</summary>
          <div class="sol-step-body">${formatRichHtml(content)}${why}</div>
        </details>
      `;
    }).join('');
  }

  function renderOptionsHtml(model) {
    if (model.options && model.options.length) {
      return '<div style="margin-top:10px;display:grid;gap:6px">' + model.options.map(opt =>
        `<div style="padding:8px 12px;border:1px solid var(--sol-line);border-radius:10px;background:var(--sol-card)">${formatRichHtml(opt)}</div>`
      ).join('') + '</div>';
    }
    if (model.statements && model.statements.length) {
      return '<div style="margin-top:10px;display:grid;gap:6px">' + model.statements.map(st =>
        `<div style="padding:8px 12px;border:1px solid var(--sol-line);border-radius:10px;background:var(--sol-card)"><b>${esc(st.id)})</b> ${formatRichHtml(st.text)}</div>`
      ).join('') + '</div>';
    }
    return '';
  }

  function renderSubjectSpecificSections(qMeta, model) {
    const k = model.knowledge || {};
    const subj = model.subject;
    const blocks = [];
    const stepsHtml = renderStepAccordions(model.reasoningSteps);
    const diagHtml = renderDiagramBox(model.diagram);

    if (subj === 'math') {
      if (model.analysis) blocks.push(renderSection('1. Phân tích yêu cầu đề bài', formatRichHtml(model.analysis)));
      if (diagHtml) blocks.push(diagHtml);
      if (k.foundation || k.conditions || k.pattern || k.idea) {
        let knHtml = '';
        if (k.foundation) knHtml += `<div><b>Kiến thức nền:</b> ${formatRichHtml(k.foundation)}</div>`;
        if (k.conditions) knHtml += `<div style="margin-top:6px"><b>Điều kiện &amp; Giả thiết:</b> ${formatRichHtml(k.conditions)}</div>`;
        if (k.pattern) knHtml += `<div style="margin-top:6px"><b>Nhận dạng dạng bài:</b> ${formatRichHtml(k.pattern)}</div>`;
        if (k.idea) knHtml += `<div style="margin-top:6px"><b>Ý tưởng giải:</b> ${formatRichHtml(k.idea)}</div>`;
        blocks.push(renderSection('2. Kiến thức nền, Điều kiện & Định hướng giải', knHtml));
      }
      const solBody = stepsHtml + ((!stepsHtml || model.hasCustomDetailed) && model.detailedSolution ? `<div>${formatRichHtml(model.detailedSolution)}</div>` : '');
      blocks.push(renderSection('3. Lời giải chi tiết từng bước & Giải thích lý do', solBody || '<i>Chưa có lời giải biên tập cho câu hỏi này.</i>'));
    } else if (subj === 'physics') {
      if (model.analysis) blocks.push(renderSection('1. Phân tích hiện tượng vật lí', formatRichHtml(model.analysis)));
      if (diagHtml) blocks.push(diagHtml);
      if (k.given || k.model || k.frame || k.lawBasis || k.sanityCheck) {
        let phHtml = '';
        if (k.given) phHtml += `<div><b>Dữ kiện &amp; Quy đổi đơn vị SI:</b><br>${formatRichHtml(k.given)}</div>`;
        if (k.model) phHtml += `<div style="margin-top:6px"><b>Mô hình vật lí:</b> ${formatRichHtml(k.model)}</div>`;
        if (k.frame) phHtml += `<div style="margin-top:6px"><b>Hệ quy chiếu &amp; Chiều dương:</b> ${formatRichHtml(k.frame)}</div>`;
        if (k.lawBasis) phHtml += `<div style="margin-top:6px"><b>Cơ sở chọn định luật / công thức:</b> ${formatRichHtml(k.lawBasis)}</div>`;
        if (k.sanityCheck) phHtml += `<div style="margin-top:6px"><b>Kiểm tra tính hợp lí &amp; đơn vị:</b> ${formatRichHtml(k.sanityCheck)}</div>`;
        blocks.push(renderSection('2. Mô hình hóa, Hệ quy chiếu & Định luật áp dụng', phHtml));
      }
      const solBody = stepsHtml + ((!stepsHtml || model.hasCustomDetailed) && model.detailedSolution ? `<div>${formatRichHtml(model.detailedSolution)}</div>` : '');
      blocks.push(renderSection('3. Thiết lập phương trình, Biến đổi & Thay số chi tiết', solBody || '<i>Chưa có lời giải chi tiết.</i>'));
    } else if (subj === 'english') {
      if (diagHtml) blocks.push(diagHtml);
      if (k.translation) blocks.push(renderSection('1. Ngữ cảnh & Dịch nghĩa câu hỏi', formatRichHtml(k.translation)));
      if (k.vocabulary || k.grammar || k.structure) {
        let enHtml = '';
        if (k.vocabulary) enHtml += `<div><b>Từ vựng &amp; Collocation trọng tâm:</b> ${formatRichHtml(k.vocabulary)}</div>`;
        if (k.grammar) enHtml += `<div style="margin-top:6px"><b>Điểm ngữ pháp áp dụng:</b> ${formatRichHtml(k.grammar)}</div>`;
        if (k.structure) enHtml += `<div style="margin-top:6px"><b>Phân tích cấu trúc &amp; mạch văn:</b> ${formatRichHtml(k.structure)}</div>`;
        blocks.push(renderSection('2. Từ vựng, Ngữ pháp & Cấu trúc cốt lõi', enHtml));
      }
      if (model.engMeta) {
        const em = model.engMeta;
        let engDeepHtml = '';
        if (em.context_excerpt) {
          engDeepHtml += `<div class="sol-eng-context">${formatRichHtml(em.context_excerpt)}</div>`;
        }
        if (em.question_vi) {
          engDeepHtml += `<div class="sol-eng-trans"><b>Dịch nghĩa câu đề / Yêu cầu:</b> ${formatRichHtml(em.question_vi)}</div>`;
        }
        if (Array.isArray(em.options_vi) && em.options_vi.length) {
          engDeepHtml += `<div class="sol-eng-opts-wrap">${em.options_vi.map(o => `
            <div class="sol-eng-opt-row ${o.is_correct ? 'is-correct' : 'is-wrong sol-wrong-item'}">
              <div class="sol-eng-opt-head">
                <span class="sol-eng-opt-badge ${o.is_correct ? 'ok' : 'no'}">${esc(o.label)} • ${o.is_correct ? 'ĐÚNG' : 'SAI'}</span>
                <code>${esc(o.text)}</code>
              </div>
              <div class="sol-eng-opt-gloss"><b>Nghĩa &amp; Từ loại:</b> ${esc(o.gloss_vi)}</div>
              <div class="sol-eng-opt-verdict">${formatRichHtml(o.verdict_vi)}</div>
            </div>
          `).join('')}</div>`;
        }
        if (engDeepHtml) {
          blocks.push(renderSection('2b. Dịch nghĩa đầy đủ & Phân tích 4 lựa chọn A / B / C / D', engDeepHtml));
        }
      }
      if (stepsHtml) {
        blocks.push(renderSection('3. Phân tích từng bước & Suy luận tìm đáp án', stepsHtml));
      } else if (model.detailedSolution) {
        blocks.push(renderSection('3. Giải thích chi tiết Tiếng Anh', formatRichHtml(model.detailedSolution)));
      }
      if (model.analysis && !stepsHtml) blocks.push(renderSection('Giải thích bổ sung', formatRichHtml(model.analysis)));
    } else if (subj === 'literature') {
      if (model.poem) {
        blocks.push(renderSection(`Ngữ liệu (${esc(model.work || 'Tác phẩm')} — ${esc(model.author || 'Tác giả')})`, `<div class="sol-poem-quote">${esc(model.poem)}</div>`));
      }
      if (diagHtml) blocks.push(diagHtml);
      if (model.litMeta && Array.isArray(model.litMeta.line_analysis) && model.litMeta.line_analysis.length) {
        const heading = qMeta.part === 'part1'
          ? 'Giải mã chi tiết từng câu thơ & Từ khóa nghệ thuật'
          : 'Phân tích chiều sâu luận điểm & Phản biện nâng cao';
        blocks.push(renderSection(heading, `<div style="display:grid;gap:8px">${model.litMeta.line_analysis.map(x => `<div class="sol-lit-item">${formatRichHtml(x)}</div>`).join('')}</div>`));
      }
      if (model.keyArts.length || model.keyMeanings.length || model.keyIdeas.length || model.suggestedEvidences.length) {
        let litGuide = '';
        if (model.keyArts.length) {
          litGuide += `<div><b>Nghệ thuật nổi bật:</b><ul>${model.keyArts.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
        }
        if (model.keyMeanings.length) {
          litGuide += `<div style="margin-top:8px"><b>Luận điểm &amp; Nội dung trọng tâm:</b><ul>${model.keyMeanings.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
        }
        if (model.keyIdeas.length) {
          litGuide += `<div style="margin-top:8px"><b>Hệ thống luận điểm đề xuất:</b><ul>${model.keyIdeas.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
        }
        if (model.suggestedEvidences.length) {
          litGuide += `<div style="margin-top:8px"><b>Dẫn chứng tiêu biểu:</b><ul>${model.suggestedEvidences.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
        }
        blocks.push(renderSection('Dàn ý, Luận điểm, Nghệ thuật & Dẫn chứng', litGuide));
      }
      if (model.litMeta && Array.isArray(model.litMeta.rubric) && model.litMeta.rubric.length) {
        blocks.push(renderSection('Thang điểm chuẩn 5.0đ & Câu văn nâng band 8.5–9+', `
          <div><b>Phân bổ thang điểm chấm bài:</b><ul style="margin:6px 0 10px;padding-left:18px">${model.litMeta.rubric.map(r => `<li>${formatRichHtml(r)}</li>`).join('')}</ul></div>
          ${Array.isArray(model.litMeta.upgrade_phrases) && model.litMeta.upgrade_phrases.length ? `<div class="sol-lit-upgrade"><b>Mẫu câu &amp; Diễn đạt đắt giá nâng điểm:</b><ul>${model.litMeta.upgrade_phrases.map(u => `<li>${formatRichHtml(u)}</li>`).join('')}</ul></div>` : ''}
        `));
      }
      if (stepsHtml) blocks.push(renderSection('Quy trình 4 bước viết đoạn văn đạt điểm cao', stepsHtml));
      if (model.analysis) blocks.push(renderSection('Hướng triển khai & Trọng tâm đề', formatRichHtml(model.analysis)));
      if (model.detailedSolution) blocks.push(renderSection('Đoạn văn tham khảo định hướng chuẩn', `<div style="font-family:var(--sol-font-serif);line-height:1.75">${formatRichHtml(model.detailedSolution)}</div>`));
    }

    if (model.casioGuide && model.casioGuide.applicable && (subj === 'math' || subj === 'physics')) {
      const cg = model.casioGuide;
      const casioHtml = `
        <div class="sol-casio-grid">
          <div class="sol-casio-col">
            <div class="sol-casio-badge">CASIO fx-580VN X</div>
            <div class="sol-casio-body">${formatRichHtml(cg.fx580 || '')}</div>
          </div>
          <div class="sol-casio-col sol-casio-col--880">
            <div class="sol-casio-badge sol-casio-badge--880">CASIO fx-880BTG / PLUS</div>
            <div class="sol-casio-body">${formatRichHtml(cg.fx880 || '')}</div>
          </div>
        </div>
        ${cg.verify_tip ? `<div class="sol-casio-tip">💡 <b>Lưu ý kiểm tra kết quả:</b> ${formatRichHtml(cg.verify_tip)}</div>` : ''}
        <div style="margin-top:10px;display:flex;justify-content:flex-end">
          <button type="button" id="solOpenCasioModalBtn" class="sol-btn sol-btn--primary">🧮 Mở Casio 580 / 880 bấm thử ngay</button>
        </div>
      `;
      blocks.push(renderSection('Hướng dẫn bấm Casio fx-580VN X & fx-880BTG kiểm chứng nhanh', casioHtml));
    }

    if (model.wrongOptions.length && subj !== 'english') {
      blocks.push(renderSection('Phân tích & Loại trừ từng phương án sai', model.wrongOptions.map(w => `<div class="sol-wrong-item">${formatRichHtml(w)}</div>`).join('')));
    } else if (model.wrongOptions.length && subj === 'english' && !(model.engMeta && model.engMeta.options_vi && model.engMeta.options_vi.length)) {
      blocks.push(renderSection('Phân tích & Loại trừ từng phương án sai', model.wrongOptions.map(w => `<div class="sol-wrong-item">${formatRichHtml(w)}</div>`).join('')));
    }
    if (model.alternativeMethods.length) {
      blocks.push(renderSection('Phương pháp khác & Mẹo kiểm tra nhanh', '<ol style="margin:0;padding-left:18px">' + model.alternativeMethods.map(m => `<li style="margin-bottom:4px">${formatRichHtml(m)}</li>`).join('') + '</ol>'));
    }
    if (model.commonMistakes.length) {
      blocks.push(renderSection('Lỗi sai thường gặp & Bẫy cần tránh', '<ul style="margin:0;padding-left:18px">' + model.commonMistakes.map(w => `<li style="margin-bottom:4px">${formatRichHtml(w)}</li>`).join('') + '</ul>'));
    }
    if (model.takeaway) {
      blocks.push(renderSection('Kiến thức cốt lõi cần nhớ', `<div class="sol-takeaway-box">${formatRichHtml(model.takeaway)}</div>`));
    }
    return blocks.join('');
  }

  function renderRelatedHtml(qMeta, dbRelations) {
    let rels = Array.isArray(dbRelations) && dbRelations.length ? dbRelations : [];
    if (!rels.length && Array.isArray(root.SOLUTION_MANIFEST)) {
      rels = root.SOLUTION_MANIFEST
        .filter(x => x.id !== qMeta.public_id && x.s === qMeta.subject && x.tp === qMeta.topic)
        .slice(0, 4)
        .map(x => ({ public_id: x.id, topic: x.tp, excerpt: x.ex, relation_type: 'same_topic' }));
    }
    if (!rels.length) return '';
    return `
      <section class="sol-section">
        <div class="sol-section-head"><span>Bài tập cùng dạng / liên quan</span></div>
        <div class="sol-section-body" style="display:grid;gap:8px">
          ${rels.map(r => `
            <a href="?id=${esc(r.public_id)}" data-open-id="${esc(r.public_id)}"
               style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:9px 12px;border:1px solid var(--sol-line);border-radius:10px;text-decoration:none;color:inherit;background:var(--sol-card)">
              <div>
                <span class="sol-id-chip">#${esc(r.public_id)}</span>
                <span class="sol-tag" style="margin-left:6px">${esc(r.topic || 'Cùng chuyên đề')}</span>
                <div style="font-size:12.5px;margin-top:5px;color:var(--sol-muted)">${formatExcerptHtml(r.excerpt || '')}</div>
              </div>
              <span style="font-weight:800;font-size:12px;color:var(--sol-accent);white-space:nowrap">Xem →</span>
            </a>
          `).join('')}
        </div>
      </section>
    `;
  }

  function renderDetailView(container, opts) {
    const qMeta = opts.questionMeta;
    const model = normalizeSolutionModel(qMeta, opts.rawItem, opts.dbContent, opts.auxData);
    const info = subjectInfo(model.subject);
    const bookmarked = opts.isBookmarked;
    const isAdmin = opts.isAdmin;
    const statusBadge = model.reviewStatus !== 'published'
      ? `<span class="sol-tag sol-tag--rose">Trạng thái: ${esc(model.reviewStatus.toUpperCase())} (Xem trước Admin)</span>`
      : `<span class="sol-tag sol-tag--emerald">Đã xuất bản • v${esc(model.version)}</span>`;

    container.innerHTML = `
      <article class="sol-detail-wrap">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid var(--sol-line);padding-bottom:14px">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
            <button type="button" id="solBackToSearchBtn" class="sol-btn">← Quay lại tìm kiếm</button>
            <span class="sol-id-chip" title="Mã định danh 6 chữ số toàn cục">#${esc(qMeta.public_id)}</span>
            <span class="${info.cls}">${esc(info.label)}</span>
            <span class="sol-tag">${esc(partLabel(model.subject, qMeta.part))} • Câu ${esc(qMeta.question_number || 1)}</span>
            ${statusBadge}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <button type="button" id="solCopyIdBtn" data-id="${esc(qMeta.public_id)}" class="sol-btn">📋 Sao chép ID</button>
            <button type="button" id="solCopyLinkBtn" data-id="${esc(qMeta.public_id)}" class="sol-btn">🔗 Sao chép liên kết</button>
            <button type="button" id="solBookmarkBtn" class="sol-btn ${bookmarked ? 'sol-btn--gold' : ''}">${bookmarked ? '★ Đã lưu' : '☆ Đánh dấu'}</button>
            <button type="button" id="solFeedbackBtn" class="sol-btn">⚑ Báo lỗi lời giải</button>
            ${isAdmin ? `<button type="button" id="solEditAdminBtn" data-id="${esc(qMeta.public_id)}" class="sol-btn sol-btn--primary">✏️ Biên tập / Duyệt</button>` : ''}
          </div>
        </div>

        <div style="margin-top:10px;font-size:12px;color:var(--sol-muted)">
          <b>Nguồn đề:</b> ${esc(qMeta.exam_name || ('Mã đề ' + qMeta.exam_code))} • <b>Mã đề:</b> ${esc(qMeta.exam_code)} • <b>Chủ đề:</b> ${esc(model.resolvedTopic || qMeta.topic || '--')} • <b>Mức độ:</b> ${esc(qMeta.difficulty || '--')}
        </div>

        <section class="sol-section sol-question-box">
          <div class="sol-section-head"><span>Đề bài câu hỏi #${esc(qMeta.public_id)}</span></div>
          <div class="sol-section-body">
            <div>${formatRichHtml(model.questionHtml)}</div>
            ${renderOptionsHtml(model)}
          </div>
        </section>

        ${model.answer ? `<div class="sol-answer-banner">✅ Đáp án chuẩn: ${formatRichHtml(model.answer)}</div>` : ''}

        <div class="sol-depth-banner">
          <div>
            <b>🎓 Chế độ Lời giải Chuyên sâu Thư viện</b>
            <span>Bao gồm tóm tắt dữ kiện, phân tích từng bước có giải thích "Tại sao?", loại trừ chi tiết bẫy từng đáp án${model.casioGuide ? ', hướng dẫn bấm Casio 580/880' : ''}${model.diagram ? ' & hình vẽ minh họa' : ''}.</span>
          </div>
          ${model.reasoningSteps.length > 1 ? `<button type="button" id="solToggleStepsBtn" class="sol-btn" style="white-space:nowrap">⊞ Mở toàn bộ từng bước</button>` : ''}
        </div>

        ${renderSubjectSpecificSections(qMeta, model)}
        ${renderRelatedHtml(qMeta, opts.relations)}
      </article>
    `;

    renderMathInto(container);
  }

  root.SolutionRenderer = {
    esc,
    formatRichHtml,
    sanitizeExcerpt,
    formatExcerptHtml,
    subjectInfo,
    partLabel,
    renderMathInto,
    normalizeSolutionModel,
    renderDetailView
  };
})(typeof window !== 'undefined' ? window : globalThis);
