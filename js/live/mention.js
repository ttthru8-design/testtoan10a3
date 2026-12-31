/**
 * HeliLiveMention : gõ @ trong ô chat để chọn người. resolve(text) trả về mã những người được nhắc tên.
 * Người nhận biết mình được nhắc nhờ gói riêng gửi đúng cho họ, không phải do đoán từ chữ.
 */
(function () {
  'use strict';
  const O = window.HeliLiveOrbit;
  const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
  const short = name => name.trim().split(/\s+/).pop();

  class HeliLiveMention {
    constructor({ input, list, people }) {
      Object.assign(this, { input, list, people });
      this.at = 0;
      this.found = [];
      input.addEventListener('input', () => this.look());
      input.addEventListener('blur', () => setTimeout(() => this.close(), 120));
      input.addEventListener('keydown', e => {
        if (list.hidden) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); this.at = (this.at + (e.key === 'ArrowDown' ? 1 : this.found.length - 1)) % this.found.length; this.draw(); }
        else if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); this.pick(this.found[this.at]); }
        else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.close(); }
      });
    }
    look() {
      const before = this.input.value.slice(0, this.input.selectionStart);
      const m = /(?:^|\s)@([^@]{0,30})$/.exec(before);
      const word = m ? fold(m[1]) : null;
      this.found = m ? this.people().filter(p => { const n = fold(p.name); return n !== word.trim() && (n.startsWith(word) || n.split(/\s+/).some(w => w.startsWith(word))); }).slice(0, 5) : [];
      this.from = m ? before.length - m[1].length : 0;
      this.at = 0;
      this.draw();
    }
    draw() {
      const { list, input, found } = this;
      list.hidden = !found.length;
      input.setAttribute('aria-expanded', String(Boolean(found.length)));
      list.replaceChildren(...found.map((p, i) => {
        const li = document.createElement('li');
        li.id = 'mention-' + i; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', String(i === this.at));
        const face = Object.assign(document.createElement('span'), { className: 'face' });
        face.append(O.body(p.id, p.name));
        li.append(face, Object.assign(document.createElement('b'), { textContent: p.name }));
        li.onpointerdown = e => { e.preventDefault(); this.pick(p); };
        return li;
      }));
      if (found.length) input.setAttribute('aria-activedescendant', 'mention-' + this.at); else input.removeAttribute('aria-activedescendant');
    }
    pick(p) {
      const { input } = this, end = input.selectionStart;
      input.value = input.value.slice(0, this.from) + p.name + ' ' + input.value.slice(end);
      const caret = this.from + p.name.length + 1;
      input.focus(); input.setSelectionRange(caret, caret);
      this.close();
    }
    close() { this.found = []; this.draw(); }

    /** @Họ và tên, hoặc @Tên khi trong phòng chỉ có một người tên như vậy. */
    resolve(text) {
      const people = this.people(), said = ' ' + fold(text) + ' ';
      const hit = name => { const i = said.indexOf('@' + fold(name)); return i >= 0 && !/[a-z0-9]/.test(said[i + 1 + fold(name).length]); };
      const last = people.map(p => fold(short(p.name)));
      return people.filter((p, i) => hit(p.name) || (last.filter(x => x === last[i]).length === 1 && hit(short(p.name)))).map(p => p.id);
    }
  }
  window.HeliLiveMention = HeliLiveMention;
})();
