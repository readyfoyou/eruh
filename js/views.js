/**
 * єРух — Усі 6 екранів: Авторизація (/auth), Головна (/), Спортсмени (/athletes),
 * Турніри (/tournaments), Спільноти (/communities), Профіль (/profile).
 */
window.ERUH_VIEWS = (() => {
  const I = window.ERUH_ICONS;
  const C = window.ERUH_CHARTS;
  const UI = window.ERUH_COMPONENTS;
  const esc = UI.esc;

  // ───────────────────────────────────────────────────────────────
  // Екран 1: Авторизація та реєстрація (/auth)
  // ───────────────────────────────────────────────────────────────
  function renderAuth(state) {
    const isEmailMode = state.ui.authMode === "email";

    return `
      <main class="auth-screen">
        <div class="auth-glow auth-glow--top" aria-hidden="true"></div>
        <div class="auth-glow auth-glow--bottom" aria-hidden="true"></div>

        <section class="auth-card" aria-label="Реєстрація та вхід до єРух">
          <div class="auth-brand">
            <div class="auth-apple-mark">
              ${I.appleHealthLogo(88)}
            </div>
            <div class="auth-brand-name">єРух</div>
            <h1 class="auth-title">${isEmailMode ? "Вхід через пошту" : "Реєстрація"}</h1>
            <p class="auth-subtitle">
              ${
                isEmailMode
                  ? "Введіть свою електронну пошту та пароль"
                  : "Спортивна платформа України для активності, новин і турнірів"
              }
            </p>
          </div>

          ${
            !isEmailMode
              ? `
                <div class="auth-providers">
                  <button type="button" class="auth-btn" data-action="open-email-auth">
                    <span class="auth-btn__icon auth-btn__icon--mail">${I.mail(20)}</span>
                    <span class="auth-btn__label">Вхід через пошту</span>
                    <span class="auth-btn__arrow">${I.chevronRight(18)}</span>
                  </button>

                  <button type="button" class="auth-btn" data-action="quick-auth" data-provider="Дія">
                    <span class="auth-btn__icon">${I.diiaIcon()}</span>
                    <span class="auth-btn__label">Вхід через Дія</span>
                    <span class="auth-btn__arrow">${I.chevronRight(18)}</span>
                  </button>

                  <button type="button" class="auth-btn" data-action="quick-auth" data-provider="Паспорт">
                    <span class="auth-btn__icon auth-btn__icon--passport">${I.idCard(20)}</span>
                    <span class="auth-btn__label">Вхід через паспорт</span>
                    <span class="auth-btn__arrow">${I.chevronRight(18)}</span>
                  </button>

                  <button type="button" class="auth-btn" data-action="quick-auth" data-provider="Google">
                    <span class="auth-btn__icon">${I.googleIcon()}</span>
                    <span class="auth-btn__label">Вхід через Google</span>
                    <span class="auth-btn__arrow">${I.chevronRight(18)}</span>
                  </button>
                </div>

                <p class="auth-footnote">
                  Продовжуючи, ви погоджуєтесь з умовами платформи єРух.
                  Демо-вхід одразу відкриває персоналізований профіль.
                </p>
              `
              : `
                <form id="email-auth-form" class="auth-form" novalidate>
                  <label class="field">
                    <span class="field__label">Електронна пошта</span>
                    <span class="field__input-wrap">
                      ${I.mail(18)}
                      <input
                        id="auth-email-input"
                        type="email"
                        name="email"
                        placeholder="m.matlovych@eruh.ua"
                        value="m.matlovych@eruh.ua"
                        required
                        autocomplete="email"
                      />
                    </span>
                  </label>

                  <label class="field">
                    <span class="field__label">Пароль</span>
                    <span class="field__input-wrap">
                      ${I.lock(18)}
                      <input
                        id="auth-password-input"
                        type="password"
                        name="password"
                        placeholder="Мінімум 6 символів"
                        value="eruh2026"
                        required
                        minlength="4"
                        autocomplete="current-password"
                      />
                      <button type="button" class="field__toggle" data-action="toggle-password" aria-label="Показати пароль">
                        ${I.eye(18)}
                      </button>
                    </span>
                  </label>

                  <div class="auth-quick-fill">
                    <span>Тестові акаунти:</span>
                    <button type="button" class="chip-btn" data-action="fill-demo-email" data-email="m.matlovych@eruh.ua">
                      Михайло · Бокс
                    </button>
                    <button type="button" class="chip-btn" data-action="fill-demo-email" data-email="o.rebrov@eruh.ua">
                      Олександр · Дзюдо
                    </button>
                  </div>

                  <p id="auth-form-error" class="form-error" role="alert" hidden></p>

                  <button type="submit" class="btn btn--primary btn--block btn--lg">
                    Увійти до єРух
                  </button>

                  <button type="button" class="btn btn--ghost btn--block" data-action="back-to-providers">
                    ${I.arrowLeft(16)} Назад до всіх способів
                  </button>
                </form>
              `
          }

          <div id="auth-loading-overlay" class="auth-loading" hidden>
            <div class="auth-spinner"></div>
            <strong id="auth-loading-title">Авторизація...</strong>
            <span id="auth-loading-sub">Захищене з’єднання з платформою єРух</span>
          </div>
        </section>
      </main>
    `;
  }

  // ───────────────────────────────────────────────────────────────
  // Екран 2: Головна (/)
  // ───────────────────────────────────────────────────────────────
  function renderHome(state, profile) {
    const stepPct = Math.min(100, Math.round((profile.stepsToday / Math.max(1, profile.stepGoal)) * 100));
    const remaining = Math.max(0, profile.stepGoal - profile.stepsToday);

    // Персоналізуємо новини під вибраного користувача / вид спорту
    const allNews = window.ERUH_DATA.news;
    const personalizedNews = [...allNews].sort((a, b) => {
      const aFeat = a.featuredFor.includes(profile.id) ? 4 : 0;
      const bFeat = b.featuredFor.includes(profile.id) ? 4 : 0;
      const aSport = a.sport === profile.sport ? 2 : a.audience.includes(profile.sport) ? 1 : 0;
      const bSport = b.sport === profile.sport ? 2 : b.audience.includes(profile.sport) ? 1 : 0;
      return bFeat + bSport - (aFeat + aSport);
    });

    const leadNews = personalizedNews[0];
    const secondaryNews = personalizedNews.slice(1, 5);

    // Персоналізуємо порядок турнірів
    const tournaments = [...window.ERUH_DATA.tournaments]
      .sort((a, b) => {
        const aScore = (a.sport === profile.sport ? 2 : 0) + (a.status === "Live" ? 3 : a.status === "Очікується" ? 1 : 0);
        const bScore = (b.sport === profile.sport ? 2 : 0) + (b.status === "Live" ? 3 : b.status === "Очікується" ? 1 : 0);
        return bScore - aScore;
      })
      .slice(0, 4);

    return `
      <div class="view view--home">
        <!-- Картка користувача та активності -->
        <section class="profile-hero-card" aria-label="Ваша активність сьогодні">
          <div class="profile-hero-card__top">
            <div class="profile-identity">
              <img src="${esc(profile.avatar)}" alt="${esc(profile.fullName)}" class="avatar avatar--lg" />
              <div class="profile-identity__text">
                <h1 class="profile-identity__name">${esc(profile.fullName)}</h1>
                <p class="profile-identity__sport">${esc(profile.sport)}</p>
              </div>
            </div>

            <button type="button" class="activity-badge-btn" data-action="open-activity-modal">
              ${I.activity(16)}
              <span>Активність</span>
            </button>
          </div>

          <div class="steps-summary">
            <div class="steps-summary__header">
              <div class="steps-summary__label">
                ${I.steps(18)}
                <span>Кроки за день: <strong>${C.formatNumber(profile.stepsToday)}</strong></span>
              </div>
              <span class="steps-summary__goal">Ціль: ${C.formatNumber(profile.stepGoal)}</span>
            </div>

            <div class="progress-track" role="progressbar" aria-valuenow="${profile.stepsToday}" aria-valuemin="0" aria-valuemax="${profile.stepGoal}">
              <div class="progress-fill ${stepPct >= 100 ? "is-complete" : ""}" style="width:${stepPct}%"></div>
            </div>

            <div class="steps-summary__footer">
              <span class="steps-summary__hint">
                ${
                  remaining > 0
                    ? `Виконано <strong>${stepPct}%</strong> · залишилось ${C.formatNumber(remaining)} кроків`
                    : `🎉 Денну ціль виконано! Серія: ${profile.streakDays} днів`
                }
              </span>
              <div class="steps-quick-actions">
                <button type="button" class="step-add-chip" data-action="add-steps" data-delta="500">+500 кроків</button>
                <span class="metric-pill">${I.flame(14)} ${C.formatNumber(profile.caloriesToday)} ккал</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Новини та анонси -->
        <section class="section">
          <div class="section-head">
            <div>
              <h2 class="section-title">Новини та анонси</h2>
              <p class="section-subtitle">Добірка для напрямку «${esc(profile.sport)}» та світового спорту</p>
            </div>
            <button type="button" class="link-pill" data-action="open-profile-saved">
              Збережені (${profile.savedNewsIds.length})
            </button>
          </div>

          <div class="home-news-grid">
            ${UI.renderNewsCard(leadNews, profile.savedNewsIds, true)}
            <div class="home-news-secondary">
              ${secondaryNews.map((n) => UI.renderNewsCard(n, profile.savedNewsIds, false)).join("")}
            </div>
          </div>
        </section>

        <!-- Турніри та заходи -->
        <section class="section">
          <div class="section-head">
            <div>
              <h2 class="section-title">Турніри та заходи</h2>
              <p class="section-subtitle">Найближчі старти, лайв-події та підсумки тижня</p>
            </div>
            <a href="#/tournaments" class="link-pill">Усі турніри ${I.chevronRight(15)}</a>
          </div>

          <div class="cards-grid cards-grid--2">
            ${tournaments
              .map((t) => UI.renderTournamentCard(t, profile.registeredTournamentIds))
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  // ───────────────────────────────────────────────────────────────
  // Екран 3: Спортсмени (/athletes)
  // ───────────────────────────────────────────────────────────────
  function renderAthletes(state, profile) {
    const { athleteSportFilter, athleteSearch } = state.ui;
    const sports = window.ERUH_DATA.sportsList;
    const q = athleteSearch.trim().toLowerCase();

    const filtered = window.ERUH_DATA.athletes.filter((a) => {
      const matchSport = athleteSportFilter === "Усі" || a.sport === athleteSportFilter;
      const matchQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.sport.toLowerCase().includes(q);
      return matchSport && matchQuery;
    });

    return `
      <div class="view view--athletes">
        <div class="page-head">
          <div>
            <h1 class="page-title">Спортсмени</h1>
            <p class="page-subtitle">Українські чемпіони, тренери та найактивніші аматори єРух</p>
          </div>
          <span class="counter-badge">${profile.followingAthleteIds.length} підписок</span>
        </div>

        <div class="toolbar-card">
          <div class="search-input-wrap search-input-wrap--inline">
            ${I.search(18)}
            <input
              id="athletes-search-input"
              type="search"
              class="search-input"
              placeholder="Знайти спортсмена за ім’ям, містом або спортом..."
              value="${esc(athleteSearch)}"
            />
          </div>

          <div class="filter-chips" role="tablist" aria-label="Фільтр за видом спорту">
            ${sports
              .map(
                (s) => `
              <button
                type="button"
                role="tab"
                aria-selected="${athleteSportFilter === s}"
                class="filter-chip ${athleteSportFilter === s ? "is-active" : ""}"
                data-action="filter-athletes-sport"
                data-sport="${esc(s)}"
              >
                ${esc(s)}
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        ${
          filtered.length
            ? `
              <div class="cards-grid cards-grid--3">
                ${filtered
                  .map((a) => {
                    const isFollowing = profile.followingAthleteIds.includes(a.id);
                    return `
                      <article class="athlete-card">
                        <div class="athlete-card__head">
                          <button type="button" class="athlete-card__identity" data-action="open-athlete" data-athlete-id="${esc(a.id)}">
                            ${UI.renderAvatar(a, "avatar--md")}
                            <div class="athlete-card__meta">
                              <h3>${esc(a.name)}</h3>
                              <span>${esc(a.sport)} · ${esc(a.city)}</span>
                            </div>
                          </button>
                          <span class="rating-pill">${I.star(13, true)} ${a.rating.toFixed(1)}</span>
                        </div>

                        <div class="athlete-card__stats">
                          <div class="mini-stat">
                            <span>Рейтинг</span>
                            <strong>${esc(a.rank)}</strong>
                          </div>
                          <div class="mini-stat">
                            <span>${esc(a.statLabel)}</span>
                            <strong>${esc(a.statValue)}</strong>
                          </div>
                        </div>

                        <div class="athlete-card__footer">
                          <button type="button" class="btn btn--ghost btn--sm" data-action="open-athlete" data-athlete-id="${esc(a.id)}">
                            Досьє
                          </button>
                          <button
                            type="button"
                            class="btn ${isFollowing ? "btn--soft" : "btn--primary"} btn--sm"
                            data-action="toggle-follow-athlete"
                            data-athlete-id="${esc(a.id)}"
                          >
                            ${isFollowing ? `${I.check(14)} Підписано` : "Підписатися"}
                          </button>
                        </div>
                      </article>
                    `;
                  })
                  .join("")}
              </div>
            `
            : `<div class="empty-state">За обраними фільтрами спортсменів не знайдено.</div>`
        }
      </div>
    `;
  }

  // ───────────────────────────────────────────────────────────────
  // Екран 4: Турніри (/tournaments)
  // ───────────────────────────────────────────────────────────────
  function renderTournaments(state, profile) {
    const filter = state.ui.tournamentFilter;
    const filters = ["Усі", "Бокс", "Дзюдо", "Футбол", "Найближчі", "Результати"];

    const filtered = window.ERUH_DATA.tournaments.filter((t) => {
      if (filter === "Усі") return true;
      if (filter === "Найближчі") return t.category === "upcoming";
      if (filter === "Результати") return t.category === "results";
      return t.sport === filter;
    });

    const activeTableTournament =
      filtered.find((t) => t.id === state.ui.selectedTournamentTableId) ||
      filtered[0] ||
      window.ERUH_DATA.tournaments[0];

    return `
      <div class="view view--tournaments">
        <div class="page-head">
          <div>
            <h1 class="page-title">Турніри</h1>
            <p class="page-subtitle">Розклад змагань, реєстрація учасників та актуальні таблиці результатів</p>
          </div>
          <span class="counter-badge">${profile.registeredTournamentIds.length} активних заявок</span>
        </div>

        <div class="filter-chips filter-chips--standalone" role="tablist" aria-label="Фільтр турнірів">
          ${filters
            .map(
              (f) => `
            <button
              type="button"
              role="tab"
              aria-selected="${filter === f}"
              class="filter-chip ${filter === f ? "is-active" : ""}"
              data-action="filter-tournaments"
              data-filter="${esc(f)}"
            >
              ${esc(f)}
            </button>
          `
            )
            .join("")}
        </div>

        <div class="cards-grid cards-grid--2">
          ${filtered
            .map((t) => UI.renderTournamentCard(t, profile.registeredTournamentIds))
            .join("")}
        </div>

        <!-- Інтерактивна таблиця результатів -->
        <section class="section">
          <div class="section-head">
            <div>
              <h2 class="section-title">Турнірні таблиці та результати</h2>
              <p class="section-subtitle">Оберіть змагання, щоб переглянути пари, медальний залік або таблицю ліги</p>
            </div>
          </div>

          <div class="surface-card table-card">
            <div class="table-switcher">
              ${window.ERUH_DATA.tournaments
                .slice(0, 5)
                .map(
                  (t) => `
                <button
                  type="button"
                  class="tab-pill ${t.id === activeTableTournament.id ? "is-active" : ""}"
                  data-action="select-tournament-table"
                  data-tournament-id="${esc(t.id)}"
                >
                  ${esc(t.sport)} · ${esc(t.city)}
                </button>
              `
                )
                .join("")}
            </div>

            <div class="table-card__head">
              <div>
                <h3>${esc(activeTableTournament.tableTitle)}</h3>
                <p>${esc(activeTableTournament.title)} · ${esc(activeTableTournament.date)}</p>
              </div>
              ${UI.statusBadge(activeTableTournament.status)}
            </div>

            <div class="standings-list">
              ${activeTableTournament.standings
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
        </section>
      </div>
    `;
  }

  // ───────────────────────────────────────────────────────────────
  // Екран 5: Спільноти (/communities)
  // ───────────────────────────────────────────────────────────────
  function renderCommunities(state, profile) {
    const sportFilter = state.ui.communitySportFilter;
    const activeFeedId = state.ui.activeCommunityFeedId;
    const sports = ["Усі", "Бокс", "Дзюдо", "Легка атлетика", "Футбол", "Автоспорт"];

    const communities = window.ERUH_DATA.communities.filter(
      (c) => sportFilter === "Усі" || c.sport === sportFilter
    );
    const discussions = state.discussions.filter(
      (d) => activeFeedId === "all" || d.communityId === activeFeedId
    );
    const defaultPostCommunity =
      activeFeedId !== "all" ? activeFeedId : profile.joinedCommunityIds[0] || window.ERUH_DATA.communities[0].id;

    return `
      <div class="view view--communities">
        <div class="page-head">
          <div>
            <h1 class="page-title">Спільноти</h1>
            <p class="page-subtitle">Спортивні клуби, ранкові бігові групи та обговорення за містами</p>
          </div>
          <span class="counter-badge">${profile.joinedCommunityIds.length} ваших клубів</span>
        </div>

        <div class="filter-chips filter-chips--standalone" role="tablist" aria-label="Фільтр спільнот">
          ${sports
            .map(
              (s) => `
            <button
              type="button"
              role="tab"
              aria-selected="${sportFilter === s}"
              class="filter-chip ${sportFilter === s ? "is-active" : ""}"
              data-action="filter-communities"
              data-sport="${esc(s)}"
            >
              ${esc(s)}
            </button>
          `
            )
            .join("")}
        </div>

        <div class="communities-layout">
          <div class="communities-list">
            ${communities
              .map((c) => {
                const isJoined = profile.joinedCommunityIds.includes(c.id);
                return `
                  <article class="community-card">
                    <div class="community-card__top">
                      <span class="community-avatar" style="background:${esc(c.accent)}">${esc(c.initials)}</span>
                      <div class="community-card__info">
                        <h3>${esc(c.name)}</h3>
                        <span>${esc(c.sport)} · ${esc(c.city)}</span>
                      </div>
                    </div>
                    <p class="community-card__desc">${esc(c.description)}</p>
                    <div class="community-card__footer">
                      <div class="community-card__stats">
                        <span>${I.users(14)} ${C.formatNumber(c.members + (isJoined ? 1 : 0))} учасників</span>
                        <small>${esc(c.activityLabel)}</small>
                      </div>
                      <button
                        type="button"
                        class="btn ${isJoined ? "btn--soft-green" : "btn--primary"} btn--sm"
                        data-action="toggle-join-community"
                        data-community-id="${esc(c.id)}"
                      >
                        ${isJoined ? `${I.check(14)} У спільноті` : "Приєднатися"}
                      </button>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>

          <aside class="surface-card discussion-panel" aria-label="Стрічка обговорень">
            <div class="discussion-panel__head">
              <h2>Стрічка обговорень</h2>
              <select
                id="discussion-filter-select"
                class="compact-select"
                aria-label="Фільтр обговорень за клубом"
              >
                <option value="all" ${activeFeedId === "all" ? "selected" : ""}>Усі клуби</option>
                ${window.ERUH_DATA.communities
                  .map(
                    (c) => `<option value="${esc(c.id)}" ${activeFeedId === c.id ? "selected" : ""}>${esc(c.name)}</option>`
                  )
                  .join("")}
              </select>
            </div>

            <form id="new-post-form" class="post-composer">
              <textarea
                id="new-post-text"
                rows="2"
                placeholder="Поділіться планом тренування або запросіть на спаринг..."
                required
              ></textarea>
              <div class="post-composer__actions">
                <select id="new-post-community" class="compact-select" aria-label="Оберіть спільноту">
                  ${window.ERUH_DATA.communities
                    .map(
                      (c) =>
                        `<option value="${esc(c.id)}" ${c.id === defaultPostCommunity ? "selected" : ""}>${esc(c.name)}</option>`
                    )
                    .join("")}
                </select>
                <button type="submit" class="btn btn--primary btn--sm">
                  ${I.send(14)} Надіслати
                </button>
              </div>
            </form>

            <div class="discussion-list">
              ${discussions
                .map((d) => {
                  const comm = window.ERUH_DATA.communities.find((c) => c.id === d.communityId);
                  const liked = state.likedDiscussionIds.includes(d.id);
                  return `
                    <article class="discussion-item">
                      <div class="discussion-item__head">
                        <div>
                          <strong>${esc(d.author)}</strong>
                          <span class="muted-xs"> · ${esc(d.role)} · ${esc(d.time)}</span>
                        </div>
                        ${comm ? `<span class="mini-tag">${esc(comm.sport)}</span>` : ""}
                      </div>
                      <p>${esc(d.text)}</p>
                      <div class="discussion-item__foot">
                        <span class="muted-xs">${comm ? esc(comm.name) : ""}</span>
                        <button
                          type="button"
                          class="like-btn ${liked ? "is-liked" : ""}"
                          data-action="toggle-like-discussion"
                          data-disc-id="${esc(d.id)}"
                        >
                          ${I.heart(14, liked)}
                          <span>${d.likes}</span>
                        </button>
                      </div>
                    </article>
                  `;
                })
                .join("")}
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  // ───────────────────────────────────────────────────────────────
  // Екран 6: Профіль (/profile)
  // ───────────────────────────────────────────────────────────────
  function renderProfile(state, profile) {
    const savedNews = window.ERUH_DATA.news.filter((n) => profile.savedNewsIds.includes(n.id));
    const sportsOptions = ["Бокс", "Дзюдо", "Футбол", "Легка атлетика", "Автоспорт", "Плавання"];

    return `
      <div class="view view--profile">
        <div class="page-head">
          <div>
            <h1 class="page-title">Профіль</h1>
            <p class="page-subtitle">Особисті цілі, перемикач тестових профілів та історія тренувань</p>
          </div>
          <button type="button" class="btn btn--danger-soft btn--sm" data-action="logout">
            ${I.logout(16)} Вийти
          </button>
        </div>

        <!-- Перемикач тестових профілів -->
        <section class="surface-card profile-switcher-card">
          <div class="section-head--compact">
            <h2>Швидке перемикання профілю</h2>
            <p>Оберіть тестовий акаунт, щоб побачити персоналізовану головну стрічку</p>
          </div>
          <div class="switcher-grid">
            ${state.profiles
              .map((p) => {
                const isActive = p.id === profile.id;
                return `
                  <button
                    type="button"
                    class="profile-option ${isActive ? "is-active" : ""}"
                    data-action="switch-profile"
                    data-profile-id="${esc(p.id)}"
                  >
                    <img src="${esc(p.avatar)}" alt="${esc(p.fullName)}" class="avatar avatar--md" />
                    <div class="profile-option__text">
                      <strong>${esc(p.fullName)}</strong>
                      <span>${esc(p.sport)} · ${esc(p.city)}</span>
                    </div>
                    <span class="profile-option__check">${isActive ? I.check(16) : ""}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </section>

        <div class="profile-grid">
          <!-- Ліва колонка: Особистий лічильник кроків і налаштування -->
          <div class="profile-col">
            <section class="surface-card">
              <div class="profile-summary-top">
                <img src="${esc(profile.avatar)}" alt="${esc(profile.fullName)}" class="avatar avatar--lg" />
                <div>
                  <h2>${esc(profile.fullName)}</h2>
                  <p class="muted-sm">${esc(profile.role)}</p>
                  <p class="muted-xs">${esc(profile.email)} · з ${esc(profile.memberSince)}</p>
                </div>
              </div>

              <div class="steps-card-panel">
                ${C.stepRing(profile.stepsToday, profile.stepGoal, 114, 10)}
                <div class="steps-card-panel__info">
                  <div class="steps-big-value">${C.formatNumber(profile.stepsToday)}</div>
                  <div class="muted-sm">кроків із ${C.formatNumber(profile.stepGoal)} сьогодні</div>
                  <div class="quick-steps-row">
                    <button type="button" class="step-add-chip" data-action="add-steps" data-delta="250">+250</button>
                    <button type="button" class="step-add-chip" data-action="add-steps" data-delta="500">+500</button>
                    <button type="button" class="step-add-chip" data-action="add-steps" data-delta="1000">+1 000</button>
                  </div>
                </div>
              </div>

              <div class="settings-divider"></div>

              <div class="settings-group">
                <label class="field">
                  <span class="field__label">Основний вид спорту</span>
                  <select id="profile-sport-select" class="full-select">
                    ${sportsOptions
                      .map(
                        (s) => `<option value="${esc(s)}" ${profile.sport === s ? "selected" : ""}>${esc(s)}</option>`
                      )
                      .join("")}
                  </select>
                </label>

                <div class="field">
                  <div class="progress-label-row">
                    <span class="field__label">Щоденна ціль кроків</span>
                    <strong id="goal-value-label">${C.formatNumber(profile.stepGoal)} кроків</strong>
                  </div>
                  <input
                    id="step-goal-range"
                    type="range"
                    min="4000"
                    max="20000"
                    step="500"
                    value="${profile.stepGoal}"
                    class="range-input"
                  />
                </div>
              </div>
            </section>

            <!-- Статистика -->
            <section class="surface-card stats-trio">
              <div class="stat-box">
                <strong>${profile.streakDays} дн.</strong>
                <span>Серія активності</span>
              </div>
              <div class="stat-box">
                <strong>${profile.workouts.length}</strong>
                <span>Тренувань</span>
              </div>
              <div class="stat-box">
                <strong>${profile.joinedCommunityIds.length}</strong>
                <span>Спільнот</span>
              </div>
            </section>
          </div>

          <!-- Права колонка: Історія тренувань + Збережені новини -->
          <div class="profile-col">
            <section class="surface-card">
              <div class="section-head--row">
                <div>
                  <h2>Історія тренувань</h2>
                  <p class="muted-sm">Останні сесії та спалені калорії</p>
                </div>
                <button type="button" class="btn btn--primary btn--sm" data-action="open-add-workout-modal">
                  ${I.plus(15)} Додати
                </button>
              </div>

              <div class="workout-list">
                ${profile.workouts
                  .map(
                    (w) => `
                  <div class="workout-row">
                    <span class="workout-row__icon">${I.zap(18)}</span>
                    <div class="workout-row__main">
                      <strong>${esc(w.title)}</strong>
                      <span>${esc(w.sport)} · ${esc(w.date)} · ${esc(w.intensity)}</span>
                    </div>
                    <div class="workout-row__right">
                      <strong>${w.durationMin} хв</strong>
                      <span>${w.calories} ккал</span>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </section>

            <section class="surface-card" id="saved-news-section">
              <div class="section-head--row">
                <div>
                  <h2>Збережені новини</h2>
                  <p class="muted-sm">${savedNews.length ? `${savedNews.length} матеріалів у закладках` : "Додавайте статті кнопкою закладки"}</p>
                </div>
              </div>

              ${
                savedNews.length
                  ? `
                    <div class="saved-news-list">
                      ${savedNews
                        .map(
                          (n) => `
                        <div class="saved-news-item">
                          <img src="${esc(n.image)}" alt="${esc(n.title)}" />
                          <div class="saved-news-item__main">
                            <button type="button" data-action="open-news" data-news-id="${esc(n.id)}">
                              ${esc(n.title)}
                            </button>
                            <span>${esc(n.tag)} · ${esc(n.date)}</span>
                          </div>
                          <button
                            type="button"
                            class="bookmark-btn is-saved"
                            data-action="toggle-save-news"
                            data-news-id="${esc(n.id)}"
                            aria-label="Видалити зі збережених"
                          >
                            ${I.bookmark(17, true)}
                          </button>
                        </div>
                      `
                        )
                        .join("")}
                    </div>
                  `
                  : `<div class="empty-state empty-state--sm">Ще немає збережених новин. Натисніть іконку закладки на будь-якій картці на Головній.</div>`
              }
            </section>
          </div>
        </div>
      </div>
    `;
  }

  return {
    renderAuth,
    renderHome,
    renderAthletes,
    renderTournaments,
    renderCommunities,
    renderProfile,
  };
})();
