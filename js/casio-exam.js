/**
 * CASIO fx-580VN X, VẼ HÌNH TOÁN HỌC (2D / 3D) & MATHNOTE STUDIO EXAM INTEGRATION
 * Provides draggable desktop Casio 580X calculator (mobile slide-up drawer),
 * Geometry/Graphing workbench (hinh-hoc.html), and MathNote Scratchpad (mathnote.html) inside #examRoomScreen.
 */
(function () {
  'use strict';

  const BASE_WIDTH = 384;
  const DEFAULT_FRAME_HEIGHT = 680;
  let isOpen = false;
  let isGeoOpen = false;
  let isNoteOpen = false;
  let isFrameLoaded = false;
  let isGeoLoaded = false;
  let isNoteLoaded = false;
  let naturalHeight = DEFAULT_FRAME_HEIGHT;
  let zoomScale = (window.innerHeight < 820 || window.innerWidth < 1280) ? 0.85 : 1;
  let mobileFitMode = true;
  let lastCalcInteractAt = 0;

  function getEls() {
    return {
      dock: document.getElementById('examToolsFloatingDock'),
      win: document.getElementById('casio580Window'),
      dragBar: document.getElementById('casio580DragBar'),
      body: document.getElementById('casio580Body'),
      scaleBox: document.getElementById('casio580ScaleBox'),
      frame: document.getElementById('casio580Frame'),
      headerBtn: document.getElementById('casioHeaderBtn'),
      floatingBtn: document.getElementById('casioFloatingBtn'),
      lobbyBtn: document.getElementById('casioLobbyBtn'),
      zoomBtn: document.getElementById('casioZoomBtn'),
      zoomLabel: document.getElementById('casioZoomLabel'),
      resetPosBtn: document.getElementById('casioResetPosBtn'),
      openGeoFromCalcBtn: document.getElementById('casioOpenGeoBtn'),
      openNoteFromCalcBtn: document.getElementById('casioOpenNoteBtn'),
      closeBtn: document.getElementById('casioCloseBtn'),
      backdrop: document.getElementById('casioMobileBackdrop'),
      geoWin: document.getElementById('geo580Window'),
      geoFrame: document.getElementById('geo580Frame'),
      geoHeaderBtn: document.getElementById('geoHeaderBtn'),
      geoFloatingBtn: document.getElementById('geoFloatingBtn'),
      geoLobbyBtn: document.getElementById('geoLobbyBtn'),
      geoTabBtn: document.getElementById('geoOpenTabBtn'),
      geoCloseBtn: document.getElementById('geoCloseBtn'),
      noteWin: document.getElementById('note580Window'),
      noteFrame: document.getElementById('note580Frame'),
      noteHeaderBtn: document.getElementById('noteHeaderBtn'),
      noteFloatingBtn: document.getElementById('noteFloatingBtn'),
      noteLobbyBtn: document.getElementById('noteLobbyBtn'),
      noteTabBtn: document.getElementById('noteOpenTabBtn'),
      noteCloseBtn: document.getElementById('noteCloseBtn')
    };
  }

  function isMobileLayout() {
    return window.innerWidth <= 560;
  }

  function markInteraction() {
    lastCalcInteractAt = Date.now();
  }

  function handleChildKeydown(e) {
    if (e.altKey && (e.key === 'c' || e.key === 'C')) {
      e.preventDefault();
      toggle();
    } else if (e.altKey && (e.key === 'g' || e.key === 'G')) {
      e.preventDefault();
      toggleGeo();
    } else if (e.altKey && (e.key === 'n' || e.key === 'N')) {
      e.preventDefault();
      toggleNote();
    }
  }

  function handleChildFrameBlur() {
    setTimeout(() => {
      if (!isOpen && !isGeoOpen && !isNoteOpen) return;
      if (document.hasFocus()) return;
      const app = window.OMR_APP;
      if (app && app.state && app.state.currentScreen === 'exam' && !app.state.isSubmitted) {
        window.dispatchEvent(new Event('casio-external-blur'));
      }
    }, 60);
  }

  function ensureFrameLoaded() {
    const { frame } = getEls();
    if (!frame || isFrameLoaded) return;
    frame.src = 'maytinh580/index.html?v=7';
    isFrameLoaded = true;
    frame.addEventListener('load', () => {
      try {
        const win = frame.contentWindow;
        const doc = frame.contentDocument;
        if (win) {
          win.addEventListener('blur', handleChildFrameBlur);
          win.addEventListener('pointerdown', markInteraction);
          win.addEventListener('keydown', handleChildKeydown);
        }
        // Intercept built-in links inside Casio 580X so Vẽ hình / MathNote open cleanly inside the exam room
        if (doc) {
          const geoLink = doc.querySelector('.brand-geo[href*="hinh-hoc"]');
          if (geoLink) {
            geoLink.addEventListener('click', (e) => {
              e.preventDefault();
              openGeo();
            });
          }
          const noteLink = doc.querySelector('.brand-geo[href*="mathnote"]');
          if (noteLink) {
            noteLink.addEventListener('click', (e) => {
              e.preventDefault();
              openNote();
            });
          }
          const syncNaturalHeight = () => {
            const calcEl = doc.querySelector('#calc');
            if (calcEl && calcEl.scrollHeight > 420) {
              const dock = doc.querySelector('.cw-dock'); // v10: thanh đổi máy/Vẽ hình/Nháp nằm trên thân máy
              naturalHeight = calcEl.scrollHeight + 4 + (dock ? dock.offsetHeight + 12 : 0);
              applyLayoutSizing();
            }
          };
          syncNaturalHeight();
          setTimeout(syncNaturalHeight, 60);
        }
      } catch (err) {
        // Ignore cross-origin edge cases
      }
    });
  }

  function ensureGeoLoaded() {
    const { geoFrame } = getEls();
    if (!geoFrame || isGeoLoaded) return;
    geoFrame.src = 'maytinh580/hinh-hoc.html?v=2';
    isGeoLoaded = true;
    geoFrame.addEventListener('load', () => {
      try {
        const win = geoFrame.contentWindow;
        const doc = geoFrame.contentDocument;
        if (win) {
          win.addEventListener('pointerdown', markInteraction);
          win.addEventListener('keydown', handleChildKeydown);
        }
        if (doc) {
          const noteLink = doc.querySelector('a[href*="mathnote"]');
          if (noteLink) {
            noteLink.addEventListener('click', (e) => {
              e.preventDefault();
              openNote();
            });
          }
        }
      } catch (err) {
        // Ignore cross-origin edge cases
      }
    });
  }

  function ensureNoteLoaded() {
    const { noteFrame } = getEls();
    if (!noteFrame || isNoteLoaded) return;
    noteFrame.src = 'maytinh580/mathnote.html?v=9';
    isNoteLoaded = true;
    noteFrame.addEventListener('load', () => {
      try {
        const win = noteFrame.contentWindow;
        if (win) {
          win.addEventListener('pointerdown', markInteraction);
          win.addEventListener('keydown', handleChildKeydown);
        }
      } catch (err) {
        // Ignore cross-origin edge cases
      }
    });
  }

  function applyLayoutSizing() {
    const { win, body, scaleBox, frame, zoomLabel } = getEls();
    if (!win || !body || !scaleBox || !frame) return;

    const mobile = isMobileLayout();
    const frameW = mobile ? Math.min(400, window.innerWidth - 12) : BASE_WIDTH;
    const frameH = Math.max(460, Math.min(820, Math.ceil(naturalHeight)));

    let effectiveScale = zoomScale;
    let mobileMaxBodyH = Math.max(320, Math.floor(window.innerHeight * 0.88 - 44));
    if (mobile) {
      const dragEl = document.getElementById('casio580DragBar');
      const dragH = (dragEl && dragEl.offsetHeight) ? dragEl.offsetHeight : 42;
      mobileMaxBodyH = Math.max(320, Math.floor(window.innerHeight * 0.88 - dragH));
      const availW = Math.max(290, window.innerWidth - 10);
      const fitScale = Math.min(1, availW / frameW, (mobileMaxBodyH - 12) / frameH);
      effectiveScale = mobileFitMode ? Math.max(0.68, fitScale) : 1;
    }

    if (zoomLabel) {
      zoomLabel.innerText = mobile && mobileFitMode ? 'Vừa' : (Math.round(effectiveScale * 100) + '%');
    }

    frame.style.width = frameW + 'px';
    frame.style.height = frameH + 'px';

    if (mobile) {
      const scaledH = Math.round(frameH * effectiveScale);
      const scaledW = Math.round(frameW * effectiveScale);
      scaleBox.style.transformOrigin = 'top left';
      scaleBox.style.transform = 'none';
      scaleBox.style.margin = '0 auto';
      if (effectiveScale < 1) {
        scaleBox.style.width = scaledW + 'px';
        scaleBox.style.height = scaledH + 'px';
        scaleBox.style.overflow = 'hidden';
        frame.style.transformOrigin = 'top left';
        frame.style.transform = `scale(${effectiveScale})`;
      } else {
        scaleBox.style.width = frameW + 'px';
        scaleBox.style.height = frameH + 'px';
        scaleBox.style.overflow = '';
        frame.style.transform = 'none';
      }
      body.style.width = '100%';
      body.style.maxHeight = mobileMaxBodyH + 'px';
      body.style.height = effectiveScale < 1 ? (scaledH + 8) + 'px' : '';
      win.style.width = '';
    } else {
      scaleBox.style.overflow = '';
      frame.style.transform = 'none';
      scaleBox.style.margin = '';
      const scaledW = Math.round(frameW * effectiveScale);
      const scaledH = Math.round(frameH * effectiveScale);

      scaleBox.style.width = frameW + 'px';
      scaleBox.style.height = frameH + 'px';
      scaleBox.style.transform = effectiveScale === 1 ? 'none' : `scale(${effectiveScale})`;
      scaleBox.style.transformOrigin = 'top left';

      body.style.width = scaledW + 'px';
      const maxBodyH = Math.max(300, window.innerHeight - 96);
      body.style.height = Math.min(scaledH, maxBodyH) + 'px';
      body.style.maxHeight = maxBodyH + 'px';
      win.style.width = scaledW + 'px';

      keepWindowInBounds();
    }
  }

  function keepWindowInBounds() {
    const { win } = getEls();
    if (!win || !isOpen || isMobileLayout()) return;
    if (!win.style.left || win.style.left === 'auto') return;

    const rect = win.getBoundingClientRect();
    const maxX = Math.max(8, window.innerWidth - win.offsetWidth - 8);
    const maxY = Math.max(8, window.innerHeight - 48);
    win.style.left = Math.max(8, Math.min(maxX, rect.left)) + 'px';
    win.style.top = Math.max(8, Math.min(maxY, rect.top)) + 'px';
  }

  function syncButtonStates() {
    const {
      headerBtn, floatingBtn, lobbyBtn,
      geoHeaderBtn, geoFloatingBtn, geoLobbyBtn,
      noteHeaderBtn, noteFloatingBtn, noteLobbyBtn
    } = getEls();
    if (headerBtn) {
      headerBtn.classList.toggle('casio-btn-active', isOpen);
      headerBtn.setAttribute('aria-pressed', isOpen ? 'true' : 'false');
    }
    if (lobbyBtn) {
      lobbyBtn.classList.toggle('casio-btn-active', isOpen);
      lobbyBtn.setAttribute('aria-pressed', isOpen ? 'true' : 'false');
    }
    if (floatingBtn) {
      floatingBtn.classList.toggle('hidden', isOpen);
    }
    if (geoHeaderBtn) {
      geoHeaderBtn.classList.toggle('geo-btn-active', isGeoOpen);
      geoHeaderBtn.setAttribute('aria-pressed', isGeoOpen ? 'true' : 'false');
    }
    if (geoLobbyBtn) {
      geoLobbyBtn.classList.toggle('geo-btn-active', isGeoOpen);
      geoLobbyBtn.setAttribute('aria-pressed', isGeoOpen ? 'true' : 'false');
    }
    if (geoFloatingBtn) {
      geoFloatingBtn.classList.toggle('hidden', isGeoOpen || isOpen);
    }
    if (noteHeaderBtn) {
      noteHeaderBtn.classList.toggle('note-btn-active', isNoteOpen);
      noteHeaderBtn.setAttribute('aria-pressed', isNoteOpen ? 'true' : 'false');
    }
    if (noteLobbyBtn) {
      noteLobbyBtn.classList.toggle('note-btn-active', isNoteOpen);
      noteLobbyBtn.setAttribute('aria-pressed', isNoteOpen ? 'true' : 'false');
    }
    if (noteFloatingBtn) {
      noteFloatingBtn.classList.toggle('hidden', isNoteOpen || isOpen);
    }
    syncFloatingPosition();
  }

  function syncFloatingPosition() {
    const { dock } = getEls();
    if (!dock) return;
    const chatContainer = document.getElementById('roomChatFloatingContainer');
    const chatVisible = chatContainer && !chatContainer.classList.contains('hidden');
    if (chatVisible) {
      dock.classList.remove('bottom-5');
      dock.classList.add('bottom-20');
    } else {
      dock.classList.remove('bottom-20');
      dock.classList.add('bottom-5');
    }
  }

  function ensureToolAccess(gateKey, title) {
    if (window.CloudAuth && typeof window.CloudAuth.checkGate === 'function') {
      return window.CloudAuth.checkGate(gateKey, title);
    }
    return true;
  }

  function open() {
    if (!ensureToolAccess('casioTool', 'Máy tính Casio fx-580VN X')) return;
    const { win, backdrop } = getEls();
    if (!win) return;
    ensureFrameLoaded();
    isOpen = true;
    win.classList.remove('hidden');
    win.classList.add('flex');
    if (backdrop && isMobileLayout()) {
      backdrop.classList.remove('hidden');
    }
    applyLayoutSizing();
    syncButtonStates();
  }

  function close() {
    const { win, backdrop, frame } = getEls();
    if (!win) return;
    isOpen = false;
    win.classList.add('hidden');
    win.classList.remove('flex');
    if (backdrop) backdrop.classList.add('hidden');
    if (frame && document.activeElement === frame) {
      window.focus();
    }
    syncButtonStates();
  }

  function toggle() {
    if (isOpen) close();
    else open();
  }

  function openGeo() {
    if (!ensureToolAccess('advancedTools', 'Bảng Vẽ Hình Toán học 2D & 3D')) return;
    const { geoWin } = getEls();
    if (!geoWin) return;
    if (isNoteOpen) closeNote();
    ensureGeoLoaded();
    isGeoOpen = true;
    geoWin.classList.remove('hidden');
    geoWin.classList.add('flex');
    syncButtonStates();
  }

  function closeGeo() {
    const { geoWin, geoFrame } = getEls();
    if (!geoWin) return;
    isGeoOpen = false;
    geoWin.classList.add('hidden');
    geoWin.classList.remove('flex');
    if (geoFrame && document.activeElement === geoFrame) {
      window.focus();
    }
    syncButtonStates();
  }

  function toggleGeo() {
    if (isGeoOpen) closeGeo();
    else openGeo();
  }

  function openNote() {
    if (!ensureToolAccess('advancedTools', 'Sổ Nháp Toán MathNote Studio & AutoFig')) return;
    const { noteWin } = getEls();
    if (!noteWin) return;
    if (isGeoOpen) closeGeo();
    ensureNoteLoaded();
    isNoteOpen = true;
    noteWin.classList.remove('hidden');
    noteWin.classList.add('flex');
    syncButtonStates();
  }

  function closeNote() {
    const { noteWin, noteFrame } = getEls();
    if (!noteWin) return;
    isNoteOpen = false;
    noteWin.classList.add('hidden');
    noteWin.classList.remove('flex');
    if (noteFrame && document.activeElement === noteFrame) {
      window.focus();
    }
    syncButtonStates();
  }

  function toggleNote() {
    if (isNoteOpen) closeNote();
    else openNote();
  }

  function closeAll() {
    close();
    closeGeo();
    closeNote();
  }

  function toggleZoom() {
    if (isMobileLayout()) {
      mobileFitMode = !mobileFitMode;
    } else {
      zoomScale = zoomScale < 0.95 ? 1 : 0.85;
    }
    applyLayoutSizing();
  }

  function resetPos() {
    const { win } = getEls();
    if (!win) return;
    win.style.left = '';
    win.style.top = '';
    win.style.right = '';
    win.style.bottom = '';
    applyLayoutSizing();
  }

  function isCalculatorFocused() {
    const { win, frame, geoWin, geoFrame, noteWin, noteFrame } = getEls();
    const active = document.activeElement;
    if (active && (
      active === frame ||
      active === geoFrame ||
      active === noteFrame ||
      (win && win.contains(active)) ||
      (geoWin && geoWin.contains(active)) ||
      (noteWin && noteWin.contains(active))
    )) {
      return true;
    }
    return (Date.now() - lastCalcInteractAt) < 400;
  }

  function setupDrag() {
    const { win, dragBar, frame } = getEls();
    if (!win || !dragBar) return;

    let dragState = null;

    dragBar.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || isMobileLayout()) return;
      const rect = win.getBoundingClientRect();
      dragState = {
        dx: e.clientX - rect.left,
        dy: e.clientY - rect.top
      };
      dragBar.setPointerCapture(e.pointerId);
      if (frame) frame.style.pointerEvents = 'none';
      markInteraction();
    });

    dragBar.addEventListener('pointermove', (e) => {
      if (!dragState) return;
      const maxX = Math.max(8, window.innerWidth - win.offsetWidth - 8);
      const maxY = Math.max(8, window.innerHeight - 48);
      const x = Math.max(8, Math.min(maxX, e.clientX - dragState.dx));
      const y = Math.max(8, Math.min(maxY, e.clientY - dragState.dy));
      win.style.left = x + 'px';
      win.style.top = y + 'px';
      win.style.right = 'auto';
      win.style.bottom = 'auto';
    });

    const endDrag = () => {
      dragState = null;
      if (frame) frame.style.pointerEvents = '';
    };

    dragBar.addEventListener('pointerup', endDrag);
    dragBar.addEventListener('pointercancel', endDrag);
  }

  function init() {
    const {
      win, headerBtn, floatingBtn, lobbyBtn, zoomBtn, resetPosBtn,
      openGeoFromCalcBtn, openNoteFromCalcBtn, closeBtn, backdrop,
      geoWin, geoHeaderBtn, geoFloatingBtn, geoLobbyBtn, geoTabBtn, geoCloseBtn,
      noteWin, noteHeaderBtn, noteFloatingBtn, noteLobbyBtn, noteTabBtn, noteCloseBtn
    } = getEls();

    if (headerBtn) headerBtn.addEventListener('click', toggle);
    if (lobbyBtn) lobbyBtn.addEventListener('click', toggle);
    if (floatingBtn) floatingBtn.addEventListener('click', open);
    if (zoomBtn) zoomBtn.addEventListener('click', toggleZoom);
    if (resetPosBtn) resetPosBtn.addEventListener('click', resetPos);
    if (openGeoFromCalcBtn) openGeoFromCalcBtn.addEventListener('click', openGeo);
    if (openNoteFromCalcBtn) openNoteFromCalcBtn.addEventListener('click', openNote);
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (backdrop) backdrop.addEventListener('click', close);

    if (geoHeaderBtn) geoHeaderBtn.addEventListener('click', toggleGeo);
    if (geoLobbyBtn) geoLobbyBtn.addEventListener('click', toggleGeo);
    if (geoFloatingBtn) geoFloatingBtn.addEventListener('click', openGeo);
    if (geoCloseBtn) geoCloseBtn.addEventListener('click', closeGeo);
    if (geoTabBtn) {
      geoTabBtn.addEventListener('click', () => {
        window.open('maytinh580/hinh-hoc.html', '_blank', 'noopener');
      });
    }

    if (noteHeaderBtn) noteHeaderBtn.addEventListener('click', toggleNote);
    if (noteLobbyBtn) noteLobbyBtn.addEventListener('click', toggleNote);
    if (noteFloatingBtn) noteFloatingBtn.addEventListener('click', openNote);
    if (noteCloseBtn) noteCloseBtn.addEventListener('click', closeNote);
    if (noteTabBtn) {
      noteTabBtn.addEventListener('click', () => {
        window.open('maytinh580/mathnote.html', '_blank', 'noopener');
      });
    }

    if (win) win.addEventListener('pointerdown', markInteraction, true);
    if (geoWin) geoWin.addEventListener('pointerdown', markInteraction, true);
    if (noteWin) noteWin.addEventListener('pointerdown', markInteraction, true);

    setupDrag();

    window.addEventListener('message', (ev) => {
      const { frame } = getEls();
      if (!frame || ev.source !== frame.contentWindow) return;
      const d = ev.data;
      if (d && d.mt580x === 'size' && d.h) {
        naturalHeight = d.h;
        applyLayoutSizing();
      } else if (d && d.mt580x === 'model') {
        const lbl = document.getElementById('casioTitleLabel');
        if (lbl) lbl.textContent = d.model === '880' ? 'fx-880BTG' : 'fx-580VN X';
      }
    });

    window.addEventListener('resize', () => {
      if (isOpen) applyLayoutSizing();
    });

    // Global shortcuts across Lobby & Exam Room: Alt+C (Casio 580X), Alt+G (Vẽ hình), Alt+N (MathNote)
    document.addEventListener('keydown', (e) => {
      if (e.altKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        toggle();
      } else if (e.altKey && (e.key === 'g' || e.key === 'G')) {
        e.preventDefault();
        toggleGeo();
      } else if (e.altKey && (e.key === 'n' || e.key === 'N')) {
        e.preventDefault();
        toggleNote();
      }
    });

    syncButtonStates();
  }

  window.CasioExam = {
    open,
    close,
    toggle,
    toggleCasio: toggle,
    openGeo,
    closeGeo,
    toggleGeo,
    openNote,
    closeNote,
    toggleNote,
    closeAll,
    toggleZoom,
    resetPos,
    isCalculatorFocused,
    syncFloatingPosition,
    isOpen: () => isOpen,
    isGeoOpen: () => isGeoOpen,
    isNoteOpen: () => isNoteOpen
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
