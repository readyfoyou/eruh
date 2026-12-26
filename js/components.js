/**
 * єРух — Повторювані UI-компоненти (Header, Sidebar, Bottom Tab Bar, Пошук, Сповіщення, Модалки).
 */
window.ERUH_COMPONENTS = (() => {
  const I = window.ERUH_ICONS;
  const C = window.ERUH_CHARTS;

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const NAV_ITEMS = [
    { path: "/athletes", label: "Спортсмени", icon: "athletes" },
    { path: "/tournaments", label: "Турніри", icon: "tournaments" },
    { path: "/", label: "Головна", icon: "home" },
    { path: "/communities", label: "Спільноти", icon: "communities" },
    { path: "/profile", label: "Профіль", icon: "profile" },
  ];

  function statusBadge(status) {
    if (status === "Live") {
      return `<span class="status-pill is-live"><span class="live-dot"></span>Live</span>`;
    }
    if (status === "Завершено") {
      return `<span class="status-pill is-done">Завершено</span>`;
    }
    return `<span class="status-pill is-upcoming">Очікується</span>`;
  }

  function renderHeader(state, activeRoute) {
    const unread = window.ERUH_STORE.getUnreadCount();
    const { searchOpen, notificationsOpen, searchQuery } = state.ui;

    return `
      <header class="app-header">
        <div class="app-header__inner">
          <a href="#/" class="brand-link" aria-label="єРух — На головну">
            ${I.navyBrandMark(36)}
            <span class="brand-wordmark">єРух</span>
          </a>

          <div class="header-actions">
            <button
              type="button"
              class="icon-btn ${searchOpen ? "is-active" : ""}"
              data-action="toggle-search"
              aria-label="Пошук по платформі"
              aria-expanded="${searchOpen}"
            >
              ${I.search(20)}
            </button>

            <div class="notif-anchor">
              <button
                type="button"
                class="icon-btn ${notificationsOpen ? "is-active" : ""}"
                data-action="toggle-notifications"
                aria-label="Сповіщення"
                aria-expanded="${notificationsOpen}"
              >
                ${I.bell(20)}
                ${unread > 0 ? `<span class="notif-badge">${unread}</span>` : ""}
              </button>

              ${
                notificationsOpen
                  ? renderNotificationsDropdown(state.notifications, unread)
                  : ""
              }
            </div>
          </div>
        </div>

        ${searchOpen ? renderGlobalSearchBar(searchQuery) : ""}
      </header>
    `;
  }

  function renderNotificationsDropdown(notifications, unread) {
    return `
      <div class="notif-dropdown" role="dialog" aria-label="Список сповіщень">
        <div class="notif-dropdown__head">
          <h3>Сповіщення</h3>
          ${
            unread > 0
              ? `<button type="button" class="text-btn" data-action="read-all-notifications">Прочитати всі</button>`
              : `<span class="muted-xs">Усе прочитано</span>`
          }
        </div>
        <div class="notif-dropdown__list">
          ${notifications
            .map(
              (n) => `
              <button
                type="button"
                class="notif-item ${n.unread ? "is-unread" : ""}"
                data-action="open-notification"
                data-notif-id="${esc(n.id)}"
                data-route="${esc(n.route)}"
              >
                <span class="notif-item__dot" aria-hidden="true"></span>
                <span class="notif-item__body">
                  <strong>${esc(n.title)}</strong>
                  <span>${esc(n.text)}</span>
                  <small>${esc(n.time)}</small>
                </span>
              </button>
            `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderGlobalSearchResults(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      return `
        <div class="search-empty">
          Введіть слово для пошуку: наприклад, <strong>Усик</strong>, <strong>дзюдо</strong>, <strong>Київ</strong> або <strong>Формула-1</strong>.
        </div>
      `;
    }

    const newsHits = window.ERUH_DATA.news.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.sport.toLowerCase().includes(q)
    );
    const tournHits = window.ERUH_DATA.tournaments.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.city.toLowerCase().includes(q) ||
        t.sport.toLowerCase().includes(q)
    );
    const athHits = window.ERUH_DATA.athletes.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.sport.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q)
    );

    if (!newsHits.length && !tournHits.length && !athHits.length) {
      return `<div class="search-empty">За запитом «${esc(query)}» нічого не знайдено.</div>`;
    }

    return `
      <div class="search-results">
        ${
          newsHits.length
            ? `<div class="search-group">
                 <div class="search-group__title">Новини (${newsHits.length})</div>
                 ${newsHits
                   .slice(0, 3)
                   .map(
                     (n) => `
                   <button type="button" class="search-hit" data-action="open-news" data-news-id="${esc(n.id)}">
                     <span class="search-hit__tag">${esc(n.sport)}</span>
                     <span class="search-hit__text">${esc(n.title)}</span>
                   </button>`
                   )
                   .join("")}
               </div>`
            : ""
        }
        ${
          tournHits.length
            ? `<div class="search-group">
                 <div class="search-group__title">Турніри (${tournHits.length})</div>
                 ${tournHits
                   .slice(0, 3)
                   .map(
                     (t) => `
                   <button type="button" class="search-hit" data-action="open-tournament" data-tournament-id="${esc(t.id)}">
                     <span class="search-hit__tag">${esc(t.city)}</span>
                     <span class="search-hit__text">${esc(t.title)}</span>
                   </button>`
                   )
                   .join("")}
               </div>`
            : ""
        }
        ${
          athHits.length
            ? `<div class="search-group">
                 <div class="search-group__title">Спортсмени (${athHits.length})</div>
                 ${athHits
                   .slice(0, 3)
                   .map(
                     (a) => `
                   <button type="button" class="search-hit" data-action="open-athlete" data-athlete-id="${esc(a.id)}">
                     <span class="search-hit__tag">${esc(a.sport)}</span>
                     <span class="search-hit__text">${esc(a.name)} · ${esc(a.city)}</span>
                   </button>`
                   )
                   .join("")}
               </div>`
            : ""
        }
      </div>
    `;
  }

  function renderGlobalSearchBar(query) {
    return `
      <div class="global-search-panel">
        <div class="global-search-panel__inner">
          <div class="search-input-wrap">
            ${I.search(18)}
            <input
              id="global-search-input"
              type="search"
              class="search-input"
              placeholder="Пошук новин, турнірів і спортсменів..."
              value="${esc(query)}"
              autocomplete="off"
            />
            <button type="button" class="search-clear-btn" data-action="close-search" aria-label="Закрити пошук">
              ${I.x(18)}
            </button>
          </div>
          <div id="global-search-results">
            ${renderGlobalSearchResults(query)}
          </div>
        </div>
      </div>
    `;
  }

  function renderSidebar(activeRoute, profile, allProfiles) {
    const pct = Math.min(100, Math.round((profile.stepsToday / Math.max(1, profile.stepGoal)) * 100));
    return `
      <aside class="desktop-sidebar" aria-label="Головна навігація">
        <nav class="sidebar-nav">
          ${NAV_ITEMS.map((item) => {
            const active = activeRoute === item.path;
            return `
              <a
                href="#${item.path}"
                class="sidebar-link ${active ? "is-active" : ""}"
                ${active ? 'aria-current="page"' : ""}
              >
                <span class="sidebar-link__icon">${I[item.icon](21)}</span>
                <span>${item.label}</span>
              </a>
            `;
          }).join("")}
        </nav>

        <div class="sidebar-card">
          <div class="sidebar-card__top">
            <img src="${esc(profile.avatar)}" alt="${esc(profile.fullName)}" class="avatar avatar--sm" />
            <div class="sidebar-card__meta">
              <strong>${esc(profile.fullName)}</strong>
              <span>${esc(profile.sport)} · ${esc(profile.city)}</span>
            </div>
          </div>
          <div class="sidebar-card__progress">
            <div class="progress-label-row">
              <span>Кроки сьогодні</span>
              <strong>${C.formatNumber(profile.stepsToday)}</strong>
            </div>
            <div class="progress-track progress-track--sm">
              <div class="progress-fill ${pct >= 100 ? "is-complete" : ""}" style="width:${pct}%"></div>
            </div>
          </div>
          <div class="sidebar-switcher">
            ${allProfiles
              .map(
                (p) => `
              <button
                type="button"
                class="mini-switch-btn ${p.id === profile.id ? "is-active" : ""}"
                data-action="switch-profile"
                data-profile-id="${esc(p.id)}"
                title="Перемкнути на ${esc(p.fullName)}"
              >
                ${esc(p.sport)}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      </aside>
    `;
  }

  function renderBottomTabBar(activeRoute) {
    return `
      <nav class="bottom-tab-bar" aria-label="Нижня навігація">
        ${NAV_ITEMS.map((item) => {
          const active = activeRoute === item.path;
          return `
            <a
              href="#${item.path}"
              class="tab-item ${active ? "is-active" : ""}"
              ${active ? 'aria-current="page"' : ""}
            >
              <span class="tab-item__indicator" aria-hidden="true"></span>
              <span class="tab-item__icon">${I[item.icon](22)}</span>
              <span class="tab-item__label">${item.label}</span>
            </a>
          `;
        }).join("")}
      </nav>
    `;
  }

  function renderNewsCard(article, savedIds, featured = false) {
    const isSaved = savedIds.includes(article.id);
    return `
      <article class="news-card ${featured ? "news-card--featured" : ""}">
        <button
          type="button"
          class="news-card__media"
          data-action="open-news"
          data-news-id="${esc(article.id)}"
          aria-label="Читати: ${esc(article.title)}"
        >
          <img src="${esc(article.image)}" alt="${esc(article.title)}" loading="lazy" />
          <span class="media-chip">${esc(article.tag)}</span>
        </button>

        <div class="news-card__body">
          <div class="news-card__meta">
            <span>${esc(article.date)}</span>
            <button
              type="button"
              class="bookmark-btn ${isSaved ? "is-saved" : ""}"
              data-action="toggle-save-news"
              data-news-id="${esc(article.id)}"
              aria-label="${isSaved ? "Прибрати зі збережених" : "Зберегти новину"}"
              title="${isSaved ? "Збережено" : "Зберегти"}"
            >
              ${I.bookmark(18, isSaved)}
            </button>
          </div>
          <h3 class="news-card__title">
            <button type="button" data-action="open-news" data-news-id="${esc(article.id)}">
              ${esc(article.title)}
            </button>
          </h3>
          <p class="news-card__summary">${esc(article.summary)}</p>
        </div>
      </article>
    `;
  }

  function renderTournamentCard(t, registeredIds, compact = false) {
    const isReg = registeredIds.includes(t.id);
    const isFinished = t.status === "Завершено";
    return `
      <article class="tournament-card ${compact ? "tournament-card--compact" : ""}">
        <button
          type="button"
          class="tournament-card__banner"
          data-action="open-tournament"
          data-tournament-id="${esc(t.id)}"
          aria-label="Детальніше про ${esc(t.title)}"
        >
          <img src="${esc(t.image)}" alt="${esc(t.title)}" loading="lazy" />
          <div class="tournament-card__banner-top">
            ${statusBadge(t.status)}
            <span class="sport-glass-chip">${esc(t.sport)}</span>
          </div>
        </button>

        <div class="tournament-card__body">
          <h3 class="tournament-card__title">${esc(t.title)}</h3>
          <div class="tournament-meta-list">
            <span>${I.calendar(15)} ${esc(t.date)}</span>
            <span>${I.mapPin(15)} ${esc(t.city)} · ${esc(t.venue)}</span>
          </div>

          <div class="tournament-card__footer">
            <span class="participant-count">
              ${I.users(14)}
              ${isFinished ? "Завершена подія" : `${t.participants + (isReg ? 1 : 0)} / ${t.maxParticipants} учасників`}
            </span>

            <div class="tournament-card__actions">
              <button
                type="button"
                class="btn btn--ghost btn--sm"
                data-action="open-tournament"
                data-tournament-id="${esc(t.id)}"
              >
                Детальніше
              </button>
              ${
                !isFinished
                  ? `<button
                       type="button"
                       class="btn ${isReg ? "btn--soft-green" : "btn--primary"} btn--sm"
                       data-action="toggle-register-tournament"
                       data-tournament-id="${esc(t.id)}"
                     >
                       ${isReg ? `${I.check(14)} Записані` : "Записатися"}
                     </button>`
                  : ""
              }
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderAvatar(entity, sizeClass = "avatar--lg") {
    if (entity.image) {
      return `<img src="${esc(entity.image)}" alt="${esc(entity.name)}" class="avatar ${sizeClass}" loading="lazy" />`;
    }
    return `<span class="avatar avatar--initials ${sizeClass}" style="background:${esc(entity.color || "#1463F3")}">${esc(entity.initials || "ЄР")}</span>`;
  }

  return {
    esc,
    NAV_ITEMS,
    statusBadge,
    renderHeader,
    renderGlobalSearchResults,
    renderSidebar,
    renderBottomTabBar,
    renderNewsCard,
    renderTournamentCard,
    renderAvatar,
  };
})();
