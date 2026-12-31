/**
 * HeliLiveQuiz : hỏi nhanh trong phòng. Một người ra câu, cả phòng bấm A B C D hoặc Đúng / Sai trên máy mình.
 *
 * Câu trả lời chỉ gửi riêng cho người ra câu; công bố thì cả phòng thấy tổng số, không thấy ai chọn gì.
 * Trong lớp học chỉ chủ phòng ra câu được, phòng tự học thì ai cũng được. Không lưu gì ở máy chủ.
 * Tên người gửi lấy từ LiveKit, không tin nội dung gói.
 */
(function () {
  'use strict';
  const { t } = window.HeliLiveText;
  const TOPIC = 'heliora.quiz';
  const MAX = 200;

  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter(Boolean));
    return node;
  }

  class HeliLiveQuiz {
    constructor({ session, root, maker, isHost, onChange, onAsk, onError }) {
      Object.assign(this, { session, root, maker, isHost, onChange, onAsk, onError });
      this.room = null;
      this.now = null; // { id, by, name, q, n, mine, picks, ended, right, tally, small }
      this.drawn = '';
      const $ = id => document.getElementById(id);
      $('closeQuizMaker').onclick = () => maker.close();
      $('quizForm').onsubmit = e => {
        e.preventDefault();
        this.ask($('quizText').value, Number(maker.querySelector('[name=quizKind]:checked').value)).then(() => maker.close(), err => { maker.close(); this.onError(err); });
      };
    }

    get me() { return this.session.room && this.session.room.localParticipant; }
    canAsk(p) { return Boolean(p && this.room) && (this.room.kind !== 'class' || this.isHost(p)); }
    get asker() { return Boolean(this.now && this.me && this.now.by === this.me.identity); }
    names(n) { return n === 2 ? [t('right'), t('wrong')] : ['A', 'B', 'C', 'D']; }

    /** Vừa vào phòng: hỏi xem có câu nào đang mở. Hỏi lại một lần vì gói đầu có thể đi trước khi đường truyền sẵn sàng. */
    start(room) {
      this.room = room;
      this.now = null;
      const ask = () => { if (this.room === room && !this.now && this.session.state === 'connected') this.send({ k: 'sync' }).catch(() => {}); };
      ask();
      setTimeout(ask, 2000);
    }
    stop() { this.room = this.now = null; if (this.maker.open) this.maker.close(); this.render(); }

    open() {
      if (!this.canAsk(this.me)) return;
      if (this.now && !this.now.ended) { this.now.small = false; this.render(); return; }
      document.getElementById('quizForm').reset();
      this.maker.showModal();
    }

    send(m, to) { return this.session.sendData(TOPIC, JSON.stringify(m), { to }); }
    question() { const { id, q, n } = this.now; return { k: 'ask', id, q, n }; }

    async ask(text, n) {
      if (this.now && !this.now.ended) return; // người khác vừa hỏi trước trong lúc mình đang soạn
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      const next = { id, by: this.me.identity, name: '', q: String(text || '').trim().slice(0, MAX), n: n === 2 ? 2 : 4, mine: null, picks: new Map(), ended: false, right: null, tally: null, small: false };
      await this.send({ k: 'ask', id, q: next.q, n: next.n });
      this.now = next;
      this.onChange();
    }
    async pick(v) {
      const quiz = this.now;
      if (!quiz || quiz.ended) return;
      if (this.asker) { quiz.right = quiz.right === v ? null : v; this.onChange(); return; } // người ra câu bấm vào ô để đánh dấu đáp án
      await this.send({ k: 'pick', id: quiz.id, v }, quiz.by);
      if (this.now === quiz && !quiz.ended) { quiz.mine = v; this.onChange(); }
    }
    async reveal() {
      const quiz = this.now;
      const tally = Array(quiz.n).fill(0);
      quiz.picks.forEach(v => { tally[v] += 1; });
      await this.send({ k: 'end', id: quiz.id, right: quiz.right, tally });
      Object.assign(quiz, { ended: true, tally });
      this.onChange();
    }
    async close() {
      const quiz = this.now;
      if (this.asker && this.session.state === 'connected') await this.send({ k: 'x', id: quiz.id });
      if (this.now === quiz) this.now = null;
      this.onChange();
    }

    /** Người vào muộn hoặc vừa nối lại vẫn nhận được câu đang hỏi. */
    greet(p) { if (this.asker && !this.now.ended) this.send(this.question(), p.identity).catch(() => {}); }
    resume() {
      const quiz = this.now;
      if (!quiz || quiz.ended) return;
      if (this.asker) this.send(this.question()).catch(() => {});
      else if (quiz.mine != null) this.send({ k: 'pick', id: quiz.id, v: quiz.mine }, quiz.by).catch(() => {});
    }

    receive(text, p) {
      let m;
      try { m = JSON.parse(text); } catch (e) { return; }
      if (m && m.k === 'sync') return this.greet(p);
      if (!m || typeof m.id !== 'string' || !this.room) return;
      const quiz = this.now;
      const option = (v, n) => Number.isInteger(v) && v >= 0 && v < n;
      if (m.k === 'ask') {
        if (!this.canAsk(p) || (quiz && (quiz.id === m.id || (!quiz.ended && quiz.by !== p.identity)))) return; // mỗi lúc một câu
        const name = p.name || p.identity;
        this.now = { id: m.id.slice(0, 40), by: p.identity, name, q: String(m.q || '').slice(0, MAX), n: m.n === 2 ? 2 : 4, mine: null, picks: new Map(), ended: false, right: null, tally: null, small: false };
        if (this.maker.open) this.maker.close();
        this.onAsk(name, p.identity, this.now.id);
      } else if (!quiz || quiz.id !== m.id) return;
      else if (m.k === 'pick') {
        if (!this.asker || quiz.ended || !option(m.v, quiz.n)) return;
        quiz.picks.set(p.identity, m.v);
      } else if (p.identity !== quiz.by) return;
      else if (m.k === 'end') {
        if (!Array.isArray(m.tally) || m.tally.length !== quiz.n || !m.tally.every(x => Number.isInteger(x) && x >= 0 && x < 1000)) return;
        Object.assign(quiz, { ended: true, small: false, right: option(m.right, quiz.n) ? m.right : null, tally: m.tally });
      } else if (m.k === 'x') this.now = null;
      this.onChange();
    }

    render() {
      const room = this.session.room;
      const quiz = this.now;
      if (quiz && room && this.session.state === 'connected' && !this.asker && !room.remoteParticipants.has(quiz.by)) { this.now = null; return this.render(); } // người hỏi đã rời phòng
      this.root.hidden = !quiz;
      const others = room ? room.remoteParticipants.size : 0;
      const live = this.session.state === 'connected';
      const key = quiz ? JSON.stringify([quiz.id, quiz.mine, [...quiz.picks], quiz.ended, quiz.right, quiz.tally, quiz.small, others, live, window.HeliLiveText.lang]) : '';
      if (key === this.drawn) return;
      this.drawn = key;
      if (!quiz) { this.root.replaceChildren(); return; }
      const held = this.root.contains(document.activeElement) ? document.activeElement.dataset.key : null;
      const asker = this.asker;
      const run = work => () => Promise.resolve(work()).catch(err => this.onError(err));
      const button = (id, label, look, work, off) => { const b = el('button', { type: 'button', className: 'pill small ' + look, textContent: label, onclick: run(work), disabled: Boolean(off) }); b.dataset.key = id; return b; };
      const names = this.names(quiz.n);
      const total = quiz.tally ? quiz.tally.reduce((a, b) => a + b, 0) : 0;

      const options = el('div', { className: 'opts n' + quiz.n }, ...names.map((name, i) => {
        const chosen = asker ? quiz.right === i : quiz.mine === i;
        const b = el('button', { type: 'button', className: 'opt', onclick: run(() => this.pick(i)), disabled: quiz.ended || !live }, el('b', { textContent: name }));
        b.dataset.key = 'o' + i;
        b.setAttribute('aria-pressed', String(chosen));
        if (quiz.ended) {
          b.append(el('span', { textContent: String(quiz.tally[i]) }));
          b.style.setProperty('--p', total ? quiz.tally[i] / total : 0);
          b.classList.toggle('good', quiz.right === i);
          b.setAttribute('aria-label', name + ', ' + quiz.tally[i] + ' ' + t('quizPicked') + (quiz.right === i ? ', ' + t('quizRight') : ''));
          if (asker) { // chỉ người ra câu biết ai chọn gì
            const who = [...quiz.picks].filter(([, v]) => v === i).map(([id]) => { const p = room.remoteParticipants.get(id); return p ? p.name || id : ''; }).filter(Boolean);
            if (who.length) b.append(el('small', { textContent: who.join(', ') }));
          }
        }
        return b;
      }));

      const judged = quiz.right != null && quiz.mine != null;
      const status = quiz.ended
        ? asker || !judged ? total + ' ' + t('quizAnswered') : t(quiz.mine === quiz.right ? 'quizYes' : 'quizNo') + ' ' + names[quiz.right] + '.'
        : asker ? quiz.picks.size + '/' + others + ' ' + t('quizAnswered') + '. ' + t('quizMark') : quiz.mine == null ? t('quizPick') : t('quizSent') + ' ' + names[quiz.mine] + '. ' + t('quizChange');
      const note = el('p', { className: 'hint' + (quiz.ended && !asker && judged ? quiz.mine === quiz.right ? ' good' : ' bad' : ''), textContent: status });
      note.setAttribute('role', 'status');
      const acts = el('div', { className: 'acts' });
      if (asker && !quiz.ended) acts.append(button('end', t('quizReveal'), 'main', () => this.reveal(), !live), button('x', t('quizCancel'), '', () => this.close(), !live));
      else if (asker) acts.append(button('again', t('quizAgain'), 'main', async () => { await this.close(); this.open(); }, !live), button('x', t('close'), '', () => this.close()));
      else if (quiz.ended) acts.append(button('x', t('close'), '', () => this.close()));
      const fold = quiz.ended ? null : button('fold', t(quiz.small ? 'quizShow' : 'quizHide'), 'fold', () => { quiz.small = !quiz.small; this.onChange(); });
      this.root.classList.toggle('small', quiz.small);
      this.root.replaceChildren(
        el('header', {}, el('b', { textContent: asker ? t('quizMine') : quiz.name + ' ' + t('n.quiz') }), fold),
        ...(quiz.small ? [] : [quiz.q ? el('p', { className: 'q', textContent: quiz.q }) : null, options, note, acts.children.length ? acts : null].filter(Boolean)));
      if (held) { const again = this.root.querySelector(`[data-key="${held}"]`); if (again) again.focus(); }
    }
  }

  HeliLiveQuiz.TOPIC = TOPIC;
  window.HeliLiveQuiz = HeliLiveQuiz;
})();
