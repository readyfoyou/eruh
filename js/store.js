/**
 * єРух — Реактивний стан додатку з автозбереженням у localStorage.
 * Легко адаптується під реальний REST/GraphQL API заміною методів на fetch().
 */
window.ERUH_STORE = (() => {
  const STORAGE_KEY = "eruh_state_v1";

  const clone = (obj) => JSON.parse(JSON.stringify(obj));

  const createDefaultState = () => ({
    isAuthenticated: false,
    authMethod: null,
    activeProfileId: "mykhailo",
    profiles: clone(window.ERUH_DATA.profiles),
    discussions: clone(window.ERUH_DATA.discussions),
    likedDiscussionIds: [],
    notifications: clone(window.ERUH_DATA.notifications),
    ui: {
      authMode: "providers", // "providers" | "email"
      searchOpen: false,
      searchQuery: "",
      notificationsOpen: false,
      athleteSportFilter: "Усі",
      athleteSearch: "",
      tournamentFilter: "Усі",
      communitySportFilter: "Усі",
      activeCommunityFeedId: "all",
      activityMetric: "steps",
      activityDayIndex: 6,
      selectedTournamentTableId: null,
    },
  });

  function loadInitialState() {
    const fallback = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const saved = JSON.parse(raw);
      return {
        ...fallback,
        isAuthenticated: Boolean(saved.isAuthenticated),
        authMethod: saved.authMethod || null,
        activeProfileId:
          saved.activeProfileId && fallback.profiles.some((p) => p.id === saved.activeProfileId)
            ? saved.activeProfileId
            : fallback.activeProfileId,
        profiles:
          Array.isArray(saved.profiles) && saved.profiles.length > 0
            ? saved.profiles
            : fallback.profiles,
        discussions: Array.isArray(saved.discussions) ? saved.discussions : fallback.discussions,
        likedDiscussionIds: Array.isArray(saved.likedDiscussionIds)
          ? saved.likedDiscussionIds
          : [],
        notifications: Array.isArray(saved.notifications)
          ? saved.notifications
          : fallback.notifications,
      };
    } catch (_) {
      return fallback;
    }
  }

  let state = loadInitialState();
  const listeners = new Set();

  function persist() {
    try {
      const payload = {
        isAuthenticated: state.isAuthenticated,
        authMethod: state.authMethod,
        activeProfileId: state.activeProfileId,
        profiles: state.profiles,
        discussions: state.discussions,
        likedDiscussionIds: state.likedDiscussionIds,
        notifications: state.notifications,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ігноруємо помилку квоти / приватного режиму
    }
  }

  function emit(reason = "update") {
    persist();
    listeners.forEach((fn) => fn(state, reason));
  }

  function getActiveProfile() {
    return state.profiles.find((p) => p.id === state.activeProfileId) || state.profiles[0];
  }

  function mutateProfile(mutator, reason = "profile") {
    const profile = getActiveProfile();
    mutator(profile);
    emit(reason);
  }

  return {
    getState: () => state,
    getActiveProfile,

    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    setUI(patch, reason = "ui") {
      state.ui = { ...state.ui, ...patch };
      emit(reason);
    },

    login(method, email) {
      state.isAuthenticated = true;
      state.authMethod = method;
      state.ui.authMode = "providers";
      if (email) {
        const cleanEmail = email.trim().toLowerCase();
        const match = state.profiles.find((p) => p.email.toLowerCase() === cleanEmail);
        if (match) {
          state.activeProfileId = match.id;
        } else {
          const p = getActiveProfile();
          p.email = email.trim();
        }
      }
      emit("auth");
    },

    logout() {
      state.isAuthenticated = false;
      state.authMethod = null;
      state.ui.authMode = "providers";
      state.ui.searchOpen = false;
      state.ui.notificationsOpen = false;
      emit("auth");
    },

    switchProfile(profileId) {
      if (state.profiles.some((p) => p.id === profileId)) {
        state.activeProfileId = profileId;
        state.ui.activityDayIndex = 6;
        emit("profile-switch");
      }
    },

    addSteps(delta) {
      mutateProfile((p) => {
        p.stepsToday = Math.max(0, p.stepsToday + delta);
        p.caloriesToday = Math.max(0, p.caloriesToday + Math.round(delta * 0.045));
        p.distanceKmToday = Number((p.stepsToday * 0.00075).toFixed(1));
        p.activeMinutesToday = Math.max(0, p.activeMinutesToday + Math.round(delta / 115));
        const today = p.weeklyActivity[p.weeklyActivity.length - 1];
        if (today) {
          today.steps = p.stepsToday;
          today.calories = p.caloriesToday;
          today.minutes = p.activeMinutesToday;
        }
      }, "steps");
    },

    setStepGoal(goal) {
      const clamped = Math.min(25000, Math.max(3000, Number(goal) || 10000));
      mutateProfile((p) => {
        p.stepGoal = clamped;
      }, "goal");
    },

    setPrimarySport(sport) {
      mutateProfile((p) => {
        p.sport = sport;
      }, "sport");
    },

    addWorkout({ title, sport, durationMin, intensity }) {
      const factor = intensity === "Висока" ? 9.5 : intensity === "Середня" ? 7.2 : 5;
      const calories = Math.round(Number(durationMin) * factor);
      mutateProfile((p) => {
        p.workouts.unshift({
          id: "w-" + Date.now(),
          title: title.trim(),
          sport,
          durationMin: Number(durationMin),
          calories,
          date: "Щойно",
          intensity,
        });
        p.caloriesToday += calories;
        p.activeMinutesToday += Number(durationMin);
        const today = p.weeklyActivity[p.weeklyActivity.length - 1];
        if (today) {
          today.calories = p.caloriesToday;
          today.minutes = p.activeMinutesToday;
          today.workouts = (today.workouts || 0) + 1;
        }
      }, "workout");
    },

    toggleSavedNews(newsId) {
      let saved = false;
      mutateProfile((p) => {
        const idx = p.savedNewsIds.indexOf(newsId);
        if (idx >= 0) {
          p.savedNewsIds.splice(idx, 1);
          saved = false;
        } else {
          p.savedNewsIds.unshift(newsId);
          saved = true;
        }
      }, "bookmark");
      return saved;
    },

    toggleFollowAthlete(athleteId) {
      let following = false;
      mutateProfile((p) => {
        const idx = p.followingAthleteIds.indexOf(athleteId);
        if (idx >= 0) {
          p.followingAthleteIds.splice(idx, 1);
          following = false;
        } else {
          p.followingAthleteIds.push(athleteId);
          following = true;
        }
      }, "follow");
      return following;
    },

    toggleJoinCommunity(communityId) {
      let joined = false;
      mutateProfile((p) => {
        const idx = p.joinedCommunityIds.indexOf(communityId);
        if (idx >= 0) {
          p.joinedCommunityIds.splice(idx, 1);
          joined = false;
        } else {
          p.joinedCommunityIds.push(communityId);
          joined = true;
        }
      }, "community");
      return joined;
    },

    toggleRegisterTournament(tournamentId) {
      let registered = false;
      mutateProfile((p) => {
        const idx = p.registeredTournamentIds.indexOf(tournamentId);
        if (idx >= 0) {
          p.registeredTournamentIds.splice(idx, 1);
          registered = false;
        } else {
          p.registeredTournamentIds.push(tournamentId);
          registered = true;
        }
      }, "tournament");
      return registered;
    },

    toggleLikeDiscussion(discId) {
      const idx = state.likedDiscussionIds.indexOf(discId);
      const disc = state.discussions.find((d) => d.id === discId);
      if (!disc) return false;
      if (idx >= 0) {
        state.likedDiscussionIds.splice(idx, 1);
        disc.likes = Math.max(0, disc.likes - 1);
        emit("discussion");
        return false;
      }
      state.likedDiscussionIds.push(discId);
      disc.likes += 1;
      emit("discussion");
      return true;
    },

    addDiscussionPost(communityId, text) {
      const profile = getActiveProfile();
      state.discussions.unshift({
        id: "disc-" + Date.now(),
        communityId,
        author: profile.fullName,
        role: profile.sport,
        time: "Щойно",
        text: text.trim(),
        likes: 1,
      });
      state.likedDiscussionIds.push(state.discussions[0].id);
      if (!profile.joinedCommunityIds.includes(communityId)) {
        profile.joinedCommunityIds.push(communityId);
      }
      emit("discussion");
    },

    markAllNotificationsRead() {
      state.notifications.forEach((n) => {
        n.unread = false;
      });
      emit("notifications");
    },

    markNotificationRead(id) {
      const n = state.notifications.find((item) => item.id === id);
      if (n) n.unread = false;
      emit("notifications");
    },

    getUnreadCount() {
      return state.notifications.filter((n) => n.unread).length;
    },
  };
})();
