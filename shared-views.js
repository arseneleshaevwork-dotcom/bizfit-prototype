// Интерактивное ядро экранов БизФит для всех трёх вариантов прототипа.
// Полный функционал: Дашборд, Бизнес-InBody, 7 направлений, Заявки и КП, Коворкинг + QR, Подписка, ИИ-ассистент, Панель руководителя.

window.createBizFitApp = function(config) {
  const data = JSON.parse(JSON.stringify(window.BIZFIT_DATA));
  const icons = window.BIZFIT_DATA.icons;

  const state = {
    mode: "client", // "client" | "admin"
    page: "dashboard",
    onboardingTab: "voice", // "voice" | "form"
    voiceStep: 0,
    voiceRecording: false,
    onboardingCompany: "ООО «Вектор Логистика»",
    onboardingInn: "7724418920",
    selectedDirectionId: null,
    toast: null,
    mobilePreview: false,
    bookings: [
      { id: "BK-201", title: "Рабочее место в открытой зоне", date: "19 декабря, 10:00–18:00", status: "Подтверждено" }
    ],
    chat: [
      {
        role: "assistant",
        text: "Готов помочь по ООО «Вектор Логистика». Сейчас главный приоритет по диагностике — «Закупки и тендеры» (42/100) и «IT, интеграции и ИИ» (48/100). Что разберём?"
      }
    ],
    data
  };

  function getAvgScore() {
    const sum = state.data.directions.reduce((acc, d) => acc + d.score, 0);
    return Math.round(sum / state.data.directions.length);
  }

  function getPlan() {
    return state.data.plans.find(p => p.id === state.data.company.planId) || state.data.plans[1];
  }

  function getActiveGoal() {
    return state.data.goalTracks.find(g => g.id === state.data.company.activeGoalId) || state.data.goalTracks[0];
  }

  function getGoalProgress(goal) {
    const done = goal.steps.filter(s => s.done).length;
    const total = goal.steps.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const nextStep = goal.steps.find(s => !s.done) || null;
    return { done, total, pct, nextStep };
  }

  function showToast(msg) {
    state.toast = msg;
    renderToast();
    clearTimeout(window.__bfToastTimer);
    window.__bfToastTimer = setTimeout(() => {
      state.toast = null;
      renderToast();
    }, 3200);
  }

  function renderToast() {
    let el = document.getElementById("bf-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "bf-toast";
      el.className = "bf-toast";
      document.body.appendChild(el);
    }
    if (state.toast) {
      el.textContent = state.toast;
      el.classList.add("is-visible");
    } else {
      el.classList.remove("is-visible");
    }
  }

  function statusClass(status) {
    if (status === "critical") return "is-critical";
    if (status === "warning") return "is-warning";
    return "is-good";
  }

  function renderClientDashboard() {
    const avg = getAvgScore();
    const plan = getPlan();
    const sorted = [...state.data.directions].sort((a, b) => a.score - b.score);
    const radar = window.BIZFIT_DATA.buildRadarSVG(state.data.directions, config.radarOpts);

    return `
      <div class="bf-header-row">
        <div>
          <h1 class="bf-title">Обзор бизнеса</h1>
          <p class="bf-subtitle">${state.data.company.name} · ИНН <span class="mono">${state.data.company.inn}</span> · ${state.data.company.segment}</p>
        </div>
        <div class="bf-actions">
          <button class="bf-btn bf-btn-secondary" data-nav="diagnostic">Обновить диагностику</button>
          <button class="bf-btn bf-btn-primary" data-nav="directions">Подать заявку в МФЦ</button>
        </div>
      </div>

      <div class="bf-kpi-grid">
        <div class="bf-stat-card">
          <div class="bf-stat-label">Индекс БизФит</div>
          <div class="bf-stat-value mono">${avg} <span class="bf-stat-unit">/ 100</span></div>
          <div class="bf-stat-meta">+6 пунктов к сентябрю</div>
        </div>
        <div class="bf-stat-card">
          <div class="bf-stat-label">Активных заявок</div>
          <div class="bf-stat-value mono">${state.data.requests.length}</div>
          <div class="bf-stat-meta">1 КП ждёт согласования</div>
        </div>
        <div class="bf-stat-card">
          <div class="bf-stat-label">Слоты к экспертам</div>
          <div class="bf-stat-value mono">${state.data.company.slotsLeft} <span class="bf-stat-unit">из ${state.data.company.slotsTotal}</span></div>
          <div class="bf-stat-meta">Доступно в этом месяце</div>
        </div>
        <div class="bf-stat-card">
          <div class="bf-stat-label">Визиты в коворкинг</div>
          <div class="bf-stat-value mono">${state.data.company.coworkingLeft} <span class="bf-stat-unit">из ${state.data.company.coworkingTotal}</span></div>
          <div class="bf-stat-meta">Тариф «${plan.name}»</div>
        </div>
      </div>

      ${(() => {
        const goal = getActiveGoal();
        const prog = getGoalProgress(goal);
        return `
          <section class="bf-panel bf-goal-banner">
            <div class="bf-goal-banner-top">
              <div>
                <div class="bf-box-label" style="margin-bottom:4px;">Активный трек цели · ${goal.horizon}</div>
                <h2 class="bf-panel-title">${goal.title}</h2>
                <p class="bf-panel-sub">${prog.nextStep ? `Следующий шаг: ${prog.nextStep.title} (${prog.nextStep.dept})` : "Все этапы трека выполнены"}</p>
              </div>
              <div class="bf-goal-banner-right">
                <span class="mono bf-goal-pct">${prog.pct}% <span class="bf-muted">(${prog.done} из ${prog.total})</span></span>
                <button class="bf-btn bf-btn-primary bf-btn-sm" data-nav="goal">Открыть трек цели</button>
              </div>
            </div>
            <div class="bf-goal-bar"><span style="width:${prog.pct}%"></span></div>
          </section>
        `;
      })()}

      <div class="bf-main-split">
        <section class="bf-panel">
          <div class="bf-panel-head">
            <div>
              <h2 class="bf-panel-title">Карта здоровья по 7 направлениям</h2>
              <p class="bf-panel-sub">Данные диагностики «Бизнес-InBody» от 10 декабря 2026</p>
            </div>
            <button class="bf-link-btn" data-nav="diagnostic">Пройти заново</button>
          </div>
          <div class="bf-radar-layout">
            <div class="bf-radar-box">${radar}</div>
            <div class="bf-axis-list">
              ${state.data.directions.map(d => `
                <button class="bf-axis-row" data-open-dir="${d.id}">
                  <span class="bf-dot ${statusClass(d.status)}"></span>
                  <span class="bf-axis-name">${d.name}</span>
                  <span class="bf-axis-bar"><span style="width:${d.score}%"></span></span>
                  <span class="bf-axis-score mono">${d.score}</span>
                </button>
              `).join("")}
            </div>
          </div>
        </section>

        <section class="bf-panel">
          <div class="bf-panel-head">
            <div>
              <h2 class="bf-panel-title">Дорожная карта на 30 дней</h2>
              <p class="bf-panel-sub">Приоритеты по результатам диагностики</p>
            </div>
          </div>
          <div class="bf-stack">
            ${sorted.slice(0, 3).map((d, idx) => `
              <div class="bf-roadmap-item">
                <div class="bf-roadmap-top">
                  <span class="bf-roadmap-step mono">0${idx + 1}</span>
                  <span class="bf-roadmap-dir">${d.name}</span>
                  <span class="bf-badge ${statusClass(d.status)}">${d.score} / 100</span>
                </div>
                <p class="bf-roadmap-desc">${d.clubIncluded}</p>
                <div class="bf-roadmap-foot">
                  <span class="bf-muted">Эксперт: ${d.lead}</span>
                  <button class="bf-link-btn" data-book-dir="${d.id}">Записаться на слот</button>
                </div>
              </div>
            `).join("")}
          </div>
        </section>
      </div>

      <section class="bf-panel">
        <div class="bf-panel-head">
          <div>
            <h2 class="bf-panel-title">Текущие обращения и предложения</h2>
            <p class="bf-panel-sub">Единое окно статусов по всем отделам БизФит</p>
          </div>
          <button class="bf-link-btn" data-nav="requests">Все заявки</button>
        </div>
        <div class="bf-table-wrap">
          <table class="bf-table">
            <thead>
              <tr>
                <th>Номер</th>
                <th>Направление</th>
                <th>Задача</th>
                <th>Ответственный</th>
                <th>Статус</th>
                <th class="num">Условия</th>
              </tr>
            </thead>
            <tbody>
              ${state.data.requests.map(r => `
                <tr>
                  <td class="mono">${r.id}</td>
                  <td>${r.direction}</td>
                  <td><strong>${r.title}</strong></td>
                  <td class="bf-muted">${r.owner}</td>
                  <td><span class="bf-status-pill is-${r.stage}">${r.status}</span></td>
                  <td class="num mono">${r.offerAmount}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderOnboarding() {
    const voiceDialog = [
      { role: "assistant", text: "Добрый день. Введите или назовите ИНН компании — я подтяну базовые данные и задам 5 коротких вопросов, чтобы собрать карту здоровья бизнеса и ваш трек цели." },
      { role: "user", text: "ИНН 7724418920, занимаемся грузоперевозками и логистикой, 28 человек. Хотим выйти на тендеры и навести порядок в финансах." },
      { role: "assistant", text: "Данные по ООО «Вектор Логистика» загружены (выручка 142 млн ₽). Скажите, пробовали ли вы уже участвовать в торгах по 44-ФЗ или 223-ФЗ, и как сейчас ведёте управленческий учёт?" },
      { role: "user", text: "В тендеры пока не заходили, не понимаем с чего начать. Учёт ведём в таблицах вручную, иногда бывают кассовые разрывы." },
      { role: "assistant", text: "Понял. Профиль собран: главные точки роста — «Закупки и тендеры» (42/100), «IT и автоматизация» (48/100) и «Финансы» (58/100). Подобрал трек цели «Выйти на тендеры за 60 дней» и зарезервировал слоты к экспертам." }
    ];
    const shownCount = Math.min(voiceDialog.length, state.voiceStep + 2);

    return `
      <div class="bf-header-row">
        <div>
          <h1 class="bf-title">Входная группа БизФит</h1>
          <p class="bf-subtitle">Первый шаг при входе в экосистему: ассистент анализирует бизнес голосом или через анкету и собирает персональный трек</p>
        </div>
        <div class="bf-actions">
          <div class="bf-seg">
            <button class="bf-seg-btn ${state.onboardingTab === "voice" ? "is-active" : ""}" data-onb-tab="voice">Голосовой ИИ-ассистент</button>
            <button class="bf-seg-btn ${state.onboardingTab === "form" ? "is-active" : ""}" data-onb-tab="form">Анкета с ассистентом</button>
          </div>
        </div>
      </div>

      <div class="bf-main-split">
        <section class="bf-panel">
          ${state.onboardingTab === "voice" ? `
            <div class="bf-panel-head">
              <div>
                <h2 class="bf-panel-title">Голосовое интервью (3–5 минут)</h2>
                <p class="bf-panel-sub">ИИ-ассистент задаёт уточняющие вопросы, распознаёт слабые зоны и сам заполняет карточку компании</p>
              </div>
              <span class="bf-status-pill is-active">${state.voiceRecording ? "Идёт запись" : "Готов к диалогу"}</span>
            </div>

            <div class="bf-voice-bar">
              <button class="bf-btn ${state.voiceRecording ? "bf-btn-secondary" : "bf-btn-primary"}" data-action="voice-next">
                ${state.voiceRecording ? "Остановить запись" : (shownCount >= voiceDialog.length ? "Интервью завершено" : "Ответить голосом (следующий шаг)")}
              </button>
              <span class="bf-muted" style="font-size:12.5px;">Шаг ${Math.min(shownCount, voiceDialog.length)} из ${voiceDialog.length}</span>
            </div>

            <div class="bf-chat-log" style="max-height:340px;">
              ${voiceDialog.slice(0, shownCount).map(m => `
                <div class="bf-msg is-${m.role}">
                  <div class="bf-msg-author">${m.role === "assistant" ? "ИИ-интервьюер БизФит" : "Предприниматель (голос)"}</div>
                  <div class="bf-msg-body">${m.text}</div>
                </div>
              `).join("")}
            </div>
          ` : `
            <div class="bf-panel-head">
              <div>
                <h2 class="bf-panel-title">Интерактивное анкетирование</h2>
                <p class="bf-panel-sub">Быстрый ввод ИНН и выбор ключевых параметров компании</p>
              </div>
            </div>
            <div class="bf-stack">
              <div>
                <div class="bf-box-label">ИНН компании (автозаполнение из ФНС)</div>
                <input class="bf-input" style="width:100%;" value="${state.onboardingInn}" readonly>
              </div>
              <div>
                <div class="bf-box-label">Название и масштаб</div>
                <input class="bf-input" style="width:100%;" value="${state.onboardingCompany} · 28 сотрудников · 142 млн ₽/год" readonly>
              </div>
              <div>
                <div class="bf-box-label">Главная цель входа в БизФит</div>
                <div class="bf-diag-options">
                  ${state.data.goalTracks.slice(0, 3).map(g => `
                    <button class="bf-option-btn ${state.data.company.activeGoalId === g.id ? "is-selected" : ""}" data-select-goal="${g.id}">${g.title} (${g.horizon})</button>
                  `).join("")}
                </div>
              </div>
            </div>
          `}
        </section>

        <section class="bf-panel bf-sticky-panel">
          <div class="bf-panel-head">
            <div>
              <h2 class="bf-panel-title">Что соберёт система на выходе</h2>
              <p class="bf-panel-sub">Автоматически после входного интервью</p>
            </div>
          </div>
          <div class="bf-stack" style="margin-bottom:16px;">
            <div class="bf-included-box">
              <div class="bf-box-label">1. Единая карточка компании</div>
              <div style="font-size:13px;">Реквизиты по ИНН, масштаб, выручка и риски — видны сразу всем 7 отделам.</div>
            </div>
            <div class="bf-included-box">
              <div class="bf-box-label">2. Индекс БизФит и 3 красные зоны</div>
              <div style="font-size:13px;">Оценка по 7 направлениям без ручного заполнения длинных анкет.</div>
            </div>
            <div class="bf-included-box">
              <div class="bf-box-label">3. Персональный трек цели и слоты</div>
              <div style="font-size:13px;">Пошаговый маршрут с нужными отделами и запись к куратору.</div>
            </div>
          </div>
          <button class="bf-btn bf-btn-primary bf-btn-full" data-action="finish-onboarding">Завершить вход и открыть мой трек</button>
        </section>
      </div>
    `;
  }

  function renderGoalTrack() {
    const goal = getActiveGoal();
    const prog = getGoalProgress(goal);

    return `
      <div class="bf-header-row">
        <div>
          <h1 class="bf-title">Трек достижения цели</h1>
          <p class="bf-subtitle">Выберите задачу, с которой вы пришли в БизФит — платформа соберёт маршрут по нужным отделам</p>
        </div>
        <div class="bf-actions">
          <span class="bf-index-chip">Прогресс: <strong class="mono">${prog.pct}%</strong> (${prog.done} из ${prog.total})</span>
        </div>
      </div>

      <div class="bf-goal-selector">
        ${state.data.goalTracks.map(g => {
          const p = getGoalProgress(g);
          const active = g.id === goal.id;
          return `
            <button class="bf-goal-pill ${active ? "is-active" : ""}" data-select-goal="${g.id}">
              <div class="bf-goal-pill-top">
                <span class="bf-muted">${g.horizon}</span>
                <span class="mono">${p.pct}%</span>
              </div>
              <div class="bf-goal-pill-title">${g.title}</div>
            </button>
          `;
        }).join("")}
      </div>

      <div class="bf-main-split">
        <section class="bf-panel">
          <div class="bf-panel-head">
            <div>
              <h2 class="bf-panel-title">${goal.title}</h2>
              <p class="bf-panel-sub">${goal.summary}</p>
            </div>
            <span class="bf-status-pill is-scheduled">${goal.horizon}</span>
          </div>

          <div class="bf-goal-progress-wrap">
            <div class="bf-goal-progress-head">
              <span class="bf-muted">Выполнено этапов: <strong class="mono" style="color:var(--text)">${prog.done} из ${prog.total}</strong></span>
              <span class="mono" style="font-weight:600;">${prog.pct}%</span>
            </div>
            <div class="bf-goal-bar"><span style="width:${prog.pct}%"></span></div>
          </div>

          <div class="bf-track-list">
            ${goal.steps.map((step, idx) => `
              <div class="bf-track-step ${step.done ? "is-done" : ""}">
                <button class="bf-step-check ${step.done ? "is-checked" : ""}" data-toggle-step="${goal.id}:${step.id}" title="Отметить этап">
                  ${step.done ? icons.check : `<span class="mono">${idx + 1}</span>`}
                </button>
                <div class="bf-step-body">
                  <div class="bf-step-title">${step.title}</div>
                  <div class="bf-step-meta">
                    <span>${step.dept}</span>
                    <span>·</span>
                    <span class="bf-muted">${step.format}</span>
                  </div>
                </div>
                <div class="bf-step-act">
                  ${step.done
                    ? `<span class="bf-status-pill is-active">Выполнено</span>`
                    : `<button class="bf-btn bf-btn-secondary bf-btn-sm" data-launch-step="${step.deptId}|${step.dept}|${step.title}|${step.format}">Запустить этап</button>`
                  }
                </div>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="bf-panel bf-sticky-panel">
          <div class="bf-panel-head">
            <div>
              <h2 class="bf-panel-title">Паспорт цели</h2>
              <p class="bf-panel-sub">Что получит бизнес в результате</p>
            </div>
          </div>
          <div class="bf-included-box" style="margin-bottom:16px;">
            <div class="bf-box-label">Целевой результат</div>
            <p class="bf-included-text" style="margin-bottom:0;">${goal.targetMetric}</p>
          </div>
          <div class="bf-box-label">Задействованные отделы БизФит</div>
          <div class="bf-dept-tags">
            ${goal.departments.map(d => `<span class="bf-badge">${d}</span>`).join("")}
          </div>
          <div class="bf-diag-summary">
            <div class="bf-summary-row">
              <span>Ведущий трекер</span>
              <span>${state.data.company.curator}</span>
            </div>
            <div class="bf-summary-row">
              <span>Срок маршрута</span>
              <span class="mono">${goal.horizon}</span>
            </div>
          </div>
          <button class="bf-btn bf-btn-primary bf-btn-full" data-nav="assistant">Обсудить трек с ассистентом</button>
        </section>
      </div>
    `;
  }

  function renderDiagnostic() {
    const avg = getAvgScore();
    const radar = window.BIZFIT_DATA.buildRadarSVG(state.data.directions, config.radarOpts);

    return `
      <div class="bf-header-row">
        <div>
          <h1 class="bf-title">Диагностика «Бизнес-InBody»</h1>
          <p class="bf-subtitle">Оцените текущее состояние по 7 направлениям — индекс и дорожная карта пересчитаются сразу</p>
        </div>
        <div class="bf-actions">
          <span class="bf-index-chip">Текущий индекс: <strong class="mono">${avg} / 100</strong></span>
        </div>
      </div>

      <div class="bf-main-split">
        <section class="bf-panel">
          <div class="bf-stack">
            ${state.data.directions.map((d, i) => `
              <div class="bf-diag-card">
                <div class="bf-diag-head">
                  <span class="bf-diag-title"><span class="mono bf-muted">${i + 1}.</span> ${d.name}</span>
                  <span class="bf-badge ${statusClass(d.status)} mono">${d.score} / 100</span>
                </div>
                <p class="bf-diag-q">${d.question}</p>
                <div class="bf-diag-options">
                  ${d.options.map(opt => {
                    const active = Math.abs(d.score - opt.score) <= 12;
                    return `<button class="bf-option-btn ${active ? "is-selected" : ""}" data-set-score="${d.id}:${opt.score}">${opt.label}</button>`;
                  }).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="bf-panel bf-sticky-panel">
          <div class="bf-panel-head">
            <div>
              <h2 class="bf-panel-title">Живой профиль компании</h2>
              <p class="bf-panel-sub">Обновляется при каждом ответе</p>
            </div>
          </div>
          <div class="bf-radar-box">${radar}</div>
          <div class="bf-diag-summary">
            <div class="bf-summary-row">
              <span>Общий Индекс БизФит</span>
              <strong class="mono">${avg} / 100</strong>
            </div>
            <div class="bf-summary-row">
              <span>Профиль компании</span>
              <span>${state.data.company.segment}</span>
            </div>
            <div class="bf-summary-row">
              <span>Куратор разбора</span>
              <span>${state.data.company.curator}</span>
            </div>
          </div>
          <button class="bf-btn bf-btn-primary bf-btn-full" data-action="save-diagnostic">Сохранить чекап и отправить трекеру</button>
        </section>
      </div>
    `;
  }

  function renderDirections() {
    const activeDir = state.data.directions.find(d => d.id === state.selectedDirectionId) || state.data.directions[0];

    return `
      <div class="bf-header-row">
        <div>
          <h1 class="bf-title">7 направлений МФЦ для бизнеса</h1>
          <p class="bf-subtitle">Все отделы работают внутри БизФит по единому профилю вашей компании</p>
        </div>
      </div>

      <div class="bf-dir-grid">
        ${state.data.directions.map(d => `
          <button class="bf-dir-card ${d.id === activeDir.id ? "is-active" : ""}" data-select-dir="${d.id}">
            <div class="bf-dir-top">
              <span class="bf-dot ${statusClass(d.status)}"></span>
              <span class="bf-dir-score mono">${d.score}/100</span>
            </div>
            <div class="bf-dir-name">${d.name}</div>
            <div class="bf-dir-sub">${d.summary}</div>
          </button>
        `).join("")}
      </div>

      <section class="bf-panel bf-dir-detail">
        <div class="bf-panel-head">
          <div>
            <h2 class="bf-panel-title">${activeDir.name}</h2>
            <p class="bf-panel-sub">Руководитель направления: ${activeDir.lead} · Текущая оценка: <span class="mono">${activeDir.score}/100</span></p>
          </div>
          <button class="bf-btn bf-btn-primary" data-book-dir="${activeDir.id}">Записаться на разбор (включено в клуб)</button>
        </div>

        <div class="bf-detail-split">
          <div class="bf-included-box">
            <div class="bf-box-label">Входит в вашу подписку «${getPlan().name}»</div>
            <p class="bf-included-text">${activeDir.clubIncluded}</p>
            <p class="bf-muted">Эксперт уже видит ваш ИНН и результаты «Бизнес-InBody», заново рассказывать о компании не нужно.</p>
          </div>

          <div class="bf-packages-list">
            <div class="bf-box-label">Пакеты сопровождения (клубная скидка 10% применяется в счёте)</div>
            ${activeDir.packages.map(pkg => `
              <div class="bf-package-row">
                <div>
                  <div class="bf-package-name">${pkg.name}</div>
                  <div class="bf-muted">${pkg.type}</div>
                </div>
                <div class="bf-package-right">
                  <span class="bf-package-price mono">${pkg.price}</span>
                  <button class="bf-btn bf-btn-secondary bf-btn-sm" data-request-pkg="${activeDir.name}|${pkg.name}|${pkg.price}">Запросить КП</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderRequests() {
    return `
      <div class="bf-header-row">
        <div>
          <h1 class="bf-title">Мои заявки и сопровождение</h1>
          <p class="bf-subtitle">Все задачи, коммерческие предложения и статусы по 7 отделам в одном окне</p>
        </div>
        <button class="bf-btn bf-btn-primary" data-nav="directions">Новая заявка</button>
      </div>

      <div class="bf-stack">
        ${state.data.requests.map(r => `
          <section class="bf-panel bf-req-card">
            <div class="bf-req-top">
              <div>
                <div class="bf-req-meta"><span class="mono">${r.id}</span> · ${r.direction} · Обновлено: ${r.updated}</div>
                <h2 class="bf-panel-title">${r.title}</h2>
              </div>
              <span class="bf-status-pill is-${r.stage}">${r.status}</span>
            </div>
            <div class="bf-req-foot">
              <div class="bf-muted">Ответственный: <strong>${r.owner}</strong></div>
              <div class="bf-req-actions">
                <span class="mono bf-req-amount">${r.offerAmount}${r.offerDiscount ? ` <span class="bf-muted">(${r.offerDiscount})</span>` : ""}</span>
                ${r.stage === "offer" ? `<button class="bf-btn bf-btn-primary bf-btn-sm" data-accept-offer="${r.id}">Принять КП и запустить</button>` : ""}
              </div>
            </div>
          </section>
        `).join("")}
      </div>
    `;
  }

  function renderCoworking() {
    const qr = window.BIZFIT_DATA.buildQRSVG("BF-7724418920-CLUB", config.qrFg, config.qrBg);

    return `
      <div class="bf-header-row">
        <div>
          <h1 class="bf-title">Коворкинг и QR-пропуск</h1>
          <p class="bf-subtitle">Офис-хаб БизФит · Доступно ${state.data.company.coworkingLeft} из ${state.data.company.coworkingTotal} визитов в этом месяце</p>
        </div>
      </div>

      <div class="bf-main-split">
        <section class="bf-panel">
          <div class="bf-panel-head">
            <div>
              <h2 class="bf-panel-title">Забронировать пространство</h2>
              <p class="bf-panel-sub">Выберите зону для работы или встречи с экспертом</p>
            </div>
          </div>
          <div class="bf-stack">
            ${state.data.coworkingSlots.map(s => `
              <div class="bf-package-row">
                <div>
                  <div class="bf-package-name">${s.name}</div>
                  <div class="bf-muted">${s.meta}</div>
                </div>
                <div class="bf-package-right">
                  <span class="bf-muted">${s.cost}</span>
                  <button class="bf-btn bf-btn-secondary bf-btn-sm" data-book-coworking="${s.name}">Забронировать</button>
                </div>
              </div>
            `).join("")}
          </div>

          <div class="bf-subhead">Ваши активные брони</div>
          <div class="bf-stack">
            ${state.bookings.map(b => `
              <div class="bf-booking-row">
                <div>
                  <div class="bf-package-name">${b.title}</div>
                  <div class="bf-muted">${b.date} · <span class="mono">${b.id}</span></div>
                </div>
                <span class="bf-status-pill is-active">${b.status}</span>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="bf-panel bf-pass-panel">
          <div class="bf-pass-card">
            <div class="bf-pass-top">
              <span class="bf-pass-brand">БизФит · Карта резидента</span>
              <span class="bf-status-pill is-active">Активна</span>
            </div>
            <div class="bf-qr-frame">${qr}</div>
            <div class="bf-pass-owner">${state.data.company.owner}</div>
            <div class="bf-pass-company">${state.data.company.name}</div>
            <div class="bf-pass-meta">
              <span>Тариф «${getPlan().name}»</span>
              <span class="mono">ID BF-7724418920</span>
            </div>
          </div>
          <p class="bf-muted" style="margin-top:12px;">Покажите QR-код на входе в коворкинг-зону. Визит спишется автоматически.</p>
        </section>
      </div>
    `;
  }

  function renderBilling() {
    const current = getPlan();
    return `
      <div class="bf-header-row">
        <div>
          <h1 class="bf-title">Подписка и биллинг</h1>
          <p class="bf-subtitle">Текущий тариф: «${current.name}» (${current.price.toLocaleString("ru-RU")} ₽/мес) · Следующее списание: ${state.data.company.nextCharge}</p>
        </div>
        <button class="bf-btn bf-btn-secondary" data-action="freeze-plan">Заморозить на 14 дней</button>
      </div>

      <div class="bf-plans-grid">
        ${state.data.plans.map(p => {
          const isCurrent = p.id === current.id;
          return `
            <section class="bf-panel bf-plan-card ${isCurrent ? "is-current" : ""}">
              <div class="bf-plan-head">
                <h2 class="bf-panel-title">${p.name}</h2>
                ${isCurrent ? '<span class="bf-status-pill is-active">Текущий</span>' : ""}
              </div>
              <div class="bf-plan-price mono">${p.price.toLocaleString("ru-RU")} ₽ <span class="bf-muted">${p.period}</span></div>
              <p class="bf-panel-sub">${p.summary}</p>
              <ul class="bf-plan-list">
                ${p.features.map(f => `<li><span class="bf-check">${icons.check}</span><span>${f}</span></li>`).join("")}
              </ul>
              <button class="bf-btn ${isCurrent ? "bf-btn-secondary" : "bf-btn-primary"} bf-btn-full" data-select-plan="${p.id}" ${isCurrent ? "disabled" : ""}>
                ${isCurrent ? "Подключён" : "Перейти на тариф"}
              </button>
            </section>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderAssistant() {
    return `
      <div class="bf-header-row">
        <div>
          <h1 class="bf-title">Ассистент БизФит</h1>
          <p class="bf-subtitle">Знает профиль ООО «Вектор Логистика», результаты диагностики и помогает поставить задачу в любой из 7 отделов</p>
        </div>
      </div>

      <section class="bf-panel bf-chat-panel">
        <div class="bf-chat-prompts">
          <button class="bf-chip-btn" data-prompt="С чего мне начать по результатам диагностики?">С чего начать по диагностике</button>
          <button class="bf-chip-btn" data-prompt="Что сейчас по тендерам и КП?">Статус по тендерам и КП</button>
          <button class="bf-chip-btn" data-prompt="Сколько договоров я могу проверить у юриста?">Проверка договора у юриста</button>
          <button class="bf-chip-btn" data-prompt="Сколько визитов в коворкинг осталось?">Визиты в коворкинг</button>
        </div>
        <div class="bf-chat-log" id="bf-chat-log">
          ${state.chat.map(m => `
            <div class="bf-msg is-${m.role}">
              <div class="bf-msg-author">${m.role === "assistant" ? "БизФит" : state.data.company.owner}</div>
              <div class="bf-msg-body">${m.text}</div>
            </div>
          `).join("")}
        </div>
        <form class="bf-chat-form" id="bf-chat-form">
          <input type="text" id="bf-chat-input" class="bf-input" placeholder="Опишите задачу по тендерам, финансам, праву, HR или IT" autocomplete="off">
          <button type="submit" class="bf-btn bf-btn-primary">Отправить</button>
        </form>
      </section>
    `;
  }

  function renderAdminDashboard() {
    const adm = state.data.admin;
    return `
      <div class="bf-header-row">
        <div>
          <h1 class="bf-title">Панель управления БизФит</h1>
          <p class="bf-subtitle">Сводка для руководства · Декабрь 2026 · Подписки и конверсия в сопровождение по 7 отделам</p>
        </div>
        <div class="bf-actions">
          <button class="bf-btn bf-btn-secondary" data-action="export-report">Выгрузить сводку (XLSX)</button>
          <button class="bf-btn bf-btn-primary" data-switch-mode="client">Вернуться в кабинет клиента</button>
        </div>
      </div>

      <div class="bf-kpi-grid">
        ${adm.metrics.map(m => `
          <div class="bf-stat-card">
            <div class="bf-stat-label">${m.label}</div>
            <div class="bf-stat-value mono">${m.value}</div>
            <div class="bf-stat-meta">${m.delta}</div>
          </div>
        `).join("")}
      </div>

      <section class="bf-panel">
        <div class="bf-panel-head">
          <div>
            <h2 class="bf-panel-title">Воронка апселлов по 7 направлениям</h2>
            <p class="bf-panel-sub">Сколько разборов из клубной подписки перешло в коммерческие договоры за месяц</p>
          </div>
        </div>
        <div class="bf-table-wrap">
          <table class="bf-table">
            <thead>
              <tr>
                <th>Направление</th>
                <th class="num">Разборов</th>
                <th class="num">Выставлено КП</th>
                <th class="num">Сделок</th>
                <th>Доля выручки</th>
                <th class="num">Выручка</th>
              </tr>
            </thead>
            <tbody>
              ${adm.funnelByDirection.map(row => `
                <tr>
                  <td><strong>${row.name}</strong></td>
                  <td class="num mono">${row.slots}</td>
                  <td class="num mono">${row.offers}</td>
                  <td class="num mono">${row.deals}</td>
                  <td style="min-width:140px;"><div class="bf-axis-bar"><span style="width:${row.share}%"></span></div></td>
                  <td class="num mono"><strong>${row.revenue}</strong></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="bf-panel">
        <div class="bf-panel-head">
          <div>
            <h2 class="bf-panel-title">Резиденты клуба</h2>
            <p class="bf-panel-sub">Единая база компаний с индексом здоровья и активными отделами</p>
          </div>
        </div>
        <div class="bf-table-wrap">
          <table class="bf-table">
            <thead>
              <tr>
                <th>Компания</th>
                <th>ИНН</th>
                <th>Тариф</th>
                <th class="num">Индекс</th>
                <th>Цель и трек</th>
                <th>Активные направления</th>
                <th>Куратор</th>
              </tr>
            </thead>
            <tbody>
              ${adm.residents.map(r => `
                <tr>
                  <td><strong>${r.company}</strong></td>
                  <td class="mono bf-muted">${r.inn}</td>
                  <td>${r.plan}</td>
                  <td class="num mono">${r.index} / 100</td>
                  <td>${r.goal}</td>
                  <td>${r.activeServices}</td>
                  <td class="bf-muted">${r.curator}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderContent() {
    if (state.mode === "admin") return renderAdminDashboard();
    switch (state.page) {
      case "onboarding": return renderOnboarding();
      case "goal": return renderGoalTrack();
      case "diagnostic": return renderDiagnostic();
      case "directions": return renderDirections();
      case "requests": return renderRequests();
      case "coworking": return renderCoworking();
      case "billing": return renderBilling();
      case "assistant": return renderAssistant();
      default: return renderClientDashboard();
    }
  }

  function bindEvents(root) {
    root.querySelectorAll("[data-nav]").forEach(el => {
      el.addEventListener("click", () => {
        state.mode = "client";
        state.page = el.getAttribute("data-nav");
        render();
      });
    });

    root.querySelectorAll("[data-switch-mode]").forEach(el => {
      el.addEventListener("click", () => {
        state.mode = el.getAttribute("data-switch-mode");
        render();
      });
    });

    root.querySelectorAll("[data-open-dir]").forEach(el => {
      el.addEventListener("click", () => {
        state.selectedDirectionId = el.getAttribute("data-open-dir");
        state.page = "directions";
        render();
      });
    });

    root.querySelectorAll("[data-select-dir]").forEach(el => {
      el.addEventListener("click", () => {
        state.selectedDirectionId = el.getAttribute("data-select-dir");
        render();
      });
    });

    root.querySelectorAll("[data-set-score]").forEach(el => {
      el.addEventListener("click", () => {
        const [dirId, scoreStr] = el.getAttribute("data-set-score").split(":");
        const dir = state.data.directions.find(d => d.id === dirId);
        if (dir) {
          dir.score = Number(scoreStr);
          dir.status = dir.score < 50 ? "critical" : dir.score < 70 ? "warning" : "good";
          render();
        }
      });
    });

    root.querySelectorAll("[data-onb-tab]").forEach(el => {
      el.addEventListener("click", () => {
        state.onboardingTab = el.getAttribute("data-onb-tab");
        render();
      });
    });

    root.querySelectorAll("[data-action='voice-next']").forEach(el => {
      el.addEventListener("click", () => {
        if (state.voiceStep < 3) {
          state.voiceStep += 1;
          showToast("Ответ распознан, профиль бизнеса обновлён.");
          render();
        } else {
          showToast("Голосовой анализ завершён — можно открывать трек цели.");
        }
      });
    });

    root.querySelectorAll("[data-action='finish-onboarding']").forEach(el => {
      el.addEventListener("click", () => {
        showToast("Профиль компании и персональный трек цели собраны.");
        state.page = "goal";
        render();
      });
    });

    root.querySelectorAll("[data-select-goal]").forEach(el => {
      el.addEventListener("click", () => {
        state.data.company.activeGoalId = el.getAttribute("data-select-goal");
        const g = getActiveGoal();
        showToast(`Активирован трек: «${g.title}».`);
        render();
      });
    });

    root.querySelectorAll("[data-toggle-step]").forEach(el => {
      el.addEventListener("click", () => {
        const [goalId, stepId] = el.getAttribute("data-toggle-step").split(":");
        const g = state.data.goalTracks.find(item => item.id === goalId);
        if (!g) return;
        const step = g.steps.find(s => s.id === stepId);
        if (step) {
          step.done = !step.done;
          render();
        }
      });
    });

    root.querySelectorAll("[data-launch-step]").forEach(el => {
      el.addEventListener("click", () => {
        const [deptId, dept, title, format] = el.getAttribute("data-launch-step").split("|");
        const dir = state.data.directions.find(d => d.id === deptId);
        state.data.requests.unshift({
          id: "BF-" + (1043 + state.data.requests.length),
          direction: dept,
          title,
          owner: dir ? dir.lead : state.data.company.curator,
          status: format.includes("Сопровождение") || format.includes("Проект") ? "КП на согласовании" : "Назначен разбор",
          stage: format.includes("Сопровождение") || format.includes("Проект") ? "offer" : "scheduled",
          updated: "Только что",
          offerAmount: format,
          offerDiscount: ""
        });
        showToast(`Этап «${title}» отправлен в отдел «${dept}».`);
        state.page = "requests";
        render();
      });
    });

    root.querySelectorAll("[data-book-dir]").forEach(el => {
      el.addEventListener("click", () => {
        const dir = state.data.directions.find(d => d.id === el.getAttribute("data-book-dir"));
        if (!dir) return;
        if (state.data.company.slotsLeft > 0) state.data.company.slotsLeft -= 1;
        state.data.requests.unshift({
          id: "BF-" + (1043 + state.data.requests.length),
          direction: dir.name,
          title: `Экспресс-разбор: ${dir.clubIncluded}`,
          owner: dir.lead,
          status: "Назначен разбор",
          stage: "scheduled",
          updated: "Только что",
          offerAmount: "Входит в подписку",
          offerDiscount: ""
        });
        showToast(`Записали на разбор в отдел «${dir.name}». Слот появится в заявках.`);
        state.page = "requests";
        render();
      });
    });

    root.querySelectorAll("[data-request-pkg]").forEach(el => {
      el.addEventListener("click", () => {
        const [dirName, pkgName, price] = el.getAttribute("data-request-pkg").split("|");
        state.data.requests.unshift({
          id: "BF-" + (1043 + state.data.requests.length),
          direction: dirName,
          title: pkgName,
          owner: "Куратор " + state.data.company.curator,
          status: "КП на согласовании",
          stage: "offer",
          updated: "Только что",
          offerAmount: price,
          offerDiscount: "клубная скидка 10%"
        });
        showToast(`КП по услуге «${pkgName}» сформировано в разделе заявок.`);
        state.page = "requests";
        render();
      });
    });

    root.querySelectorAll("[data-accept-offer]").forEach(el => {
      el.addEventListener("click", () => {
        const req = state.data.requests.find(r => r.id === el.getAttribute("data-accept-offer"));
        if (req) {
          req.status = "В работе";
          req.stage = "active";
          req.updated = "Только что";
          showToast(`КП ${req.id} принято. Отдел приступил к работе.`);
          render();
        }
      });
    });

    root.querySelectorAll("[data-book-coworking]").forEach(el => {
      el.addEventListener("click", () => {
        const title = el.getAttribute("data-book-coworking");
        if (state.data.company.coworkingLeft > 0) state.data.company.coworkingLeft -= 1;
        state.bookings.unshift({
          id: "BK-" + (202 + state.bookings.length),
          title,
          date: "20 декабря, 11:00–17:00",
          status: "Подтверждено"
        });
        showToast(`Бронь подтверждена: ${title}. QR-пропуск активен.`);
        render();
      });
    });

    root.querySelectorAll("[data-select-plan]").forEach(el => {
      el.addEventListener("click", () => {
        const planId = el.getAttribute("data-select-plan");
        state.data.company.planId = planId;
        const plan = getPlan();
        showToast(`Тариф изменён на «${plan.name}» (${plan.price.toLocaleString("ru-RU")} ₽/мес).`);
        render();
      });
    });

    root.querySelectorAll("[data-action='save-diagnostic']").forEach(el => {
      el.addEventListener("click", () => {
        showToast("Диагностика сохранена. Трекер Марина Соколова получила обновлённую карту здоровья.");
        state.page = "dashboard";
        render();
      });
    });

    root.querySelectorAll("[data-action='freeze-plan']").forEach(el => {
      el.addEventListener("click", () => {
        showToast("Заморозка подписки на 14 дней оформлена без потери накопленных визитов.");
      });
    });

    root.querySelectorAll("[data-action='export-report']").forEach(el => {
      el.addEventListener("click", () => {
        showToast("Сводка по подпискам и конверсии 7 отделов подготовлена к выгрузке.");
      });
    });

    root.querySelectorAll("[data-prompt]").forEach(el => {
      el.addEventListener("click", () => {
        const q = el.getAttribute("data-prompt");
        state.chat.push({ role: "user", text: q });
        state.chat.push({ role: "assistant", text: window.BIZFIT_DATA.getAssistantReply(q, state.data) });
        render();
      });
    });

    const chatForm = root.querySelector("#bf-chat-form");
    if (chatForm) {
      chatForm.addEventListener("submit", e => {
        e.preventDefault();
        const input = root.querySelector("#bf-chat-input");
        const val = input.value.trim();
        if (!val) return;
        state.chat.push({ role: "user", text: val });
        state.chat.push({ role: "assistant", text: window.BIZFIT_DATA.getAssistantReply(val, state.data) });
        render();
      });
    }

    root.querySelectorAll("[data-toggle-mobile]").forEach(el => {
      el.addEventListener("click", () => {
        state.mobilePreview = !state.mobilePreview;
        render();
      });
    });

    const quickForm = root.querySelector("#bf-quick-form");
    if (quickForm) {
      quickForm.addEventListener("submit", e => {
        e.preventDefault();
        const input = root.querySelector("#bf-quick-input");
        const val = input.value.trim();
        if (!val) return;
        state.mode = "client";
        state.page = "assistant";
        state.chat.push({ role: "user", text: val });
        state.chat.push({ role: "assistant", text: window.BIZFIT_DATA.getAssistantReply(val, state.data) });
        render();
      });
    }
  }

  function render() {
    const root = document.getElementById("app");
    root.innerHTML = config.renderShell(state, renderContent(), icons, getPlan(), getAvgScore());
    bindEvents(root);
  }

  render();
};
