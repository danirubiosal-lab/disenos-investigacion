(function () {
  'use strict';

  const STORAGE_KEY = 'disenos_investigacion_progress_v1';
  const THEME_KEY = 'disenos_investigacion_theme_v1';

  const state = {
    view: 'home',       // 'home' | 'tema1'
    tab: 'teoria',      // 'teoria' | 'ejercicios' | 'test' | 'glosario'
    quizFilter: 'all',  // 'all' | 'wrong' | 'unanswered'
    sessionAnsweredIds: new Set(),
    resetQuizPending: false,
    glossaryQuery: '',
    etaLabIndex: 3,     // Índice inicial en el simulador (Resultado 4º)
    progress: loadProgress()
  };

  const TAB_LABELS = {
    teoria: 'Teoría',
    ejercicios: 'Ejercicios',
    test: 'Test',
    glosario: 'Glosario'
  };

  function defaultTopicProgress() {
    return {
      theoryRead: false,
      completedExercises: {},
      quizAnswers: {} // { questionId: selectedOptionIndex }
    };
  }

  function defaultProgress() {
    return {
      tema1: defaultTopicProgress()
    };
  }

  function ensureTopicProgress(topicId) {
    if (!state.progress || typeof state.progress !== 'object') {
      state.progress = defaultProgress();
    }
    const existing = state.progress[topicId];
    if (!existing || typeof existing !== 'object') {
      state.progress[topicId] = defaultTopicProgress();
    } else {
      existing.theoryRead = Boolean(existing.theoryRead);
      if (!existing.completedExercises || typeof existing.completedExercises !== 'object') {
        existing.completedExercises = {};
      }
      if (!existing.quizAnswers || typeof existing.quizAnswers !== 'object') {
        existing.quizAnswers = {};
      }
    }
    return state.progress[topicId];
  }

  function loadProgress() {
    const base = defaultProgress();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      Object.keys(parsed).forEach(topicId => {
        const src = parsed[topicId];
        if (src && typeof src === 'object') {
          base[topicId] = {
            theoryRead: Boolean(src.theoryRead),
            completedExercises: (src.completedExercises && typeof src.completedExercises === 'object') ? src.completedExercises : {},
            quizAnswers: (src.quizAnswers && typeof src.quizAnswers === 'object') ? src.quizAnswers : {}
          };
        }
      });
      return base;
    } catch (_) {
      return base;
    }
  }

  function escapeAttr(str) {
    return String(str || '')
      .replace(/<[^>]*>/g, '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .trim();
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {}
    updateSidebarProgress();
  }

  function getTopicData(topicId) {
    return (window.DISENOS_APP.TOPICS && window.DISENOS_APP.TOPICS[topicId]) || null;
  }

  function computeTopicProgress(topicId) {
    const data = getTopicData(topicId);
    if (!data) return 0;
    const prog = ensureTopicProgress(topicId);

    const totalItems = 1 + data.exercises.length + data.quiz.length;
    let done = prog.theoryRead ? 1 : 0;
    done += Object.keys(prog.completedExercises).filter(k => prog.completedExercises[k]).length;
    done += Object.keys(prog.quizAnswers).length;
    return Math.round((done / totalItems) * 100);
  }

  function computeCourseProgress() {
    const available = (window.DISENOS_APP.SYLLABUS || []).filter(t => t.available && getTopicData(t.id));
    if (available.length === 0) return 0;
    let totalItems = 0;
    let doneItems = 0;
    available.forEach(item => {
      const data = getTopicData(item.id);
      const prog = ensureTopicProgress(item.id);
      totalItems += 1 + data.exercises.length + data.quiz.length;
      if (prog.theoryRead) doneItems += 1;
      doneItems += Object.keys(prog.completedExercises).filter(k => prog.completedExercises[k]).length;
      doneItems += Object.keys(prog.quizAnswers).length;
    });
    return totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;
  }

  function updateSidebarProgress() {
    const isTopic = state.view !== 'home' && Boolean(getTopicData(state.view));
    const pct = isTopic ? computeTopicProgress(state.view) : computeCourseProgress();
    const labelEl = document.querySelector('.progress-summary-head span');
    const pctEl = document.getElementById('sidebar-progress-pct');
    const fillEl = document.getElementById('sidebar-progress-fill');
    const barEl = document.getElementById('sidebar-progress-bar');
    if (labelEl) {
      const topicObj = (window.DISENOS_APP.SYLLABUS || []).find(t => t.id === state.view);
      labelEl.textContent = isTopic && topicObj ? `Progreso ${topicObj.num}` : 'Progreso del curso';
    }
    if (pctEl) pctEl.textContent = pct + '%';
    if (fillEl) fillEl.style.width = pct + '%';
    if (barEl) barEl.setAttribute('aria-valuenow', String(pct));
  }

  /* ========================================================================
     Tema claro / oscuro
     ======================================================================== */
  function updateThemeButton(btn, theme) {
    if (!btn) return;
    const isDark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);

    const btn = document.getElementById('theme-toggle');
    updateThemeButton(btn, theme);
    if (btn) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        updateThemeButton(btn, next);
        try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
      });
    }
  }

  /* ========================================================================
     Menú lateral (móvil y escritorio) con trampa de foco e inert
     ======================================================================== */
  const mobileMediaQuery = window.matchMedia('(max-width: 959px)');
  let isSidebarOpen = false;

  function getFocusableElements(container) {
    if (!container) return [];
    return Array.from(
      container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(el => el.offsetParent !== null);
  }

  function syncSidebarMode() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const toggle = document.getElementById('menu-toggle');
    if (!sidebar) return;

    if (mobileMediaQuery.matches) {
      sidebar.inert = !isSidebarOpen;
      if (isSidebarOpen) {
        sidebar.setAttribute('role', 'dialog');
        sidebar.setAttribute('aria-modal', 'true');
      } else {
        sidebar.removeAttribute('role');
        sidebar.removeAttribute('aria-modal');
      }
    } else {
      isSidebarOpen = false;
      sidebar.inert = false;
      sidebar.classList.remove('open');
      sidebar.removeAttribute('role');
      sidebar.removeAttribute('aria-modal');
      if (overlay) overlay.classList.remove('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
  }

  function setSidebarOpen(isOpen, options) {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const toggle = document.getElementById('menu-toggle');
    if (!sidebar || !overlay) return;

    if (!mobileMediaQuery.matches) {
      syncSidebarMode();
      return;
    }

    const wasOpen = isSidebarOpen;
    isSidebarOpen = Boolean(isOpen);
    sidebar.classList.toggle('open', isSidebarOpen);
    overlay.classList.toggle('open', isSidebarOpen);
    if (toggle) toggle.setAttribute('aria-expanded', String(isSidebarOpen));
    syncSidebarMode();

    if (isSidebarOpen) {
      const closeBtn = document.getElementById('sidebar-close');
      const focusables = getFocusableElements(sidebar);
      const target = closeBtn || focusables[0];
      if (target) {
        requestAnimationFrame(() => target.focus());
      }
    } else if (wasOpen && (!options || options.restoreFocus !== false)) {
      if (toggle) toggle.focus();
    }
  }

  function handleSidebarKeydown(e) {
    if (!isSidebarOpen || !mobileMediaQuery.matches) return;
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      setSidebarOpen(false, { restoreFocus: true });
      return;
    }

    if (e.key === 'Tab') {
      const focusables = getFocusableElements(sidebar);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !sidebar.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !sidebar.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function renderSidebar() {
    const list = document.getElementById('syllabus-list');
    if (!list) return;

    const homeBtn = document.querySelector('.nav-home');
    if (homeBtn) {
      const isHome = state.view === 'home';
      homeBtn.classList.toggle('active', isHome);
      if (isHome) homeBtn.setAttribute('aria-current', 'page');
      else homeBtn.removeAttribute('aria-current');
    }

    list.innerHTML = window.DISENOS_APP.SYLLABUS.map(item => {
      const isActive = state.view === item.id;
      const badgeText = item.available ? 'Disponible' : 'Próximamente';
      const badgeClass = item.available ? 'ready' : '';
      return `
        <button class="nav-item ${isActive ? 'active' : ''}" data-topic="${item.id}" ${isActive ? 'aria-current="page"' : ''} ${item.available ? '' : 'disabled'}>
          <span class="nav-num" aria-hidden="true">${item.num}</span>
          <span class="nav-meta">
            <span>${item.title}</span>
            <span class="nav-badge ${badgeClass}">${badgeText}</span>
          </span>
        </button>
      `;
    }).join('');

    list.querySelectorAll('button[data-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        setSidebarOpen(false, { restoreFocus: false });
        navigateTo(btn.dataset.topic, 'teoria', { focusMain: true });
      });
    });

    updateSidebarProgress();
  }

  /* ========================================================================
     Renderizado matemático con KaTeX (con espera si aún está cargando)
     ======================================================================== */
  function enhanceMathAccessibility(container) {
    if (!container) return;
    container.querySelectorAll('.katex-display').forEach(el => {
      if (!el.closest('.formula-display')) {
        el.setAttribute('tabindex', '0');
        el.setAttribute('role', 'region');
        el.setAttribute('aria-label', 'Fórmula matemática');
      }
    });
  }

  function renderMath(container) {
    if (!container) return;
    const opts = {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false
    };
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(container, opts);
      enhanceMathAccessibility(container);
    } else {
      // Reintentar brevemente por si KaTeX deferred aún no terminó de cargar
      setTimeout(() => {
        if (typeof window.renderMathInElement === 'function') {
          window.renderMathInElement(container, opts);
          enhanceMathAccessibility(container);
        }
      }, 250);
    }
  }

  /* ========================================================================
     Navegación principal
     ======================================================================== */
  function updateDocumentTitle() {
    if (state.view === 'home') {
      document.title = 'Diseños de Investigación en Psicología — Guía de Estudio';
      return;
    }
    const topic = getTopicData(state.view);
    const tabLabel = TAB_LABELS[state.tab] || 'Teoría';
    document.title = topic
      ? `${topic.code}: ${tabLabel} — Diseños de Investigación`
      : 'Diseños de Investigación en Psicología — Guía de Estudio';
  }

  function navigateTo(view, tab, options) {
    const viewChanged = state.view !== view;
    const tabChanged = Boolean(tab && state.tab !== tab);
    state.view = view;
    if (tab) state.tab = tab;
    if (viewChanged || tabChanged) {
      state.sessionAnsweredIds.clear();
      state.resetQuizPending = false;
    }

    const mobileBar = document.getElementById('mobile-topic-bar');
    if (mobileBar) {
      mobileBar.classList.toggle('hidden', view === 'home');
      mobileBar.querySelectorAll('.mobile-tab').forEach(btn => {
        const isCurrent = btn.dataset.tab === state.tab;
        btn.classList.toggle('active', isCurrent);
        if (isCurrent) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      });
    }

    updateDocumentTitle();
    renderSidebar();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (options && options.focusTab) {
      const activeTab = document.querySelector(`.topic-tab[data-tab="${state.tab}"]`);
      if (activeTab) activeTab.focus();
    } else if (options && options.focusMain) {
      const main = document.getElementById('main-content');
      if (main) main.focus({ preventScroll: true });
    }
  }

  function renderMain() {
    const main = document.getElementById('main-content');
    if (!main) return;

    if (state.view === 'home') {
      renderHome(main);
    } else {
      renderTopic(main, state.view);
    }
    renderMath(main);
  }

  /* ========================================================================
     Vista: Presentación y Mapa del Temario
     ======================================================================== */
  function renderHome(container) {
    const syllabus = window.DISENOS_APP.SYLLABUS || [];
    const availableTopics = syllabus.filter(t => t.available && getTopicData(t.id));
    const coursePct = computeCourseProgress();
    let totalQuiz = 0;
    let answeredCount = 0;
    let correctCount = 0;
    let readTopics = 0;

    availableTopics.forEach(item => {
      const data = getTopicData(item.id);
      const prog = ensureTopicProgress(item.id);
      if (prog.theoryRead) readTopics++;
      totalQuiz += data.quiz.length;
      Object.entries(prog.quizAnswers).forEach(([qId, idx]) => {
        answeredCount++;
        const q = data.quiz.find(x => x.id === qId);
        if (q && q.correctIndex === idx) correctCount++;
      });
    });

    container.innerHTML = `
      <section class="hero-card">
        <div class="page-kicker">4º Grado en Psicología · Universitat de València</div>
        <h1 class="page-title">Diseños de Investigación en Psicología</h1>
        <p class="page-lead">
          Guía interactiva de estudio con los <strong>${availableTopics.length} temas completos</strong> del programa, elaborada directamente sobre los apuntes completos y prácticas de la asignatura.
          Cada tema integra teoría estructurada, fórmulas en KaTeX, ejercicios resueltos paso a paso, glosario buscable y tests con
          justificación detallada tanto de los aciertos como de cada error.
        </p>

        <div class="hero-actions">
          <button class="btn btn-primary" id="btn-start-t0">
            Empezar por el Tema 0
          </button>
          <button class="btn btn-secondary" id="btn-start-t1">
            Ir al Tema 1 (Parametrización)
          </button>
          <button class="btn btn-secondary" id="btn-quiz-t1">
            Practicar Test del Tema 1
          </button>
        </div>
      </section>

      <h2 id="pillars-heading" class="sr-only">Cómo estudiar con esta guía</h2>
      <section class="pillars-grid" aria-labelledby="pillars-heading">
        <article class="pillar-card">
          <div class="pillar-num">01 · TEORÍA</div>
          <h3>Conceptos, fórmulas y SPSS</h3>
          <p>Definiciones precisas, ecuaciones estructurales, tablas ANOVA, sintaxis SPSS y avisos típicos de examen.</p>
        </article>
        <article class="pillar-card">
          <div class="pillar-num">02 · PRÁCTICA GUIADA</div>
          <h3>Ejercicios paso a paso</h3>
          <p>Problemas y supuestos reales del cuaderno de clase con pasos revelables uno a uno para comprobar tu razonamiento.</p>
        </article>
        <article class="pillar-card">
          <div class="pillar-num">03 · AUTOEVALUACIÓN</div>
          <h3>Feedback en aciertos y fallos</h3>
          <p>Cada pregunta explica por qué la opción correcta lo es y exactamente qué error conceptual esconde cada distractor.</p>
        </article>
      </section>

      ${answeredCount > 0 || readTopics > 0 ? `
        <div class="callout definition">
          <div class="callout-label">Tu progreso guardado en la asignatura</div>
          <p>
            Progreso global: <strong>${coursePct}%</strong> ·
            Temas estudiados: <strong>${readTopics}/${availableTopics.length}</strong> ·
            Tests: <strong>${correctCount}/${answeredCount}</strong> aciertos (${answeredCount} de ${totalQuiz} respondidas).
          </p>
        </div>
      ` : ''}

      <h2 class="section-heading">Programa completo de la asignatura</h2>
      <p class="page-lead" style="margin-bottom: 16px;">
        Todos los temas del temario están disponibles. Selecciona cualquiera para acceder a su teoría, ejercicios paso a paso, test con feedback y glosario.
      </p>

      <div class="syllabus-grid">
        ${syllabus.map(item => {
          const pct = item.available ? computeTopicProgress(item.id) : 0;
          return `
          <article class="topic-card ${item.available ? 'available' : 'upcoming'}" ${item.available ? `data-open-topic="${item.id}" tabindex="0" role="button" aria-label="Abrir ${escapeAttr(item.num)}: ${escapeAttr(item.title)}"` : ''}>
            <div class="topic-card-main">
              <div class="topic-card-code">${item.num}</div>
              <h3>${item.title}</h3>
              <p>${item.summary}</p>
            </div>
            <span class="status-pill ${item.available ? 'ready' : 'soon'}">
              ${item.available ? (pct > 0 ? pct + '% completado' : 'Disponible') : 'Próximamente'}
            </span>
          </article>
        `;
        }).join('')}
      </div>
    `;

    const btnT0 = document.getElementById('btn-start-t0');
    if (btnT0) btnT0.addEventListener('click', () => navigateTo('tema0', 'teoria', { focusMain: true }));
    const btnStart = document.getElementById('btn-start-t1');
    if (btnStart) btnStart.addEventListener('click', () => navigateTo('tema1', 'teoria', { focusMain: true }));
    const btnQuiz = document.getElementById('btn-quiz-t1');
    if (btnQuiz) btnQuiz.addEventListener('click', () => navigateTo('tema1', 'test', { focusMain: true }));

    container.querySelectorAll('[data-open-topic]').forEach(card => {
      const openCard = () => navigateTo(card.dataset.openTopic, 'teoria', { focusMain: true });
      card.addEventListener('click', openCard);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCard();
        }
      });
    });
  }

  /* ========================================================================
     Vista: Tema (Contenedor con pestañas)
     ======================================================================== */
  function renderTopic(container, topicId) {
    const topic = getTopicData(topicId);
    if (!topic) {
      renderHome(container);
      return;
    }

    const tabs = [
      { id: 'teoria', label: 'Teoría y conceptos', count: null },
      { id: 'ejercicios', label: 'Ejercicios paso a paso', count: topic.exercises.length },
      { id: 'test', label: 'Test con feedback', count: topic.quiz.length },
      { id: 'glosario', label: 'Glosario', count: topic.glossary.length }
    ];

    container.innerHTML = `
      <header class="topic-header">
        <div class="page-kicker">${topic.code} · ${topic.subtitle}</div>
        <h1 class="page-title">${topic.title}</h1>
        <p class="page-lead">${topic.intro}</p>
      </header>

      <div class="topic-tabs" role="tablist" aria-label="Secciones del tema">
        ${tabs.map(t => {
          const isActive = state.tab === t.id;
          return `
            <button
              id="tab-${t.id}"
              class="topic-tab ${isActive ? 'active' : ''}"
              data-tab="${t.id}"
              role="tab"
              aria-selected="${isActive ? 'true' : 'false'}"
              aria-controls="topic-panel"
              tabindex="${isActive ? '0' : '-1'}"
            >
              ${t.label}${t.count !== null ? ` <span class="tab-count">${t.count}</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>

      <div id="topic-panel" role="tabpanel" aria-labelledby="tab-${state.tab}"></div>
    `;

    const tabButtons = Array.from(container.querySelectorAll('.topic-tab'));
    tabButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        navigateTo(topicId, btn.dataset.tab, { focusTab: true });
      });
      btn.addEventListener('keydown', (e) => {
        let nextIdx = null;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabButtons.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabButtons.length - 1;

        if (nextIdx !== null) {
          e.preventDefault();
          navigateTo(topicId, tabButtons[nextIdx].dataset.tab, { focusTab: true });
        }
      });
    });

    const panel = document.getElementById('topic-panel');
    if (state.tab === 'teoria') renderTheoryTab(panel, topic);
    else if (state.tab === 'ejercicios') renderExercisesTab(panel, topic);
    else if (state.tab === 'test') renderQuizTab(panel, topic);
    else if (state.tab === 'glosario') renderGlossaryTab(panel, topic);
  }

  /* ========================================================================
     Pestaña 1: Teoría y Conceptos Clave + Simulador interactivo de η²
     ======================================================================== */
  function renderTheoryTab(panel, topic) {
    const prog = ensureTopicProgress(topic.id);
    const isRead = Boolean(prog.theoryRead);

    const tocHtml = `
      <nav class="toc-box" aria-label="Contenidos del tema">
        <div class="toc-title">Índice de contenidos</div>
        <ul class="toc-list">
          ${topic.sections.map((sec, i) => `
            <li><a href="#sec-${sec.id}">${i + 1}. ${sec.title}</a></li>
          `).join('')}
        </ul>
      </nav>
    `;

    const sectionsHtml = topic.sections.map(sec => `
      <section id="sec-${sec.id}">
        <h2 class="section-heading">${sec.title}</h2>
        ${sec.blocks.map(renderBlock).join('')}
      </section>
    `).join('');

    panel.innerHTML = `
      ${tocHtml}
      ${sectionsHtml}
      <div class="section-footer">
        <button id="btn-mark-read" class="btn ${isRead ? 'btn-secondary' : 'btn-primary'}" aria-pressed="${isRead ? 'true' : 'false'}">
          ${isRead ? '✓ Teoría marcada como estudiada' : 'Marcar teoría como estudiada'}
        </button>
        <button id="btn-next-exercises" class="btn btn-secondary">
          Continuar a Ejercicios paso a paso →
        </button>
      </div>
    `;

    // Vincular simulador interactivo si existe
    const slider = panel.querySelector('#eta-lab-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        state.etaLabIndex = Number(e.target.value);
        updateEtaLab(panel, topic.etaLabScenarios[state.etaLabIndex]);
      });
      updateEtaLab(panel, topic.etaLabScenarios[state.etaLabIndex]);
    }

    const btnRead = panel.querySelector('#btn-mark-read');
    if (btnRead) {
      btnRead.addEventListener('click', () => {
        const topicProg = ensureTopicProgress(topic.id);
        topicProg.theoryRead = !topicProg.theoryRead;
        saveProgress();
        const nowRead = topicProg.theoryRead;
        btnRead.classList.toggle('btn-secondary', nowRead);
        btnRead.classList.toggle('btn-primary', !nowRead);
        btnRead.setAttribute('aria-pressed', String(nowRead));
        btnRead.textContent = nowRead ? '✓ Teoría marcada como estudiada' : 'Marcar teoría como estudiada';
      });
    }

    const btnNext = panel.querySelector('#btn-next-exercises');
    if (btnNext) {
      btnNext.addEventListener('click', () => navigateTo(topic.id, 'ejercicios', { focusMain: true }));
    }
  }

  function renderBlock(block) {
    switch (block.type) {
      case 'subheading':
        return `<h3 class="subsection-heading">${block.text}</h3>`;
      case 'paragraph':
        return `<p>${block.html}</p>`;
      case 'list':
        return `<ul class="clean-list">${block.items.map(it => `<li>${it}</li>`).join('')}</ul>`;
      case 'callout':
        return `
          <div class="callout ${block.variant || 'definition'}">
            <div class="callout-label">${block.label}</div>
            ${block.html}
          </div>
        `;
      case 'formula':
        return `
          <div class="callout formula">
            <div class="callout-label">${block.label}</div>
            <div class="formula-display" tabindex="0" role="region" aria-label="${escapeAttr(block.label || 'Fórmula matemática')}">${block.math}</div>
            ${block.caption ? `<p style="margin-top:8px;font-size:14px;color:var(--text-secondary);">${block.caption}</p>` : ''}
          </div>
        `;
      case 'table':
        return `
          <div class="table-wrap" tabindex="0" role="region" aria-label="${escapeAttr(block.caption || 'Tabla de datos')}">
            <table class="academic-table">
              ${block.caption ? `<caption>${block.caption}</caption>` : ''}
              <thead>
                <tr>
                  ${block.headers.map((h, i) => `<th scope="col" class="${block.numericCols && block.numericCols.includes(i) ? 'num' : ''}">${h}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${block.rows.map(row => {
                  const isSummary = row.summary;
                  const cells = Array.isArray(row) ? row : row.cells;
                  return `<tr class="${isSummary ? 'summary-row' : ''}">
                    ${cells.map((c, i) => `<td class="${block.numericCols && block.numericCols.includes(i) ? 'num' : ''}">${c}</td>`).join('')}
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        `;
      case 'code':
        return `
          <div class="code-block-wrap">
            ${block.label ? `<div class="code-block-header">${block.label}</div>` : ''}
            <pre class="code-block" tabindex="0" role="region" aria-label="${escapeAttr(block.label || 'Sintaxis SPSS')}">${block.code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
          </div>
          ${block.caption ? `<div class="table-caption">${block.caption}</div>` : ''}
        `;
      case 'eta-lab':
        return `
          <div class="interactive-lab">
            <div class="lab-header">
              <h3>Simulador interactivo: cómo varía $\\hat{\\eta}_A^2$ al separarse las medias</h3>
              <span class="lab-tag">Interactivo · $a=2,\\ n=4,\\ \\bar{Y}=11,\\ SC_{\\text{total}}=200$</span>
            </div>
            <p style="font-size:14px;color:var(--text-secondary);margin-bottom:8px;">
              Desliza el control entre los 6 resultados de los apuntes y observa cómo, manteniendo $SC_{\\text{total}} = 200$ fija,
              al separarse las medias de $a_1$ y $a_2$ crece $SC_A$, se reduce $SC_{\\text{error}}$ y $\\hat{\\eta}_A^2$ pasa de $0$ a $1$.
            </p>
            <div class="lab-slider-row">
              <span style="font-size:12.5px;color:var(--text-muted);" aria-hidden="true">Sin efecto</span>
              <input id="eta-lab-slider" type="range" min="0" max="5" step="1" value="${state.etaLabIndex}" aria-label="Seleccionar escenario de tamaño del efecto" />
              <span style="font-size:12.5px;color:var(--text-muted);" aria-hidden="true">Efecto total</span>
            </div>
            <div class="lab-metrics" aria-live="polite" aria-atomic="true">
              <div class="lab-metric">
                <div class="lab-metric-label">Escenario</div>
                <div class="lab-metric-value" id="lab-name">4º</div>
              </div>
              <div class="lab-metric">
                <div class="lab-metric-label">Medias ($\\bar{Y}_{a_1}$ / $\\bar{Y}_{a_2}$)</div>
                <div class="lab-metric-value" id="lab-means">8 / 14</div>
              </div>
              <div class="lab-metric">
                <div class="lab-metric-label">Efectos ($\\hat{\\alpha}_1$ / $\\hat{\\alpha}_2$)</div>
                <div class="lab-metric-value" id="lab-alphas">-3 / +3</div>
              </div>
              <div class="lab-metric">
                <div class="lab-metric-label">$SC_A$ / $SC_{\\text{error}}$</div>
                <div class="lab-metric-value" id="lab-scs">72 / 128</div>
              </div>
              <div class="lab-metric highlight">
                <div class="lab-metric-label">Eta cuadrado ($\\hat{\\eta}_A^2$)</div>
                <div class="lab-metric-value" id="lab-eta">0,360</div>
              </div>
            </div>
            <div class="lab-stacked-bar" aria-hidden="true">
              <div class="lab-bar-a" id="lab-bar-a" style="width: 36%"></div>
              <div class="lab-bar-e" id="lab-bar-e" style="width: 64%"></div>
            </div>
            <div class="lab-legend">
              <span><span class="legend-dot" style="background:var(--accent)"></span>Varianza explicada por A (<strong id="lab-pct-a">36%</strong>)</span>
              <span><span class="legend-dot" style="background:var(--border-strong)"></span>Varianza de error (<strong id="lab-pct-e">64%</strong>)</span>
            </div>
          </div>
        `;
      default:
        return '';
    }
  }

  function updateEtaLab(panel, scenario) {
    if (!scenario) return;
    const pctA = Math.round(scenario.eta * 100);
    const pctE = 100 - pctA;
    const etaText = scenario.eta.toFixed(3).replace('.', ',');
    const set = (id, val) => {
      const el = panel.querySelector('#' + id);
      if (el) el.textContent = val;
    };
    set('lab-name', scenario.label);
    set('lab-means', `${scenario.m1} / ${scenario.m2}`);
    set('lab-alphas', `${scenario.a1} / ${scenario.a2 > 0 ? '+' + scenario.a2 : scenario.a2}`);
    set('lab-scs', `${scenario.scA} / ${scenario.scE}`);
    set('lab-eta', etaText);
    set('lab-pct-a', pctA + '%');
    set('lab-pct-e', pctE + '%');

    const slider = panel.querySelector('#eta-lab-slider');
    if (slider) {
      slider.setAttribute(
        'aria-valuetext',
        `Escenario ${scenario.label}, medias ${scenario.m1} y ${scenario.m2}, eta cuadrado ${etaText} (${pctA}% varianza explicada)`
      );
    }

    const barA = panel.querySelector('#lab-bar-a');
    const barE = panel.querySelector('#lab-bar-e');
    if (barA) barA.style.width = pctA + '%';
    if (barE) barE.style.width = pctE + '%';
  }

  /* ========================================================================
     Pestaña 2: Ejercicios explicados paso a paso
     ======================================================================== */
  const revealedSteps = {}; // { exerciseId: numberOfVisibleSteps }

  function renderExercisesTab(panel, topic) {
    const completed = ensureTopicProgress(topic.id).completedExercises;

    panel.innerHTML = `
      <h2 class="sr-only">Ejercicios explicados paso a paso</h2>
      <p class="page-lead" style="margin-bottom:20px;">
        ${topic.exercisesIntro || 'Ejercicios y casos prácticos resueltos a partir de los apuntes completos y materiales de la asignatura. Intenta resolver cada paso antes de revelarlo; al final de cada problema tienes las respuestas comprobadas.'}
      </p>
      <div id="exercises-list">
        ${topic.exercises.map(ex => renderExerciseCard(ex, Boolean(completed[ex.id]))).join('')}
      </div>
      <div class="section-footer">
        <button id="btn-back-theory" class="btn btn-secondary">← Volver a Teoría</button>
        <button id="btn-go-test" class="btn btn-primary">Ir al Test de autoevaluación →</button>
      </div>
    `;

    attachExerciseEvents(panel, topic);

    panel.querySelector('#btn-back-theory')?.addEventListener('click', () => navigateTo(topic.id, 'teoria', { focusMain: true }));
    panel.querySelector('#btn-go-test')?.addEventListener('click', () => navigateTo(topic.id, 'test', { focusMain: true }));
  }

  function renderExerciseCard(ex, isDone) {
    const count = revealedSteps[ex.id] || 0;
    const total = ex.steps.length;
    const visibleSteps = ex.steps.slice(0, count);

    return `
      <article class="exercise-card" data-ex-id="${ex.id}">
        <div class="exercise-head">
          <span class="exercise-badge">${ex.code} · ${ex.category}</span>
          ${isDone ? '<span class="status-pill ready">Completado</span>' : ''}
        </div>
        <h3 class="exercise-title">${ex.title}</h3>
        <div class="exercise-statement">
          ${ex.statementHtml}
          ${ex.questions && ex.questions.length ? `
            <ol class="exercise-questions" type="a">
              ${ex.questions.map(q => `<li>${q}</li>`).join('')}
            </ol>
          ` : ''}
        </div>

        <div class="steps-container" aria-live="polite">
          ${visibleSteps.map((st) => `
            <div class="step-item ${st.isFinal ? 'final-answer' : ''}">
              <div class="step-title">${st.title}</div>
              <div>${st.html}</div>
            </div>
          `).join('')}
        </div>

        <div class="exercise-controls">
          ${count < total ? `
            <button class="btn btn-primary btn-sm" data-action="next" data-id="${ex.id}">
              ${count === 0 ? 'Mostrar Paso 1' : `Mostrar Paso ${count + 1}`}
            </button>
            <button class="btn btn-secondary btn-sm" data-action="all" data-id="${ex.id}">
              Ver solución completa
            </button>
          ` : `
            <button class="btn btn-secondary btn-sm" data-action="reset" data-id="${ex.id}">
              Ocultar pasos para reintentar
            </button>
          `}
          <span class="step-counter">${count} / ${total} pasos</span>
        </div>
      </article>
    `;
  }

  function attachExerciseEvents(panel, topic) {
    const list = panel.querySelector('#exercises-list');
    if (!list) return;

    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.exercise-controls button[data-action]');
      if (!btn) return;

      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const ex = topic.exercises.find(item => item.id === id);
      if (!ex) return;

      if (action === 'next') {
        revealedSteps[id] = Math.min((revealedSteps[id] || 0) + 1, ex.steps.length);
      } else if (action === 'all') {
        revealedSteps[id] = ex.steps.length;
      } else if (action === 'reset') {
        revealedSteps[id] = 0;
      }

      const topicProg = ensureTopicProgress(topic.id);
      if (revealedSteps[id] === ex.steps.length) {
        topicProg.completedExercises[id] = true;
        saveProgress();
      }

      const card = list.querySelector(`article[data-ex-id="${id}"]`);
      if (card) {
        const isDone = Boolean(topicProg.completedExercises[id]);
        const wrapper = document.createElement('div');
        wrapper.innerHTML = renderExerciseCard(ex, isDone).trim();
        const newCard = wrapper.firstElementChild;
        card.replaceWith(newCard);
        renderMath(newCard);

        const nextFocusSelector = revealedSteps[id] < ex.steps.length
          ? 'button[data-action="next"]'
          : 'button[data-action="reset"]';
        const focusTarget = newCard.querySelector(nextFocusSelector);
        if (focusTarget) focusTarget.focus({ preventScroll: true });
      }
    });
  }

  /* ========================================================================
     Pestaña 3: Test interactivo con explicación completa (aciertos y fallos)
     ======================================================================== */
  function computeQuizStats(topic, answers) {
    const total = topic.quiz.length;
    let answered = 0;
    let correct = 0;
    let wrong = 0;

    topic.quiz.forEach(q => {
      if (answers[q.id] !== undefined) {
        answered++;
        if (answers[q.id] === q.correctIndex) correct++;
        else wrong++;
      }
    });

    return { total, answered, correct, wrong, unanswered: total - answered };
  }

  function updateQuizToolbar(panel, topic) {
    const answers = ensureTopicProgress(topic.id).quizAnswers;
    const stats = computeQuizStats(topic, answers);

    const setEl = (sel, text) => {
      const el = panel.querySelector(sel);
      if (el) el.textContent = text;
    };

    setEl('#quiz-stat-answered', `${stats.answered}/${stats.total}`);
    setEl('#quiz-stat-correct', String(stats.correct));
    setEl('#quiz-stat-wrong', String(stats.wrong));

    setEl('button[data-qfilter="all"]', `Todas (${stats.total})`);
    setEl('button[data-qfilter="wrong"]', `Falladas (${stats.wrong})`);
    setEl('button[data-qfilter="unanswered"]', `Sin responder (${stats.unanswered})`);

    const resetBtn = panel.querySelector('#btn-reset-quiz');
    if (resetBtn) {
      resetBtn.hidden = stats.answered === 0;
      if (stats.answered === 0) {
        state.resetQuizPending = false;
        resetBtn.textContent = 'Reiniciar test';
      }
    }
  }

  function renderQuizTab(panel, topic, options) {
    const answers = ensureTopicProgress(topic.id).quizAnswers;
    const stats = computeQuizStats(topic, answers);

    const filtered = topic.quiz.filter(q => {
      if (state.quizFilter === 'wrong') return answers[q.id] !== undefined && answers[q.id] !== q.correctIndex;
      if (state.quizFilter === 'unanswered') return answers[q.id] === undefined || state.sessionAnsweredIds.has(q.id);
      return true;
    });

    panel.innerHTML = `
      <h2 class="sr-only">Test de autoevaluación</h2>
      <div class="quiz-toolbar">
        <div class="quiz-stats" aria-live="polite">
          <span class="quiz-stat">Respondidas: <strong id="quiz-stat-answered">${stats.answered}/${stats.total}</strong></span>
          <span class="quiz-stat ok">Aciertos: <strong id="quiz-stat-correct">${stats.correct}</strong></span>
          <span class="quiz-stat ko">Fallos: <strong id="quiz-stat-wrong">${stats.wrong}</strong></span>
        </div>
        <div class="quiz-filters" role="group" aria-label="Filtrar preguntas del test">
          <button class="btn btn-sm ${state.quizFilter === 'all' ? 'btn-primary' : 'btn-secondary'}" data-qfilter="all" aria-pressed="${state.quizFilter === 'all' ? 'true' : 'false'}">Todas (${stats.total})</button>
          <button class="btn btn-sm ${state.quizFilter === 'wrong' ? 'btn-primary' : 'btn-secondary'}" data-qfilter="wrong" aria-pressed="${state.quizFilter === 'wrong' ? 'true' : 'false'}">Falladas (${stats.wrong})</button>
          <button class="btn btn-sm ${state.quizFilter === 'unanswered' ? 'btn-primary' : 'btn-secondary'}" data-qfilter="unanswered" aria-pressed="${state.quizFilter === 'unanswered' ? 'true' : 'false'}">Sin responder (${stats.unanswered})</button>
          <button class="btn btn-sm btn-ghost" id="btn-reset-quiz" ${stats.answered === 0 ? 'hidden' : ''}>${state.resetQuizPending ? '¿Confirmar reinicio?' : 'Reiniciar test'}</button>
        </div>
      </div>

      <div id="quiz-list">
        ${filtered.length === 0 ? `
          <div class="callout definition">
            <div class="callout-label">Sin preguntas en este filtro</div>
            <p>${state.quizFilter === 'wrong' ? '¡No tienes ninguna pregunta fallada en este momento!' : 'Ya has respondido todas las preguntas del tema.'}</p>
          </div>
        ` : filtered.map((q) => renderQuestionCard(q, topic.quiz.indexOf(q) + 1, answers[q.id])).join('')}
      </div>
    `;

    panel.querySelectorAll('button[data-qfilter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.quizFilter = btn.dataset.qfilter;
        state.sessionAnsweredIds.clear();
        state.resetQuizPending = false;
        renderQuizTab(panel, topic, { focusFilter: state.quizFilter });
        renderMath(panel);
      });
    });

    const resetBtn = panel.querySelector('#btn-reset-quiz');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (!state.resetQuizPending) {
          state.resetQuizPending = true;
          resetBtn.textContent = '¿Confirmar reinicio?';
          resetBtn.setAttribute('aria-label', 'Confirmar reinicio del test: borra todas tus respuestas');
          return;
        }
        const topicProg = ensureTopicProgress(topic.id);
        topicProg.quizAnswers = {};
        state.quizFilter = 'all';
        state.sessionAnsweredIds.clear();
        state.resetQuizPending = false;
        saveProgress();
        renderQuizTab(panel, topic, { focusFilter: 'all' });
        renderMath(panel);
      });
      resetBtn.addEventListener('blur', () => {
        if (state.resetQuizPending) {
          state.resetQuizPending = false;
          resetBtn.textContent = 'Reiniciar test';
          resetBtn.removeAttribute('aria-label');
        }
      });
    }

    const quizList = panel.querySelector('#quiz-list');
    if (quizList) {
      quizList.addEventListener('click', (e) => {
        const btn = e.target.closest('.option-btn[data-qid]');
        if (!btn || btn.disabled) return;

        const qId = btn.dataset.qid;
        const optIdx = Number(btn.dataset.optIdx);
        const qIndex = topic.quiz.findIndex(item => item.id === qId);
        if (qIndex === -1) return;
        const q = topic.quiz[qIndex];

        const topicProg = ensureTopicProgress(topic.id);
        topicProg.quizAnswers[qId] = optIdx;
        if (state.quizFilter === 'unanswered') {
          state.sessionAnsweredIds.add(qId);
        }
        state.resetQuizPending = false;
        saveProgress();

        const oldCard = quizList.querySelector(`article#q-${qId}`);
        if (oldCard) {
          const wrapper = document.createElement('div');
          wrapper.innerHTML = renderQuestionCard(q, qIndex + 1, optIdx).trim();
          const newCard = wrapper.firstElementChild;
          oldCard.replaceWith(newCard);
          renderMath(newCard);

          const feedbackPanel = newCard.querySelector('.feedback-panel');
          if (feedbackPanel) feedbackPanel.focus({ preventScroll: true });
        }

        updateQuizToolbar(panel, topic);
      });
    }

    if (options && options.focusFilter) {
      const targetFilter = panel.querySelector(`button[data-qfilter="${options.focusFilter}"]`);
      if (targetFilter) targetFilter.focus({ preventScroll: true });
    }
  }

  function renderQuestionCard(q, displayNumber, selectedIdx) {
    const isAnswered = selectedIdx !== undefined;
    const isCorrect = isAnswered && selectedIdx === q.correctIndex;
    const letters = ['A', 'B', 'C', 'D'];

    return `
      <article class="question-card" id="q-${q.id}">
        <div class="question-meta">
          <span class="question-num">PREGUNTA ${String(displayNumber).padStart(2, '0')}</span>
          <span class="question-tag">${q.tag}</span>
        </div>
        <h3 class="question-stem">${q.stem}</h3>

        <div class="options-list">
          ${q.options.map((opt, idx) => {
            let cls = '';
            if (isAnswered) {
              if (idx === q.correctIndex) cls = 'is-correct';
              else if (idx === selectedIdx) cls = 'is-wrong';
              else cls = 'is-dimmed';
            }
            return `
              <button class="option-btn ${cls}" data-qid="${q.id}" data-opt-idx="${idx}" ${isAnswered ? 'disabled' : ''}>
                <span class="option-letter" aria-hidden="true">${letters[idx]}</span>
                <span>${opt.text}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${isAnswered ? `
          <div class="feedback-panel ${isCorrect ? 'correct' : 'incorrect'}" role="status" aria-live="polite" tabindex="-1">
            <div class="feedback-verdict">
              ${isCorrect
                ? `✓ Respuesta correcta (${letters[q.correctIndex]})`
                : `✗ Has elegido la ${letters[selectedIdx]}, pero la correcta es la ${letters[q.correctIndex]}`
              }
            </div>
            <div class="feedback-breakdown">
              <div class="feedback-breakdown-title">Análisis completo de todas las opciones</div>
              ${q.options.map((opt, idx) => {
                const isRowCorrect = idx === q.correctIndex;
                const isRowSelected = idx === selectedIdx;
                const statusLabel = isRowCorrect ? 'Correcta' : 'Incorrecta';
                const chosenLabel = isRowSelected ? ' · Tu elección' : '';
                return `
                  <div class="breakdown-item ${isRowCorrect ? 'correct-row' : 'wrong-row'} ${isRowSelected ? 'is-selected' : ''}">
                    <span class="breakdown-badge">${letters[idx]} · ${statusLabel}${chosenLabel}</span>
                    <span>${opt.explanation}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </article>
    `;
  }

  /* ========================================================================
     Pestaña 4: Glosario buscable
     ======================================================================== */
  function renderGlossaryTab(panel, topic) {
    panel.innerHTML = `
      <h2 class="sr-only">Glosario de términos</h2>
      <label for="glossary-search" class="sr-only">Buscar concepto, símbolo o fórmula en el glosario</label>
      <input
        type="search"
        id="glossary-search"
        class="glossary-search"
        placeholder="Buscar concepto, símbolo o fórmula (ej. parámetro, eta cuadrado, grados de libertad)..."
        value="${state.glossaryQuery.replace(/"/g, '&quot;')}"
      />
      <div id="glossary-results" class="glossary-list" aria-live="polite"></div>
    `;

    const input = panel.querySelector('#glossary-search');
    const results = panel.querySelector('#glossary-results');

    function updateList() {
      const q = state.glossaryQuery.trim().toLowerCase();
      const items = topic.glossary.filter(item =>
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
      );

      if (items.length === 0) {
        results.innerHTML = `<div class="callout definition"><div class="callout-label">Sin resultados</div><p>No se encontraron términos que coincidan con "${state.glossaryQuery}".</p></div>`;
      } else {
        results.innerHTML = items.map(item => `
          <article class="glossary-card">
            <h3 class="glossary-term">${item.term}</h3>
            <p class="glossary-def">${item.definition}</p>
          </article>
        `).join('');
      }
      renderMath(results);
    }

    input.addEventListener('input', (e) => {
      state.glossaryQuery = e.target.value;
      updateList();
    });

    updateList();
  }

  /* ========================================================================
     Inicialización
     ======================================================================== */
  function init() {
    initTheme();
    syncSidebarMode();

    if (typeof mobileMediaQuery.addEventListener === 'function') {
      mobileMediaQuery.addEventListener('change', syncSidebarMode);
    } else if (typeof mobileMediaQuery.addListener === 'function') {
      mobileMediaQuery.addListener(syncSidebarMode);
    }

    document.addEventListener('keydown', handleSidebarKeydown);
    document.getElementById('menu-toggle')?.addEventListener('click', () => setSidebarOpen(true));
    document.getElementById('sidebar-close')?.addEventListener('click', () => setSidebarOpen(false, { restoreFocus: true }));
    document.getElementById('sidebar-overlay')?.addEventListener('click', () => setSidebarOpen(false, { restoreFocus: true }));

    document.getElementById('brand-link')?.addEventListener('click', (e) => {
      e.preventDefault();
      setSidebarOpen(false, { restoreFocus: false });
      navigateTo('home', null, { focusMain: true });
    });

    document.querySelector('.nav-home')?.addEventListener('click', () => {
      setSidebarOpen(false, { restoreFocus: false });
      navigateTo('home', null, { focusMain: true });
    });

    document.querySelectorAll('.mobile-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.view !== 'home') {
          navigateTo(state.view, btn.dataset.tab, { focusMain: true });
        }
      });
    });

    updateDocumentTitle();
    renderSidebar();
    renderMain();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
