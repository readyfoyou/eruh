/**
 * єРух — Головний контролер додатку: роутер, делегування подій, модальні вікна та сповіщення.
 */
window.ERUH_APP = (() => {
  const S = window.ERUH_STORE;
  const UI = window.ERUH_COMPONENTS;
  const V = window.ERUH_VIEWS;
  const I = window.ERUH_ICONS;
  const C = window.ERUH_CHARTS;
  const esc = UI.esc;

  const appRoot = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toastRoot = document.getElementById("toast-root");

  const VALID_ROUTES = ["/", "/auth", "/athletes", "/tournaments", "/communities", "/profile"];
  let currentModal = null; // { type, id }
  let lastRoute = null;

  function parseRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    if (!raw) {
      return S.getState().isAuthenticated ? "/" : "/auth";
    }
    const clean = raw.startsWith("/") ? raw : "/" + raw;
    return VALID_ROUTES.includes(clean) ? clean : "/";
  }

  function navigate(route) {
    const target = "#" + route;
    if (window.location.hash !== target) {
      window.location.hash = target;
    } else {
      render();
    }
  }

  function showToast(message, variant = "default") {
    const el = document.createElement("div");
    el.className = `toast toast--${variant}`;
    el.innerHTML = `${variant === "success" ? I.checkCircle(17) : I.zap(16)}<span>${esc(message)}</span>`;
    toastRoot.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function openModal(modal) {
    currentModal = modal;
    renderModal();
    document.body.classList.add("has-modal");
  }

  function closeModal() {
    currentModal = null;
    modalRoot.innerHTML = "";
    document.body.classList.remove("has-modal");
  }

  function renderModal() {
    if (!currentModal) {
      modalRoot.innerHTML = "";
      return;
    }

    const state = S.getState();
    const profile = S.getActiveProfile();
    let content = "";

    if (currentModal.type === "activity") {
      const metric = state.ui.activityMetric || "steps";
      const dayIdx = state.ui.activityDayIndex ?? 6;
      const day = profile.weeklyActivity[dayIdx] || profile.weeklyActivity[6];
      const totalSteps = profile.weeklyActivity.reduce((sum, d) => sum + d.steps, 0);
      const totalCalories = profile.weeklyActivity.reduce((sum, d) => sum + d.calories, 0);
      const totalWorkouts = profile.weeklyActivity.reduce((sum, d) => sum + d.workouts, 0);
      const avgSteps = Math.round(totalSteps / profile.weeklyActivity.length);

      content = `
        <div class="modal-dialog modal-dialog--lg" role="dialog" aria-modal="true" aria-label="Статистика активності за тиждень">
          <div class="modal-head">
            <div>
              <h2>Активність за тиждень</h2>
              <p class="muted-sm">${esc(profile.fullName)} · ${esc(profile.sport)}</p>
            </div>
            <button type="button" class="icon-btn" data-action="close-modal" aria-label="Закрити">${I.x(20)}</button>
          </div>

          <div class="modal-body">
            <div class="activity-kpi-grid">
              <div class="kpi-card">
                <span class="kpi-card__label">${I.steps(15)} Всього кроків</span>
                <strong>${C.formatNumber(totalSteps)}</strong>
                <small>~${C.formatNumber(avgSteps)} / день</small>
              </div>
              <div class="kpi-card">
                <span class="kpi-card__label">${I.flame(15)} Калорії</span>
                <strong>${C.formatNumber(totalCalories)}</strong>
                <small>ккал за 7 днів</small>
              </div>
              <div class="kpi-card">
                <span class="kpi-card__label">${I.zap(15)} Тренувань</span>
                <strong>${totalWorkouts}</strong>
                <small>завершено цього тижня</small>
              </div>
            </div>

            <div class="chart-toolbar">
              <div class="segmented-control" role="tablist">
                <button type="button" class="seg-btn ${metric === "steps" ? "is-active" : ""}" data-action="set-activity-metric" data-metric="steps">Кроки</button>
                <button type="button" class="seg-btn ${metric === "calories" ? "is-active" : ""}" data-action="set-activity-metric" data-metric="calories">Калорії</button>
                <button type="button" class="seg-btn ${metric === "minutes" ? "is-active" : ""}" data-action="set-activity-metric" data-metric="minutes">Хвилини</button>
              </div>
              <span class="muted-xs">Натисніть на стовпчик дня</span>
            </div>

            ${C.weeklyBarChart(profile.weeklyActivity, profile.stepGoal, metric, dayIdx)}

            <div class="selected-day-card">
              <strong>${esc(day.day)} — деталі дня</strong>
              <div class="selected-day-card__grid">
                <span>Кроки: <b>${C.formatNumber(day.steps)}</b></span>
                <span>Калорії: <b>${C.formatNumber(day.calories)} ккал</b></span>
                <span>Активність: <b>${day.minutes} хв</b></span>
                <span>Тренувань: <b>${day.workouts}</b></span>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (currentModal.type === "news") {
      const article = window.ERUH_DATA.news.find((n) => n.id === currentModal.id);
      if (!article) return closeModal();
      const isSaved = profile.savedNewsIds.includes(article.id);
      content = `
        <div class="modal-dialog modal-dialog--article" role="dialog" aria-modal="true" aria-label="${esc(article.title)}">
          <div class="article-modal__hero">
            <img src="${esc(article.image)}" alt="${esc(article.title)}" />
            <button type="button" class="article-modal__close" data-action="close-modal" aria-label="Закрити">${I.x(20)}</button>
            <span class="media-chip media-chip--hero">${esc(article.tag)}</span>
          </div>
          <div class="modal-body article-modal__body">
            <div class="article-meta">
              <span>${esc(article.author)}</span>
              <span>·</span>
              <span>${esc(article.date)}</span>
            </div>
            <h2>${esc(article.title)}</h2>
            <p class="article-lead">${esc(article.summary)}</p>
            <div class="article-paragraphs">
              ${article.body.map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>
            <div class="modal-actions-row">
              <button
                type="button"
                class="btn ${isSaved ? "btn--soft" : "btn--primary"}"
                data-action="toggle-save-news"
                data-news-id="${esc(article.id)}"
              >
                ${I.bookmark(16, isSaved)} ${isSaved ? "У збережених" : "Зберегти статтю"}
              </button>
              <button type="button" class="btn btn--ghost" data-action="share-article" data-title="${esc(article.title)}">
                ${I.share(16)} Поділитися
              </button>
            </div>
          </div>
        </div>
      `;
    } else if (currentModal.type === "tournament") {
      const t = window.ERUH_DATA.tournaments.find((item) => item.id === currentModal.id);
      if (!t) return closeModal();
      const isReg = profile.registeredTournamentIds.includes(t.id);
      const isFinished = t.status === "Завершено";

      content = `
        <div class="modal-dialog modal-dialog--article" role="dialog" aria-modal="true" aria-label="${esc(t.title)}">
          <div class="article-modal__hero">
            <img src="${esc(t.image)}" alt="${esc(t.title)}" />
            <button type="button" class="article-modal__close" data-action="close-modal" aria-label="Закрити">${I.x(20)}</button>
            <div class="hero-badges-left">
              ${UI.statusBadge(t.status)}
              <span class="sport-glass-chip">${esc(t.sport)}</span>
            </div>
          </div>
          <div class="modal-body">
            <h2>${esc(t.title)}</h2>
            <div class="tournament-meta-list tournament-meta-list--modal">
              <span>${I.calendar(16)} ${esc(t.date)}</span>
              <span>${I.mapPin(16)} ${esc(t.city)} · ${esc(t.venue)}</span>
              <span>${I.users(16)} ${t.participants + (isReg ? 1 : 0)} / ${t.maxParticipants} учасників</span>
            </div>
            <p class="modal-desc">${esc(t.description)}</p>

            <div class="modal-table-box">
              <h3>${esc(t.tableTitle)}</h3>
              <div class="standings-list">
                ${t.standings
                  .map(
                    (row) => `
                  <div class="standings-row">
                    <span class="standings-row__pos">${esc(row.pos)}</span>
                    <div class="standings-row__main">
                      <strong>${esc(row.name)}</strong>
                      <span>${esc(row.meta)}</span>
                    </div>
                    <span class="standings-row__val">${esc(row.value)}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="modal-actions-row">
              ${
                !isFinished
                  ? `<button
                       type="button"
                       class="btn ${isReg ? "btn--soft-green" : "btn--primary"}"
                       data-action="toggle-register-tournament"
                       data-tournament-id="${esc(t.id)}"
                     >
                       ${isReg ? `${I.check(15)} Ви зареєстровані` : "Записатися на турнір"}
                     </button>`
                  : `<span class="muted-sm">Подія завершена. Результати зафіксовані в таблиці.</span>`
              }
              <button type="button" class="btn btn--ghost" data-action="close-modal">Закрити</button>
            </div>
          </div>
        </div>
      `;
    } else if (currentModal.type === "athlete") {
      const a = window.ERUH_DATA.athletes.find((item) => item.id === currentModal.id);
      if (!a) return closeModal();
      const isFollowing = profile.followingAthleteIds.includes(a.id);

      content = `
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-label="${esc(a.name)}">
          <div class="modal-head">
            <div class="athlete-modal-head">
              ${UI.renderAvatar(a, "avatar--md")}
              <div>
                <h2>${esc(a.name)}</h2>
                <p class="muted-sm">${esc(a.sport)} · ${esc(a.city)}</p>
              </div>
            </div>
            <button type="button" class="icon-btn" data-action="close-modal" aria-label="Закрити">${I.x(20)}</button>
          </div>
          <div class="modal-body">
            <div class="activity-kpi-grid">
              <div class="kpi-card">
                <span class="kpi-card__label">Рейтинг</span>
                <strong>${a.rating.toFixed(1)}</strong>
                <small>${esc(a.rank)}</small>
              </div>
              <div class="kpi-card">
                <span class="kpi-card__label">${esc(a.statLabel)}</span>
                <strong>${esc(a.statValue)}</strong>
                <small>${esc(a.level)}</small>
              </div>
              <div class="kpi-card">
                <span class="kpi-card__label">Підписники</span>
                <strong>${C.formatNumber(a.followers + (isFollowing ? 1 : 0))}</strong>
                <small>на платформі</small>
              </div>
            </div>
            <p class="modal-desc">${esc(a.bio)}</p>
            <div class="achievements-box">
              <h3>Ключові досягнення</h3>
              <ul>
                ${a.achievements.map((ach) => `<li>${I.checkCircle(15)}<span>${esc(ach)}</span></li>`).join("")}
              </ul>
            </div>
            <div class="modal-actions-row">
              <button
                type="button"
                class="btn ${isFollowing ? "btn--soft" : "btn--primary"}"
                data-action="toggle-follow-athlete"
                data-athlete-id="${esc(a.id)}"
              >
                ${isFollowing ? `${I.check(15)} Ви підписані` : "Підписатися"}
              </button>
              <button type="button" class="btn btn--ghost" data-action="close-modal">Закрити</button>
            </div>
          </div>
        </div>
      `;
    } else if (currentModal.type === "add-workout") {
      content = `
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-label="Додати тренування">
          <div class="modal-head">
            <div>
              <h2>Нове тренування</h2>
              <p class="muted-sm">Запис автоматично оновлює тижневу статистику</p>
            </div>
            <button type="button" class="icon-btn" data-action="close-modal" aria-label="Закрити">${I.x(20)}</button>
          </div>
          <form id="add-workout-form" class="modal-body workout-form">
            <label class="field">
              <span class="field__label">Назва тренування</span>
              <input type="text" name="title" placeholder="Наприклад: Робота на лапах або вечірня пробіжка" required />
            </label>
            <div class="form-row-2">
              <label class="field">
                <span class="field__label">Вид спорту</span>
                <select name="sport" class="full-select">
                  ${["Бокс", "Дзюдо", "Футбол", "Легка атлетика", "Плавання", "Автоспорт"]
                    .map((s) => `<option value="${s}" ${profile.sport === s ? "selected" : ""}>${s}</option>`)
                    .join("")}
                </select>
              </label>
              <label class="field">
                <span class="field__label">Тривалість (хв)</span>
                <input type="number" name="durationMin" min="5" max="300" value="45" required />
              </label>
            </div>
            <label class="field">
              <span class="field__label">Інтенсивність</span>
              <select name="intensity" class="full-select">
                <option value="Легка">Легка</option>
                <option value="Середня" selected>Середня</option>
                <option value="Висока">Висока</option>
              </select>
            </label>
            <div class="modal-actions-row">
              <button type="submit" class="btn btn--primary">Зберегти тренування</button>
              <button type="button" class="btn btn--ghost" data-action="close-modal">Скасувати</button>
            </div>
          </form>
        </div>
      `;
    }

    modalRoot.innerHTML = `<div class="modal-backdrop" data-action="backdrop-close">${content}</div>`;
  }

  function render() {
    const state = S.getState();
    const route = parseRoute();

    // Якщо користувач перейшов напряму на внутрішній маршрут за посиланням — активуємо демо-вхід
    if (route !== "/auth" && !state.isAuthenticated) {
      S.login("Демо-доступ");
      return;
    }

    if (route === "/auth") {
      document.body.classList.add("is-auth-route");
      appRoot.innerHTML = V.renderAuth(state);
      lastRoute = route;
      return;
    }

    document.body.classList.remove("is-auth-route");
    const profile = S.getActiveProfile();

    let viewHtml = "";
    if (route === "/") viewHtml = V.renderHome(state, profile);
    else if (route === "/athletes") viewHtml = V.renderAthletes(state, profile);
    else if (route === "/tournaments") viewHtml = V.renderTournaments(state, profile);
    else if (route === "/communities") viewHtml = V.renderCommunities(state, profile);
    else if (route === "/profile") viewHtml = V.renderProfile(state, profile);

    appRoot.innerHTML = `
      ${UI.renderHeader(state, route)}
      <div class="app-shell">
        ${UI.renderSidebar(route, profile, state.profiles)}
        <main class="app-main" id="main-content">
          ${viewHtml}
        </main>
      </div>
      ${UI.renderBottomTabBar(route)}
    `;

    if (route !== lastRoute) {
      window.scrollTo({ top: 0, behavior: "instant" });
      lastRoute = route;
    }

    if (state.ui.searchOpen) {
      const searchEl = document.getElementById("global-search-input");
      if (searchEl && document.activeElement !== searchEl) {
        searchEl.focus();
        searchEl.setSelectionRange(searchEl.value.length, searchEl.value.length);
      }
    }

    if (currentModal) {
      renderModal();
    }
  }

  function runQuickAuth(providerLabel) {
    const overlay = document.getElementById("auth-loading-overlay");
    const titleEl = document.getElementById("auth-loading-title");
    const subEl = document.getElementById("auth-loading-sub");
    if (overlay) {
      overlay.hidden = false;
      if (titleEl) {
        titleEl.textContent =
          providerLabel === "Дія"
            ? "Перевірка через Дія.Підпис..."
            : providerLabel === "Паспорт"
            ? "Підтвердження ID-паспорта..."
            : "Вхід через Google...";
      }
      if (subEl) subEl.textContent = "Отримуємо ваш спортивний профіль єРух";
    }
    setTimeout(() => {
      S.login(providerLabel);
      navigate("/");
      showToast(`Вітаємо! Ви увійшли через ${providerLabel}`, "success");
    }, 650);
  }

  function bindEvents() {
    window.addEventListener("hashchange", () => {
      S.setUI({ searchOpen: false, notificationsOpen: false }, "route");
    });

    // Клік поза сповіщеннями закриває випадаючий список
    document.addEventListener("click", (e) => {
      const state = S.getState();
      if (state.ui.notificationsOpen && !e.target.closest(".notif-anchor")) {
        S.setUI({ notificationsOpen: false });
      }

      const target = e.target.closest("[data-action]");
      if (!target) return;
      const action = target.dataset.action;

      if (action === "backdrop-close") {
        if (e.target === target) closeModal();
        return;
      }

      switch (action) {
        case "open-email-auth":
          S.setUI({ authMode: "email" });
          break;
        case "back-to-providers":
          S.setUI({ authMode: "providers" });
          break;
        case "toggle-password": {
          const pwd = document.getElementById("auth-password-input");
          if (pwd) {
            const isPwd = pwd.type === "password";
            pwd.type = isPwd ? "text" : "password";
            target.innerHTML = isPwd ? I.eyeOff(18) : I.eye(18);
          }
          break;
        }
        case "fill-demo-email": {
          const emailEl = document.getElementById("auth-email-input");
          if (emailEl) emailEl.value = target.dataset.email || "";
          break;
        }
        case "quick-auth":
          runQuickAuth(target.dataset.provider || "Google");
          break;
        case "toggle-search":
          S.setUI({ searchOpen: !state.ui.searchOpen, notificationsOpen: false });
          break;
        case "close-search":
          S.setUI({ searchOpen: false, searchQuery: "" });
          break;
        case "toggle-notifications":
          S.setUI({ notificationsOpen: !state.ui.notificationsOpen, searchOpen: false });
          break;
        case "read-all-notifications":
          S.markAllNotificationsRead();
          showToast("Усі сповіщення прочитані");
          break;
        case "open-notification":
          S.markNotificationRead(target.dataset.notifId);
          S.setUI({ notificationsOpen: false });
          navigate(target.dataset.route || "/");
          break;
        case "open-activity-modal":
          openModal({ type: "activity" });
          break;
        case "set-activity-metric":
          S.setUI({ activityMetric: target.dataset.metric });
          break;
        case "select-chart-day":
          S.setUI({ activityDayIndex: Number(target.dataset.dayIndex) });
          break;
        case "open-news":
          S.setUI({ searchOpen: false });
          openModal({ type: "news", id: target.dataset.newsId });
          break;
        case "open-tournament":
          S.setUI({ searchOpen: false });
          openModal({ type: "tournament", id: target.dataset.tournamentId });
          break;
        case "open-athlete":
          S.setUI({ searchOpen: false });
          openModal({ type: "athlete", id: target.dataset.athleteId });
          break;
        case "open-add-workout-modal":
          openModal({ type: "add-workout" });
          break;
        case "close-modal":
          closeModal();
          break;
        case "toggle-save-news": {
          const saved = S.toggleSavedNews(target.dataset.newsId);
          showToast(saved ? "Статтю збережено у профілі" : "Видалено зі збережених", saved ? "success" : "default");
          break;
        }
        case "share-article": {
          const text = target.dataset.title || "єРух";
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(`${text} — єРух`).catch(() => {});
          }
          showToast("Посилання на статтю скопійовано", "success");
          break;
        }
        case "add-steps": {
          const delta = Number(target.dataset.delta || 500);
          S.addSteps(delta);
          showToast(`+${C.formatNumber(delta)} кроків додано!`, "success");
          break;
        }
        case "filter-athletes-sport":
          S.setUI({ athleteSportFilter: target.dataset.sport });
          break;
        case "toggle-follow-athlete": {
          const following = S.toggleFollowAthlete(target.dataset.athleteId);
          showToast(following ? "Ви підписалися на спортсмена" : "Підписку скасовано", following ? "success" : "default");
          break;
        }
        case "filter-tournaments":
          S.setUI({ tournamentFilter: target.dataset.filter, selectedTournamentTableId: null });
          break;
        case "select-tournament-table":
          S.setUI({ selectedTournamentTableId: target.dataset.tournamentId });
          break;
        case "toggle-register-tournament": {
          const reg = S.toggleRegisterTournament(target.dataset.tournamentId);
          showToast(reg ? "Ви записалися на турнір!" : "Реєстрацію скасовано", reg ? "success" : "default");
          break;
        }
        case "filter-communities":
          S.setUI({ communitySportFilter: target.dataset.sport });
          break;
        case "toggle-join-community": {
          const joined = S.toggleJoinCommunity(target.dataset.communityId);
          showToast(joined ? "Ви приєдналися до спільноти!" : "Ви покинули спільноту", joined ? "success" : "default");
          break;
        }
        case "toggle-like-discussion":
          S.toggleLikeDiscussion(target.dataset.discId);
          break;
        case "switch-profile": {
          const id = target.dataset.profileId;
          S.switchProfile(id);
          const p = S.getActiveProfile();
          showToast(`Профіль: ${p.fullName} (${p.sport})`, "success");
          break;
        }
        case "open-profile-saved":
          navigate("/profile");
          setTimeout(() => {
            document.getElementById("saved-news-section")?.scrollIntoView({ behavior: "smooth" });
          }, 80);
          break;
        case "logout":
          closeModal();
          S.logout();
          navigate("/auth");
          showToast("Ви вийшли з акаунта");
          break;
        default:
          break;
      }
    });

    // Live inputs (без втрати фокусу)
    document.addEventListener("input", (e) => {
      if (e.target.id === "global-search-input") {
        const val = e.target.value;
        S.getState().ui.searchQuery = val;
        const container = document.getElementById("global-search-results");
        if (container) container.innerHTML = UI.renderGlobalSearchResults(val);
      } else if (e.target.id === "athletes-search-input") {
        const val = e.target.value;
        const start = e.target.selectionStart ?? val.length;
        const end = e.target.selectionEnd ?? val.length;
        S.setUI({ athleteSearch: val });
        const input = document.getElementById("athletes-search-input");
        if (input) {
          input.focus();
          try {
            input.setSelectionRange(start, end);
          } catch (_) {}
        }
      } else if (e.target.id === "step-goal-range") {
        const label = document.getElementById("goal-value-label");
        if (label) label.textContent = `${C.formatNumber(e.target.value)} кроків`;
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target.id === "step-goal-range") {
        S.setStepGoal(e.target.value);
        showToast(`Ціль оновлено: ${C.formatNumber(e.target.value)} кроків`, "success");
      } else if (e.target.id === "profile-sport-select") {
        S.setPrimarySport(e.target.value);
        showToast(`Основний вид спорту: ${e.target.value}`, "success");
      } else if (e.target.id === "discussion-filter-select") {
        S.setUI({ activeCommunityFeedId: e.target.value });
      }
    });

    document.addEventListener("submit", (e) => {
      if (e.target.id === "email-auth-form") {
        e.preventDefault();
        const email = document.getElementById("auth-email-input")?.value.trim() || "";
        const pass = document.getElementById("auth-password-input")?.value || "";
        const err = document.getElementById("auth-form-error");
        if (!email.includes("@") || pass.length < 4) {
          if (err) {
            err.textContent = "Будь ласка, введіть коректну пошту та пароль (від 4 символів).";
            err.hidden = false;
          }
          return;
        }
        if (err) err.hidden = true;
        S.login("Пошта", email);
        navigate("/");
        showToast("Успішний вхід до єРух!", "success");
      } else if (e.target.id === "new-post-form") {
        e.preventDefault();
        const textEl = document.getElementById("new-post-text");
        const commEl = document.getElementById("new-post-community");
        if (!textEl || !textEl.value.trim()) return;
        S.addDiscussionPost(commEl.value, textEl.value);
        showToast("Повідомлення опубліковано!", "success");
      } else if (e.target.id === "add-workout-form") {
        e.preventDefault();
        const fd = new FormData(e.target);
        const title = String(fd.get("title") || "").trim();
        if (!title) return;
        S.addWorkout({
          title,
          sport: String(fd.get("sport") || "Бокс"),
          durationMin: Number(fd.get("durationMin") || 45),
          intensity: String(fd.get("intensity") || "Середня"),
        });
        closeModal();
        showToast("Тренування додано до історії!", "success");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (currentModal) closeModal();
        else if (S.getState().ui.searchOpen || S.getState().ui.notificationsOpen) {
          S.setUI({ searchOpen: false, notificationsOpen: false });
        }
      }
    });
  }

  function init() {
    S.subscribe(() => render());
    bindEvents();
    if (!window.location.hash) {
      window.location.hash = S.getState().isAuthenticated ? "#/" : "#/auth";
    }
    render();
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", window.ERUH_APP.init);
