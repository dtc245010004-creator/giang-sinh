/**
 * ============================================================================
 * LOGIC TƯƠNG TÁC & HIỆU ỨNG CHO WEBSITE GIÁNG SINH
 * Đọc toàn bộ dữ liệu từ window.CHRISTMAS_CONFIG (file config.js)
 * ============================================================================
 */
(function () {
  'use strict';

  const cfg = window.CHRISTMAS_CONFIG;
  if (!cfg) {
    console.error('Không tìm thấy CHRISTMAS_CONFIG trong config.js');
    return;
  }

  // Theo dõi tùy chọn giảm chuyển động của người dùng (prefers-reduced-motion)
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  // ==========================================================================
  // 1. ĐỔ DỮ LIỆU TỪ CONFIG.JS VÀO GIAO DIỆN
  // ==========================================================================
  function hydrateContent() {
    document.title = cfg.couple.pageTitle || document.title;

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && typeof text === 'string') el.textContent = text;
    };

    setText('intro-badge', cfg.intro.badge);
    setText('intro-title', cfg.couple.coupleTag || `${cfg.couple.senderName} ♥ ${cfg.couple.recipientName}`);
    setText('envelope-stamp', cfg.intro.envelopeStamp);
    setText('envelope-hint', cfg.intro.envelopeHint);
    setText('continue-btn', cfg.intro.continueButtonText);

    setText('timeline-heading', cfg.timeline.heading);
    setText('timeline-subheading', cfg.timeline.subheading);

    setText('tree-heading', cfg.tree.heading);
    setText('tree-subheading', cfg.tree.subheading);

    setText('finale-eyebrow', cfg.finale.eyebrow);
    setText('finale-question', cfg.finale.question);
    setText('finale-promise', cfg.finale.promise);
    setText('btn-yes', cfg.finale.yesText);
    setText('btn-no', cfg.finale.noText);
    setText('accepted-title', cfg.finale.acceptedTitle);
    setText('accepted-message', cfg.finale.acceptedMessage);
    setText('footer-text', cfg.finale.footerText);
  }

  // ==========================================================================
  // 2. TRÌNH PHÁT NHẠC NỀN (MP3 + DỰ PHÒNG HỘP NHẠC WEB AUDIO)
  // ==========================================================================
  function initMusicPlayer() {
    const toggleBtn = document.getElementById('music-toggle');
    const labelEl = toggleBtn.querySelector('.music-label');
    const audioEl = document.getElementById('bg-audio');

    let isPlaying = false;
    let userManuallyMuted = false;
    let hasStartedOnce = false;
    let useWebAudioFallback = !cfg.music.src;

    // Web Audio API hộp nhạc Giáng sinh dịu nhẹ (chạy khi chưa có file MP3)
    let audioCtx = null;
    let melodyTimer = null;
    let noteIndex = 0;

    // Giai điệu nhẹ nhàng ("We Wish You a Merry Christmas" chuyển soạn hộp nhạc)
    const musicBoxNotes = [
      [392.0, 0.45], [523.25, 0.45], [523.25, 0.22], [587.33, 0.22], [523.25, 0.22], [493.88, 0.22],
      [440.0, 0.45], [440.0, 0.45], [440.0, 0.45],
      [587.33, 0.45], [587.33, 0.22], [659.25, 0.22], [587.33, 0.22], [523.25, 0.22],
      [493.88, 0.45], [392.0, 0.45], [392.0, 0.45],
      [659.25, 0.45], [659.25, 0.22], [698.46, 0.22], [659.25, 0.22], [587.33, 0.22],
      [523.25, 0.45], [440.0, 0.45], [392.0, 0.22], [392.0, 0.22],
      [440.0, 0.45], [587.33, 0.45], [493.88, 0.45], [523.25, 0.9]
    ];

    if (cfg.music.src) {
      audioEl.src = cfg.music.src;
      audioEl.volume = typeof cfg.music.volume === 'number' ? cfg.music.volume : 0.45;
      audioEl.addEventListener('error', () => {
        useWebAudioFallback = true;
      });
    }

    function updateButtonUI(playing) {
      toggleBtn.setAttribute('aria-pressed', String(playing));
      labelEl.textContent = playing ? 'Nhạc: Bật' : 'Nhạc: Tắt';
    }

    function playChimeNote(freq, duration) {
      if (!audioCtx || audioCtx.state === 'suspended') return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      const maxGain = Math.min(0.12, (cfg.music.volume ?? 0.45) * 0.22);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(maxGain, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.35, duration * 1.4));

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + Math.max(0.4, duration * 1.45));
    }

    function scheduleNextNote() {
      if (!isPlaying) return;
      const [freq, beats] = musicBoxNotes[noteIndex % musicBoxNotes.length];
      const ms = beats * 850;
      playChimeNote(freq, beats * 0.85);
      noteIndex += 1;
      melodyTimer = window.setTimeout(scheduleNextNote, ms);
    }

    async function startMusic() {
      if (isPlaying) return;
      hasStartedOnce = true;

      if (!useWebAudioFallback && audioEl.src) {
        try {
          await audioEl.play();
          isPlaying = true;
          updateButtonUI(true);
          return;
        } catch (err) {
          // Chuyển sang hộp nhạc Web Audio nếu file MP3 chưa tồn tại
          useWebAudioFallback = true;
        }
      }

      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        await audioCtx.resume();
      }
      isPlaying = true;
      updateButtonUI(true);
      scheduleNextNote();
    }

    function stopMusic() {
      isPlaying = false;
      updateButtonUI(false);
      if (melodyTimer) {
        clearTimeout(melodyTimer);
        melodyTimer = null;
      }
      if (!audioEl.paused) {
        audioEl.pause();
      }
    }

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isPlaying) {
        userManuallyMuted = true;
        stopMusic();
      } else {
        userManuallyMuted = false;
        startMusic();
      }
    });

    // Tự động bật nhạc ở lần tương tác đầu tiên (tuân thủ chính sách trình duyệt)
    return {
      triggerFirstInteraction() {
        if (cfg.music.autoPlayOnFirstInteraction && !hasStartedOnce && !userManuallyMuted) {
          startMusic();
        }
      }
    };
  }

  // ==========================================================================
  // 3. HIỆU ỨNG TUYẾT RƠI CANVAS 60FPS (TỐI ƯU HIỆU NĂNG THEO THIẾT BỊ)
  // ==========================================================================
  function initSnowCanvas() {
    const canvas = document.getElementById('snow-canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes = [];
    let rafId = null;
    let lastTime = 0;

    function getFlakeCount() {
      const cores = navigator.hardwareConcurrency || 4;
      const isSmallScreen = window.innerWidth < 640;
      if (isSmallScreen || cores <= 4) return 40;
      return 84;
    }

    function createFlake(startAtTop = false) {
      const depth = Math.random(); // 0: xa (nhỏ, chậm), 1: gần (to, nhanh)
      const radius = 1.1 + depth * 3.1;
      return {
        x: Math.random() * width,
        y: startAtTop ? -10 : Math.random() * height,
        radius,
        speedY: 0.45 + depth * 1.35,
        driftAmp: 0.25 + depth * 0.65,
        driftFreq: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.28 + depth * 0.58
      };
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount();
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(false));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      } else {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(false));
        }
      }

      if (prefersReducedMotion()) {
        drawStaticSnow();
      }
    }

    function drawStaticSnow() {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 243, 230, ${f.opacity * 0.55})`;
        ctx.fill();
      }
    }

    function tick(now) {
      if (prefersReducedMotion() || document.hidden) {
        rafId = null;
        return;
      }

      const dt = lastTime ? Math.min(40, now - lastTime) : 16.67;
      lastTime = now;
      const step = dt / 16.67;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.driftFreq * step;
        f.y += f.speedY * step;
        f.x += Math.sin(f.phase) * f.driftAmp * step;

        if (f.y > height + 10) {
          flakes[i] = createFlake(true);
        } else if (f.x > width + 10) {
          f.x = -10;
        } else if (f.x < -10) {
          f.x = width + 10;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 240, ${f.opacity})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function start() {
      if (prefersReducedMotion()) {
        drawStaticSnow();
        return;
      }
      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });
    reducedMotionQuery.addEventListener('change', () => {
      stop();
      start();
    });

    resize();
    start();
  }

  // ==========================================================================
  // 4. PHẦN 1: MỞ PHONG BÌ & HIỆU ỨNG GÕ CHỮ TỪNG DÒNG
  // ==========================================================================
  function initIntroEnvelope(musicController) {
    const envelopeStage = document.getElementById('envelope-stage');
    const envelopeBtn = document.getElementById('envelope-trigger');
    const letterCard = document.getElementById('letter-card');
    const greetingEl = document.getElementById('letter-greeting');
    const linesContainer = document.getElementById('letter-lines');
    const signatureEl = document.getElementById('letter-signature');
    const skipBtn = document.getElementById('skip-typing-btn');
    const continueBtn = document.getElementById('continue-btn');

    let isOpened = false;
    let isTypingCancelled = false;

    function finishLetterInstantly() {
      isTypingCancelled = true;
      greetingEl.textContent = cfg.intro.greeting;
      linesContainer.innerHTML = '';
      for (const lineText of cfg.intro.letterLines) {
        const p = document.createElement('p');
        p.className = 'letter-line';
        p.textContent = lineText;
        linesContainer.appendChild(p);
      }
      signatureEl.textContent = cfg.intro.signature;
      skipBtn.hidden = true;
      continueBtn.hidden = false;
    }

    function typeTextIntoElement(el, text, charDelay = 28) {
      return new Promise((resolve) => {
        if (isTypingCancelled || prefersReducedMotion()) {
          el.textContent = text;
          resolve();
          return;
        }
        el.classList.add('is-typing');
        let idx = 0;
        const timer = window.setInterval(() => {
          if (isTypingCancelled) {
            clearInterval(timer);
            el.classList.remove('is-typing');
            resolve();
            return;
          }
          idx += 1;
          el.textContent = text.slice(0, idx);
          if (idx >= text.length) {
            clearInterval(timer);
            el.classList.remove('is-typing');
            resolve();
          }
        }, charDelay);
      });
    }

    async function runTypewriter() {
      await typeTextIntoElement(greetingEl, cfg.intro.greeting, 36);
      for (const lineText of cfg.intro.letterLines) {
        if (isTypingCancelled) break;
        const p = document.createElement('p');
        p.className = 'letter-line';
        linesContainer.appendChild(p);
        await typeTextIntoElement(p, lineText, 24);
      }
      if (!isTypingCancelled) {
        await typeTextIntoElement(signatureEl, cfg.intro.signature, 34);
        skipBtn.hidden = true;
        continueBtn.hidden = false;
      }
    }

    envelopeBtn.addEventListener('click', () => {
      if (isOpened) return;
      isOpened = true;
      musicController.triggerFirstInteraction();

      envelopeBtn.setAttribute('aria-expanded', 'true');
      envelopeBtn.classList.add('is-opening');

      const delay = prefersReducedMotion() ? 0 : 520;
      window.setTimeout(() => {
        envelopeStage.classList.add('is-hidden');
        letterCard.hidden = false;
        letterCard.classList.add('is-entering');

        if (prefersReducedMotion()) {
          finishLetterInstantly();
        } else {
          runTypewriter();
        }
      }, delay);
    });

    skipBtn.addEventListener('click', finishLetterInstantly);
  }

  // ==========================================================================
  // 5. PHẦN 2: DÒNG THỜI GIAN POLAROID, SỢI ĐÈN DÂY & PARALLAX NHẸ
  // ==========================================================================
  function initTimeline() {
    const wrapper = document.getElementById('timeline-wrapper');
    const listEl = document.getElementById('timeline-list');
    const bulbsContainer = document.getElementById('fairy-bulbs');

    // Tạo danh sách cột mốc Polaroid
    cfg.timeline.milestones.forEach((m, index) => {
      const li = document.createElement('li');
      li.className = 'timeline-item';

      const article = document.createElement('article');
      article.className = 'polaroid-card';
      const tilt = typeof m.tilt === 'number' ? m.tilt : (index % 2 === 0 ? -2.2 : 2.2);
      article.style.setProperty('--tilt', `${tilt}deg`);

      const figure = document.createElement('figure');
      figure.className = 'polaroid-figure';

      const img = document.createElement('img');
      img.src = m.photo;
      img.alt = m.title;
      img.width = 600;
      img.height = 450;
      img.loading = 'lazy';

      const caption = document.createElement('figcaption');
      caption.className = 'polaroid-caption';

      const dateSpan = document.createElement('span');
      dateSpan.className = 'polaroid-date';
      dateSpan.textContent = m.date;

      const titleEl = document.createElement('h3');
      titleEl.className = 'polaroid-title';
      titleEl.textContent = m.title;

      const descEl = document.createElement('p');
      descEl.className = 'polaroid-desc';
      descEl.textContent = m.description;

      caption.append(dateSpan, titleEl, descEl);
      figure.append(img, caption);
      article.appendChild(figure);
      li.appendChild(article);
      listEl.appendChild(li);
    });

    // Tạo các bóng đèn nhỏ dọc theo sợi đèn dây
    const bulbCount = 16;
    const bulbs = [];
    for (let i = 0; i < bulbCount; i++) {
      const pct = 2 + (i / (bulbCount - 1)) * 96;
      const bulb = document.createElement('span');
      bulb.className = 'fairy-bulb';
      bulb.style.top = `${pct}%`;
      bulbsContainer.appendChild(bulb);
      bulbs.push({ el: bulb, threshold: pct / 100 });
    }

    // Hiện từng cột mốc khi cuộn tới
    const items = Array.from(listEl.querySelectorAll('.timeline-item'));
    if ('IntersectionObserver' in window && !prefersReducedMotion()) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.16, rootMargin: '0px 0px -40px 0px' }
      );
      items.forEach((item) => observer.observe(item));
    } else {
      items.forEach((item) => item.classList.add('is-visible'));
    }

    // Cập nhật ánh sáng đèn dây & hiệu ứng parallax nhẹ theo tiến trình cuộn
    const cards = Array.from(listEl.querySelectorAll('.polaroid-card'));
    let scrollTicking = false;

    function updateTimelineOnScroll() {
      scrollTicking = false;
      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight;
      const triggerY = vh * 0.62;
      const rawProgress = (triggerY - rect.top) / Math.max(1, rect.height);
      const progress = Math.max(0, Math.min(1, rawProgress));

      wrapper.style.setProperty('--timeline-progress', progress.toFixed(4));
      for (const b of bulbs) {
        b.el.classList.toggle('is-lit', progress >= b.threshold - 0.02);
      }

      if (!prefersReducedMotion()) {
        for (let i = 0; i < cards.length; i++) {
          const card = cards[i];
          const cRect = card.getBoundingClientRect();
          if (cRect.bottom < -60 || cRect.top > vh + 60) continue;
          const centerOffset = (cRect.top + cRect.height / 2 - vh / 2) / vh;
          const direction = i % 2 === 0 ? 1 : -1;
          const parallaxY = centerOffset * 18 * direction;
          card.style.setProperty('--parallax-y', `${parallaxY.toFixed(2)}px`);
        }
      } else {
        for (const card of cards) {
          card.style.setProperty('--parallax-y', '0px');
        }
      }
    }

    function requestScrollUpdate() {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateTimelineOnScroll);
      }
    }

    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate, { passive: true });
    updateTimelineOnScroll();
  }

  // ==========================================================================
  // 6. PHẦN 3: CÂY THÔNG KỶ NIỆM & HỘP THOẠI NATIVE <dialog>
  // ==========================================================================
  function createOrnamentSVG(type, color) {
    const palette = {
      burgundy: { main: '#a9263a', dark: '#6a1220', accent: '#f5d982' },
      gold: { main: '#e5c158', dark: '#a97b1e', accent: '#fff6d6' },
      cream: { main: '#faf3e6', dark: '#cbb99e', accent: '#9b2335' }
    };
    const c = palette[color] || palette.burgundy;

    if (type === 'heart') {
      return `
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <line x1="24" y1="2" x2="24" y2="12" stroke="#f5d982" stroke-width="2"/>
          <path d="M24 41 C10 31 6 23 6 17 a9.5 9.5 0 0 1 18 -4.5 a9.5 9.5 0 0 1 18 4.5 c0 6 -4 14 -18 24 z"
                fill="${c.main}" stroke="${c.accent}" stroke-width="1.8"/>
          <ellipse cx="16" cy="17" rx="3" ry="1.8" transform="rotate(-25 16 17)" fill="#ffffff" opacity="0.45"/>
        </svg>`;
    }

    if (type === 'candy') {
      return `
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M29 18 a7 7 0 0 0 -14 0 v20" fill="none" stroke="#faf3e6" stroke-width="8" stroke-linecap="round"/>
          <path d="M29 18 a7 7 0 0 0 -14 0 v20" fill="none" stroke="#9b2335" stroke-width="8" stroke-dasharray="5 6" stroke-linecap="butt"/>
        </svg>`;
    }

    // Mặc định: quả châu (bauble)
    return `
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <line x1="24" y1="2" x2="24" y2="10" stroke="#f5d982" stroke-width="2"/>
        <rect x="19" y="9" width="10" height="5" rx="2" fill="#e5c158"/>
        <circle cx="24" cy="28" r="15" fill="${c.main}" stroke="${c.accent}" stroke-width="1.6"/>
        <path d="M12 29 Q24 34 36 29" fill="none" stroke="${c.accent}" stroke-width="2" opacity="0.78"/>
        <circle cx="18" cy="22" r="3.2" fill="#ffffff" opacity="0.42"/>
      </svg>`;
  }

  function initChristmasTree() {
    const ornamentsLayer = document.getElementById('ornaments-layer');
    const starBtn = document.getElementById('star-btn');
    const progressEl = document.getElementById('tree-progress');
    const dialog = document.getElementById('ornament-dialog');
    const closeBtn = document.getElementById('dialog-close-btn');
    const dialogPhoto = document.getElementById('dialog-photo');
    const dialogDate = document.getElementById('dialog-date');
    const dialogTitle = document.getElementById('dialog-title');
    const dialogMessage = document.getElementById('dialog-message');

    const totalItems = cfg.tree.ornaments.length + 1; // +1 cho ngôi sao
    const openedSet = new Set();

    function updateProgress() {
      progressEl.textContent = `Đã mở ${openedSet.size} / ${totalItems} kỷ niệm trên cây thông ✨`;
    }

    // Kiểm tra hỗ trợ exit animation top-layer (Safari/Firefox fallback)
    let supportsDisplayTransition;
    function canTransitionDisplay() {
      if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
      if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
        return false;
      }
      const probe = document.createElement('div');
      probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
      document.body.appendChild(probe);
      getComputedStyle(probe).display;
      probe.style.display = 'none';
      supportsDisplayTransition = getComputedStyle(probe).display === 'block';
      probe.remove();
      return supportsDisplayTransition;
    }

    function supportsTopLayerExit() {
      return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
    }

    async function closeTopLayer(el) {
      if (!el.open) return;
      if (!supportsTopLayerExit()) {
        el.setAttribute('data-closing', '');
        const animations = el.getAnimations({ subtree: true });
        if (animations.length > 0) {
          await Promise.race([
            Promise.allSettled(animations.map((a) => a.finished)),
            new Promise((r) => setTimeout(r, 450))
          ]);
        }
        if (!el.hasAttribute('data-closing')) return;
        el.removeAttribute('data-closing');
      }
      el.close();
    }

    // Fallback light-dismiss cho trình duyệt chưa hỗ trợ thuộc tính closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) closeTopLayer(dialog);
      });
    }

    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });
    closeBtn.addEventListener('click', () => closeTopLayer(dialog));

    function openMemoryDialog({ id, title, date, photo, message }, triggerEl) {
      openedSet.add(id);
      if (triggerEl) triggerEl.classList.add('is-opened');
      updateProgress();

      dialogPhoto.src = photo;
      dialogPhoto.alt = title;
      dialogDate.textContent = date || '';
      dialogTitle.textContent = title;
      dialogMessage.textContent = message;

      dialog.removeAttribute('data-closing');
      dialog.showModal();
    }

    // Render các món đồ trang trí lên cây
    cfg.tree.ornaments.forEach((orn) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ornament-btn';
      btn.style.setProperty('--ox', `${orn.x}%`);
      btn.style.setProperty('--oy', `${orn.y}%`);
      btn.setAttribute('aria-label', `Mở lời nhắn: ${orn.label}`);
      btn.innerHTML = createOrnamentSVG(orn.type, orn.color);

      btn.addEventListener('click', () => {
        openMemoryDialog(
          {
            id: orn.id,
            title: orn.label,
            date: orn.date,
            photo: orn.photo,
            message: orn.message
          },
          btn
        );
      });

      ornamentsLayer.appendChild(btn);
    });

    // Ngôi sao trên đỉnh cây
    starBtn.addEventListener('click', () => {
      openMemoryDialog(
        {
          id: 'star-top',
          title: cfg.tree.star.title,
          date: cfg.tree.star.subtitle,
          photo: cfg.tree.star.photo,
          message: cfg.tree.star.message
        },
        starBtn
      );
    });

    updateProgress();
  }

  // ==========================================================================
  // 7. PHẦN 4: MÀN KẾT (NÚT "KHÔNG" CHẠY TRỐN + PHÁO HOA & TIM BAY KHI ĐỒNG Ý)
  // ==========================================================================
  function launchCelebrationCanvas() {
    if (prefersReducedMotion()) return;

    const canvas = document.getElementById('celebration-canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#f5d982', '#e5c158', '#c0394b', '#9b2335', '#faf3e6', '#ff8fa3'];
    const particles = [];
    const total = width < 640 ? 75 : 130;

    for (let i = 0; i < total; i++) {
      const fromLeft = i % 2 === 0;
      const isHeart = i % 3 === 0;
      particles.push({
        x: fromLeft ? width * 0.25 + (Math.random() - 0.5) * 90 : width * 0.75 + (Math.random() - 0.5) * 90,
        y: height * 0.75 + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 9 + (fromLeft ? 2.2 : -2.2),
        vy: -7 - Math.random() * 9,
        gravity: 0.19 + Math.random() * 0.08,
        size: isHeart ? 9 + Math.random() * 7 : 6 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2,
        color: colors[i % colors.length],
        isHeart,
        alpha: 1
      });
    }

    function drawHeart(x, y, size, rot, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      const s = size * 0.5;
      ctx.moveTo(0, s * 0.7);
      ctx.bezierCurveTo(-s * 1.4, -s * 0.4, -s * 0.6, -s * 1.4, 0, -s * 0.5);
      ctx.bezierCurveTo(s * 0.6, -s * 1.4, s * 1.4, -s * 0.4, 0, s * 0.7);
      ctx.fill();
      ctx.restore();
    }

    let last = 0;
    function animate(now) {
      const dt = last ? Math.min(34, now - last) : 16.67;
      last = now;
      const step = dt / 16.67;

      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const p of particles) {
        p.vy += p.gravity * step;
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.rotation += p.rotSpeed * step;
        if (p.y > height * 0.85) {
          p.alpha = Math.max(0, p.alpha - 0.02 * step);
        }

        if (p.alpha > 0.02 && p.y < height + 40) {
          alive += 1;
          if (p.isHeart) {
            drawHeart(p.x, p.y, p.size, p.rotation, p.color, p.alpha);
          } else {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
            ctx.restore();
          }
        }
      }

      if (alive > 0) {
        window.requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    }

    window.requestAnimationFrame(animate);
  }

  function initFinale(musicController) {
    const arena = document.getElementById('finale-arena');
    const yesBtn = document.getElementById('btn-yes');
    const noBtn = document.getElementById('btn-no');
    const acceptedBox = document.getElementById('finale-accepted');

    let dodgeCount = 0;
    let isAccepted = false;

    function moveNoButton() {
      if (isAccepted) return;

      const texts = cfg.finale.noDodgeTexts || [];
      if (texts.length > 0) {
        noBtn.textContent = texts[dodgeCount % texts.length];
      }
      dodgeCount += 1;

      if (prefersReducedMotion()) {
        return;
      }

      const arenaRect = arena.getBoundingClientRect();
      const btnRect = noBtn.getBoundingClientRect();
      const yesRect = yesBtn.getBoundingClientRect();

      const padding = 8;
      const maxX = Math.max(padding, arenaRect.width - btnRect.width - padding);
      const maxY = Math.max(padding, arenaRect.height - btnRect.height - padding);

      let nextX = padding;
      let nextY = padding;

      // Tìm vị trí ngẫu nhiên trong khung nhưng tránh đè lên nút "Đồng ý"
      for (let attempt = 0; attempt < 12; attempt++) {
        const candidateX = padding + Math.random() * (maxX - padding);
        const candidateY = padding + Math.random() * (maxY - padding);

        const candAbsLeft = arenaRect.left + candidateX;
        const candAbsTop = arenaRect.top + candidateY;
        const overlapsYes =
          candAbsLeft < yesRect.right + 10 &&
          candAbsLeft + btnRect.width > yesRect.left - 10 &&
          candAbsTop < yesRect.bottom + 10 &&
          candAbsTop + btnRect.height > yesRect.top - 10;

        nextX = candidateX;
        nextY = candidateY;
        if (!overlapsYes) break;
      }

      noBtn.classList.add('is-dodging');
      noBtn.style.left = `${nextX}px`;
      noBtn.style.top = `${nextY}px`;
    }

    // Chạy trốn khi rê chuột trên máy tính hoặc chạm trên điện thoại
    noBtn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') moveNoButton();
    });

    noBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      moveNoButton();
    });

    noBtn.addEventListener('click', (e) => {
      e.preventDefault();
      moveNoButton();
    });

    yesBtn.addEventListener('click', () => {
      if (isAccepted) return;
      isAccepted = true;
      musicController.triggerFirstInteraction();
      arena.hidden = true;
      arena.style.display = 'none';
      acceptedBox.hidden = false;
      launchCelebrationCanvas();
    });
  }

  // ==========================================================================
  // 8. TIM BAY LÊN KHI BẤM CHUỘT / CHẠM VÀO BẤT KỲ ĐÂU
  // ==========================================================================
  function initClickHearts(musicController) {
    const heartSymbols = ['♥', '💖', '💗'];
    const heartColors = ['#f5d982', '#e85d75', '#faf3e6', '#ff8fa3'];

    document.addEventListener(
      'pointerdown',
      (e) => {
        if (!e.target.closest('#music-toggle')) {
          musicController.triggerFirstInteraction();
        }

        // Tránh tạo quá nhiều phần tử thừa
        const count = prefersReducedMotion() ? 1 : 2;
        for (let i = 0; i < count; i++) {
          const span = document.createElement('span');
          span.className = 'click-heart';
          span.setAttribute('aria-hidden', 'true');
          span.textContent = heartSymbols[(Math.random() * heartSymbols.length) | 0];
          span.style.color = heartColors[(Math.random() * heartColors.length) | 0];
          span.style.left = `${e.clientX + (i === 1 ? (Math.random() - 0.5) * 26 : 0)}px`;
          span.style.top = `${e.clientY + (i === 1 ? (Math.random() - 0.5) * 14 : 0)}px`;
          span.style.setProperty('--drift-x', `${((Math.random() - 0.5) * 44).toFixed(0)}px`);

          document.body.appendChild(span);

          const removeHeart = () => span.remove();
          span.addEventListener('animationend', removeHeart, { once: true });
          window.setTimeout(removeHeart, 1300);
        }
      },
      { passive: true }
    );
  }

  // ==========================================================================
  // KHỞI TẠO TOÀN BỘ ỨNG DỤNG
  // ==========================================================================
  hydrateContent();
  const musicController = initMusicPlayer();
  initSnowCanvas();
  initIntroEnvelope(musicController);
  initTimeline();
  initChristmasTree();
  initFinale(musicController);
  initClickHearts(musicController);
})();
