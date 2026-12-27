/* ============================================================================
   SVT Terminale — Révisions BAC (v5.2)
   Copyright (c) 2026 Joris Caccamo — Tous droits réservés.
   LOGIQUE APPLICATIVE : BAC BLANC, RÉPÉTITION ESPACÉE, MÉTHODE/GRAND ORAL,
   COMPTE À REBOURS, MISSION DU JOUR, TROPHÉES & FAVORIS
   ============================================================================ */

/* ============================================================================
   UTILITAIRES SÉCURITÉ & DATES
   ============================================================================ */
function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getDateKey(dateObj) {
  const d = dateObj || new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getTodayKey() {
  return getDateKey(new Date());
}

function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getDateKey(d);
}

function daysUntilDate(isoStr) {
  if (!isoStr) return null;
  const parts = isoStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;
  const target = new Date(parts[0], parts[1] - 1, parts[2]);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

function formatCountdown(days) {
  if (days === null) return '—';
  if (days > 0) return `J-${days}`;
  if (days === 0) return 'Jour J !';
  return `J+${Math.abs(days)}`;
}

function formatSeconds(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

/* ============================================================================
   PWA : SERVICE WORKER, MISE À JOUR & INSTALLATION NATIF
   ============================================================================ */
let deferredInstallPrompt = null;
let waitingServiceWorker = null;
let isStandaloneInstalled = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

let swReadyOffline = false;
let pwaDiag = {
  isHttps: location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1',
  swOk: false,
  manifestOk: null,
  iconOk: null
};

function showUpdateBanner(sw) {
  waitingServiceWorker = sw;
  const banner = document.getElementById('update-banner');
  if (banner) banner.classList.remove('hidden');
}

function applyAppUpdate() {
  if (waitingServiceWorker) {
    waitingServiceWorker.postMessage({ type: 'SKIP_WAITING' });
  } else {
    window.location.reload();
  }
}

if ('serviceWorker' in navigator && pwaDiag.isHttps) {
  window.addEventListener('load', () => {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    navigator.serviceWorker.register('./sw.js?v=6.0', { scope: './' }).then((reg) => {
      pwaDiag.swOk = true;
      if (reg.waiting) showUpdateBanner(reg.waiting);
      if (reg.active || navigator.serviceWorker.controller) {
        swReadyOffline = true;
        render();
      }
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            showUpdateBanner(nw);
          } else if (nw.state === 'activated') {
            swReadyOffline = true;
            render();
          }
        });
      });
    }).catch(() => { pwaDiag.swOk = false; render(); });

    fetch('./manifest.json?v=6.0').then(r => { pwaDiag.manifestOk = r.ok; render(); }).catch(() => { pwaDiag.manifestOk = false; render(); });
    fetch('./icon-192.png?v=6.0').then(r => { pwaDiag.iconOk = r.ok; render(); }).catch(() => { pwaDiag.iconOk = false; render(); });
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  render();
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  isStandaloneInstalled = true;
  render();
});

async function triggerInstallApp() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      deferredInstallPrompt = null;
      isStandaloneInstalled = true;
    }
    render();
  } else {
    openModalById('install-modal');
  }
}

/* ============================================================================
   GESTION DES MODALES (DÉFINITIONS, INSTALLATION, DROITS, ZOOM SVG)
   ============================================================================ */
function openModalById(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModalById(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function closeInstallModal() { closeModalById('install-modal'); }
function openLegalModal() { openModalById('legal-modal'); }
function closeLegalModal() { closeModalById('legal-modal'); }
function closeDefModal() { closeModalById('def-modal'); }
function closeSvgZoom() { closeModalById('svg-zoom-modal'); }

function openSvgZoom() {
  const anim = COURS_DATA.animations.find(a => a.id === state.activeAnimId) || COURS_DATA.animations[0];
  const current = anim.steps.find(s => s.num === state.animStep) || anim.steps[0];
  const titleEl = document.getElementById('svg-zoom-title');
  const contEl = document.getElementById('svg-zoom-container');
  const capEl = document.getElementById('svg-zoom-caption');
  if (titleEl) titleEl.textContent = `${anim.title} — Étape ${current.num}/${anim.steps.length}`;
  if (contEl) contEl.innerHTML = renderAnimationSvg(anim.id, current.num);
  if (capEl) capEl.innerHTML = `<strong>${escapeHtml(current.title)}</strong> : ${escapeHtml(current.desc)}`;
  openModalById('svg-zoom-modal');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDefModal();
    closeInstallModal();
    closeLegalModal();
    closeSvgZoom();
  }
});

/* ============================================================================
   COMPTES ÉLÈVES LOCAUX, MIGRATION PROPRE & SAUVEGARDE EXPORT/IMPORT
   ============================================================================ */
const CURRENT_USER_KEY = 'svt_v5_current_user';
const MIGRATED_FLAG_KEY = 'svt_v5_migrated_legacy';

function createEmptyProgress() {
  return {
    completedChapters: [],
    bestScores: {},
    eceDone: [],
    dailyStreak: 0,
    lastDailyDate: '',
    points: 0,
    claimedRewards: [],
    missedQuestions: [],
    favoriteChapters: [],
    favoriteEce: [],
    flashMastered: [],
    flashReview: [],
    bestBacBlanc: null,
    bacSubjectScores: {},
    bacDate: '2027-06-16',
    eceDate: '2027-06-02'
  };
}

function loadCurrentUser() {
  try {
    const v5 = localStorage.getItem(CURRENT_USER_KEY);
    if (v5) return JSON.parse(v5);
    const v4 = localStorage.getItem('svt_v4_current_user');
    if (v4) {
      localStorage.setItem(CURRENT_USER_KEY, v4);
      return JSON.parse(v4);
    }
    return null;
  } catch (e) {
    return null;
  }
}

function getProgressKey(user) {
  return user && user.id ? `svt_v5_progress_${user.id}` : 'svt_v5_progress_guest';
}

function normalizeProgress(rawObj) {
  const base = createEmptyProgress();
  if (!rawObj || typeof rawObj !== 'object') return base;
  return {
    completedChapters: Array.isArray(rawObj.completedChapters) ? rawObj.completedChapters : [],
    bestScores: rawObj.bestScores && typeof rawObj.bestScores === 'object' ? rawObj.bestScores : {},
    eceDone: Array.isArray(rawObj.eceDone) ? rawObj.eceDone : [],
    dailyStreak: Number.isFinite(rawObj.dailyStreak) ? rawObj.dailyStreak : 0,
    lastDailyDate: typeof rawObj.lastDailyDate === 'string' ? rawObj.lastDailyDate : '',
    points: Number.isFinite(rawObj.points) ? rawObj.points : 0,
    claimedRewards: Array.isArray(rawObj.claimedRewards) ? rawObj.claimedRewards : [],
    missedQuestions: Array.isArray(rawObj.missedQuestions) ? rawObj.missedQuestions : [],
    favoriteChapters: Array.isArray(rawObj.favoriteChapters) ? rawObj.favoriteChapters : [],
    favoriteEce: Array.isArray(rawObj.favoriteEce) ? rawObj.favoriteEce : [],
    flashMastered: Array.isArray(rawObj.flashMastered) ? rawObj.flashMastered : [],
    flashReview: Array.isArray(rawObj.flashReview) ? rawObj.flashReview : [],
    bestBacBlanc: Number.isFinite(rawObj.bestBacBlanc) ? rawObj.bestBacBlanc : null,
    bacSubjectScores: rawObj.bacSubjectScores && typeof rawObj.bacSubjectScores === 'object' ? rawObj.bacSubjectScores : {},
    bacDate: typeof rawObj.bacDate === 'string' && rawObj.bacDate ? rawObj.bacDate : base.bacDate,
    eceDate: typeof rawObj.eceDate === 'string' && rawObj.eceDate ? rawObj.eceDate : base.eceDate
  };
}

function loadUserProgress(user) {
  try {
    const v5Raw = localStorage.getItem(getProgressKey(user));
    if (v5Raw) return normalizeProgress(JSON.parse(v5Raw));

    const v4Key = user && user.id ? `svt_v4_progress_${user.id}` : 'svt_v4_progress_guest';
    const v4Raw = localStorage.getItem(v4Key);
    if (v4Raw) {
      const migrated = normalizeProgress(JSON.parse(v4Raw));
      localStorage.setItem(getProgressKey(user), JSON.stringify(migrated));
      return migrated;
    }

    if (!localStorage.getItem(MIGRATED_FLAG_KEY) && localStorage.getItem('svt_v3_completed')) {
      localStorage.setItem(MIGRATED_FLAG_KEY, '1');
      const v3Prog = normalizeProgress({
        completedChapters: JSON.parse(localStorage.getItem('svt_v3_completed') || '[]'),
        bestScores: JSON.parse(localStorage.getItem('svt_v3_scores') || '{}'),
        eceDone: JSON.parse(localStorage.getItem('svt_v3_ece') || '[]'),
        dailyStreak: parseInt(localStorage.getItem('svt_v3_streak') || '0', 10),
        lastDailyDate: localStorage.getItem('svt_v3_last_daily') || ''
      });
      localStorage.setItem(getProgressKey(user), JSON.stringify(v3Prog));
      return v3Prog;
    }
  } catch (e) {}
  return createEmptyProgress();
}

const initialUser = loadCurrentUser();
const initialProgress = loadUserProgress(initialUser);

let state = {
  showWelcome: true,
  user: initialUser,
  authError: '',
  syncFeedback: '',
  showBackupBox: false,
  editingDates: false,
  tab: 'cours',
  selectedThemeFilter: 'all', // 'all' | 'favs' | 't1'..'t10'
  searchQuery: '',
  activeChapterId: null,
  chapterSubTab: 'resume',
  activeChapterQuiz: [],
  quizAnswers: {},
  quizSubmitted: false,
  defiMode: 'daily', // 'daily' | 'random' | 'bac' | 'errors'
  defiQuestions: [],
  defiAnswers: {},
  defiSubmitted: false,
  defiElapsedSec: 0,
  defiFinalSec: null,
  ideesSubTab: 'plan', // 'plan' | 'sujets' | 'flashcards' | 'methode'
  bacSubjectFilter: 'all',
  activeBacSubjectId: null,
  bacUserKeywords: [],
  bacSubmitted: false,
  bacEvalResult: null,
  grandOralFilter: 'all',
  flashThemeFilter: 'all', // 'all' | 'review' | 'Thème 1'..'Thème 10'
  flashcardIndex: 0,
  flashcardFlipped: false,
  flashcardOrder: [],
  eceThemeFilter: 'all', // 'all' | 'favs' | 'Thème X'
  animThemeFilter: 'all',
  activeAnimId: 'meiose',
  animStep: 1,
  animAutoPlay: false,
  completedChapters: initialProgress.completedChapters,
  bestScores: initialProgress.bestScores,
  eceDone: initialProgress.eceDone,
  dailyStreak: initialProgress.dailyStreak,
  lastDailyDate: initialProgress.lastDailyDate,
  points: initialProgress.points,
  claimedRewards: initialProgress.claimedRewards,
  missedQuestions: initialProgress.missedQuestions,
  favoriteChapters: initialProgress.favoriteChapters,
  favoriteEce: initialProgress.favoriteEce,
  flashMastered: initialProgress.flashMastered,
  flashReview: initialProgress.flashReview,
  bestBacBlanc: initialProgress.bestBacBlanc,
  bacSubjectScores: initialProgress.bacSubjectScores,
  bacDate: initialProgress.bacDate,
  eceDate: initialProgress.eceDate
};

/* ============================================================================
   MINUTERIES (CHRONO DÉFI & LECTURE AUTO DES ANIMATIONS)
   ============================================================================ */
let defiTimerInterval = null;
let animPlayInterval = null;

function stopDefiTimer() {
  if (defiTimerInterval) {
    clearInterval(defiTimerInterval);
    defiTimerInterval = null;
  }
}

function startDefiTimer() {
  stopDefiTimer();
  state.defiElapsedSec = 0;
  state.defiFinalSec = null;
  defiTimerInterval = setInterval(() => {
    if (state.showWelcome || state.tab !== 'defi' || state.defiSubmitted) {
      stopDefiTimer();
      return;
    }
    state.defiElapsedSec += 1;
    const el = document.getElementById('defi-timer-display');
    if (el) el.textContent = `⏱️ ${formatSeconds(state.defiElapsedSec)}`;
  }, 1000);
}

function stopAnimAutoPlay() {
  if (animPlayInterval) {
    clearInterval(animPlayInterval);
    animPlayInterval = null;
  }
  state.animAutoPlay = false;
}

function toggleAnimAutoPlay() {
  if (state.animAutoPlay) {
    stopAnimAutoPlay();
    render();
    return;
  }
  const anim = COURS_DATA.animations.find(a => a.id === state.activeAnimId) || COURS_DATA.animations[0];
  state.animAutoPlay = true;
  if (state.animStep >= anim.steps.length) state.animStep = 1;
  render();

  animPlayInterval = setInterval(() => {
    if (state.showWelcome || state.tab !== 'animations' || !state.animAutoPlay) {
      stopAnimAutoPlay();
      return;
    }
    const curAnim = COURS_DATA.animations.find(a => a.id === state.activeAnimId) || COURS_DATA.animations[0];
    if (state.animStep < curAnim.steps.length) {
      state.animStep += 1;
    } else {
      state.animStep = 1;
    }
    render();
  }, 3000);
}

function selectAnimStep(num) {
  stopAnimAutoPlay();
  state.animStep = num;
  render();
  const zoomModal = document.getElementById('svg-zoom-modal');
  if (zoomModal && !zoomModal.classList.contains('hidden')) {
    openSvgZoom();
  }
}

function stepAnimRelative(delta) {
  const anim = COURS_DATA.animations.find(a => a.id === state.activeAnimId) || COURS_DATA.animations[0];
  const next = Math.max(1, Math.min(anim.steps.length, state.animStep + delta));
  selectAnimStep(next);
}

/* ============================================================================
   MÉLANGE DES QCM & CARNET D'ERREURS
   ============================================================================ */
function shuffleWithRng(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createSeededRng(seedNum) {
  let s = seedNum >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function prepareShuffledQuestion(rawQ, rngFn) {
  const rng = rngFn || Math.random;
  const indexed = rawQ.options.map((text, idx) => ({ text, isCorrect: idx === rawQ.answer }));
  const shuffled = shuffleWithRng(indexed, rng);
  const newAnswer = shuffled.findIndex(item => item.isCorrect);
  return {
    ...rawQ,
    options: shuffled.map(item => item.text),
    answer: newAnswer
  };
}

function getAllQuestionsPool() {
  const pool = [];
  COURS_DATA.themes.forEach(t => {
    t.chapters.forEach(c => {
      c.quiz.forEach((q, idx) => {
        pool.push({
          ...q,
          uid: `${c.id}_q${idx}`,
          chapId: c.id,
          themeId: t.id,
          themeNum: t.num,
          themeTitle: t.title,
          chapTitle: c.title
        });
      });
    });
  });
  return pool;
}

function recordQuizErrors(questions, answersMap) {
  if (!Array.isArray(state.missedQuestions)) state.missedQuestions = [];
  questions.forEach((q, idx) => {
    if (!q.uid) return;
    const isCorrect = answersMap[idx] === q.answer;
    const pos = state.missedQuestions.indexOf(q.uid);
    if (!isCorrect && pos === -1) {
      state.missedQuestions.push(q.uid);
    } else if (isCorrect && pos !== -1) {
      state.missedQuestions.splice(pos, 1);
    }
  });
}

/* ============================================================================
   FLASHCARDS INTELLIGENTES (RÉPÉTITION ESPACÉE LEITNER) & TROPHÉES
   ============================================================================ */
function buildFlashcardDeck() {
  const allKeys = Object.keys(COURS_DATA.definitions);
  const filtered = allKeys.filter(k => {
    const def = COURS_DATA.definitions[k];
    if (state.flashThemeFilter === 'review') return (state.flashReview || []).includes(k);
    if (state.flashThemeFilter !== 'all') return def.theme === state.flashThemeFilter;
    return true;
  });

  // Priorité Leitner : 1) À revoir, 2) Nouvelles / non maîtrisées, 3) Déjà maîtrisées
  const toReview = shuffleWithRng(filtered.filter(k => (state.flashReview || []).includes(k)), Math.random);
  const unseen = shuffleWithRng(filtered.filter(k => !(state.flashReview || []).includes(k) && !(state.flashMastered || []).includes(k)), Math.random);
  const mastered = shuffleWithRng(filtered.filter(k => (state.flashMastered || []).includes(k) && !(state.flashReview || []).includes(k)), Math.random);

  state.flashcardOrder = [...toReview, ...unseen, ...mastered];
  state.flashcardIndex = 0;
  state.flashcardFlipped = false;
}
buildFlashcardDeck();

function setFlashThemeFilter(filterVal) {
  state.flashThemeFilter = filterVal;
  buildFlashcardDeck();
  render();
}

function markFlashcard(cardKey, mastered) {
  if (!Array.isArray(state.flashMastered)) state.flashMastered = [];
  if (!Array.isArray(state.flashReview)) state.flashReview = [];

  if (mastered) {
    if (!state.flashMastered.includes(cardKey)) state.flashMastered.push(cardKey);
    const rIdx = state.flashReview.indexOf(cardKey);
    if (rIdx !== -1) state.flashReview.splice(rIdx, 1);
    awardPointsOnce('flash_' + cardKey, 5);
  } else {
    if (!state.flashReview.includes(cardKey)) state.flashReview.push(cardKey);
    const mIdx = state.flashMastered.indexOf(cardKey);
    if (mIdx !== -1) state.flashMastered.splice(mIdx, 1);
    // Remet la carte un peu plus loin dans le paquet courant pour répétition rapide
    const curOrder = state.flashcardOrder;
    const insertAt = Math.min(curOrder.length, state.flashcardIndex + 3);
    curOrder.splice(insertAt, 0, cardKey);
  }

  saveStorage();
  if (state.flashcardOrder.length > 0) {
    state.flashcardIndex = (state.flashcardIndex + 1) % state.flashcardOrder.length;
  }
  state.flashcardFlipped = false;
  if (state.flashThemeFilter === 'review' && state.flashReview.length === 0) {
    buildFlashcardDeck();
  }
  render();
}

function getStudentTrophies() {
  const totalChap = COURS_DATA.themes.reduce((acc, t) => acc + t.chapters.length, 0);
  const animsSeen = COURS_DATA.animations.filter(a => (state.claimedRewards || []).includes('anim_' + a.id)).length;
  return [
    { icon: '🔥', title: 'Régulier', desc: '3 j de série', ok: state.dailyStreak >= 3 },
    { icon: '⚡', title: 'Assidu', desc: '7 j de série', ok: state.dailyStreak >= 7 },
    { icon: '📖', title: 'En route', desc: '5 chapitres', ok: state.completedChapters.length >= 5 },
    { icon: '🎓', title: '100 % Cours', desc: `${totalChap} chapitres`, ok: state.completedChapters.length >= totalChap },
    { icon: '🧪', title: 'As des TP', desc: '10+ ECE', ok: state.eceDone.length >= 10 },
    { icon: '🎬', title: 'Visuel', desc: '10+ anims', ok: animsSeen >= 10 },
    { icon: '🏆', title: 'Mention TB', desc: '≥ 16/20 Bac', ok: state.bestBacBlanc !== null && state.bestBacBlanc >= 16 },
    { icon: '🧠', title: 'Mémoire', desc: '30 flashcards', ok: (state.flashMastered || []).length >= 30 }
  ];
}

function getDailyMission() {
  const items = [];
  const today = getTodayKey();
  if (state.lastDailyDate !== today) {
    items.push({ icon: '⚡', label: 'Faire le Défi du jour (5 questions)', action: "enterApp('defi')", badge: '+20 pts' });
  }
  // Prochain chapitre non complété
  let nextChap = null;
  for (const t of COURS_DATA.themes) {
    for (const c of t.chapters) {
      if (!state.completedChapters.includes(c.id)) {
        nextChap = { theme: t, chap: c };
        break;
      }
    }
    if (nextChap) break;
  }
  if (nextChap) {
    items.push({
      icon: '📘',
      label: `Réviser : ${nextChap.theme.num} — ${nextChap.chap.title}`,
      action: `openChapterFromWelcome('${nextChap.chap.id}')`,
      badge: 'Cours'
    });
  }
  // Prochaine ECE non maîtrisée
  const nextEce = COURS_DATA.eceList.find(e => !state.eceDone.includes(e.id));
  if (nextEce) {
    items.push({
      icon: '🧪',
      label: `Revoir l’ECE : ${nextEce.title}`,
      action: "enterApp('ece')",
      badge: 'ECE'
    });
  }
  // Flashcards à revoir ou non maîtrisées
  const totalDefs = Object.keys(COURS_DATA.definitions).length;
  const remainingFlash = totalDefs - (state.flashMastered || []).length;
  if (remainingFlash > 0) {
    const revCount = (state.flashReview || []).length;
    items.push({
      icon: '💡',
      label: revCount > 0 ? `Revoir tes ${revCount} flashcard(s) prioritaires` : `Maîtriser 5 nouvelles flashcards (${remainingFlash} restantes)`,
      action: "openFlashcardsFromWelcome()",
      badge: 'Leitner'
    });
  }
  return items.slice(0, 3);
}

/* ============================================================================
   POINTS, RANG & PERSISTANCE
   ============================================================================ */
/* ============================================================================
   V6 : AMBIANCES COULEUR, ICÔNES THÈMES, TOASTS, CONFETTIS & PROGRESSION XP
   ============================================================================ */
const THEME_ICONS = {
  t1: '🧬', 'Thème 1': '🧬',
  t2: '🦠', 'Thème 2': '🦠',
  t3: '🌋', 'Thème 3': '🌋',
  t4: '🌱', 'Thème 4': '🌱',
  t5: '🌸', 'Thème 5': '🌸',
  t6: '🌾', 'Thème 6': '🌾',
  t7: '🌍', 'Thème 7': '🌍',
  t8: '🧠', 'Thème 8': '🧠',
  t9: '💪', 'Thème 9': '💪',
  t10: '🫀', 'Thème 10': '🫀'
};

function getThemeIcon(key) {
  return THEME_ICONS[key] || '📘';
}

const SKIN_THEME_COLORS = {
  emerald: '#059669',
  ocean: '#0284c7',
  sunset: '#ea580c'
};

let currentAppSkin = localStorage.getItem('svt_v6_skin') || 'emerald';

function setAppSkin(skin, silent) {
  if (!SKIN_THEME_COLORS[skin]) skin = 'emerald';
  currentAppSkin = skin;
  document.documentElement.setAttribute('data-skin', skin);
  localStorage.setItem('svt_v6_skin', skin);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', SKIN_THEME_COLORS[skin]);
  if (!silent) {
    const names = { emerald: '🌿 Ambiance Émeraude', ocean: '🌊 Ambiance Océan', sunset: '🌅 Ambiance Ambre' };
    showToast(names[skin]);
    render();
  }
}
setAppSkin(currentAppSkin, true);

function showToast(message) {
  const cont = document.getElementById('toast-container');
  if (!cont) return;
  const el = document.createElement('div');
  el.className = 'v6-toast';
  el.textContent = message;
  cont.appendChild(el);
  setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 2500);
}

function launchConfetti() {
  const layer = document.getElementById('confetti-layer');
  if (!layer) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const palette = ['#10b981', '#f59e0b', '#6366f1', '#ec4899', '#0ea5e9', '#fbbf24'];
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = palette[i % palette.length];
    piece.style.setProperty('--dur', `${1.4 + Math.random() * 1.1}s`);
    piece.style.setProperty('--delay', `${Math.random() * 0.35}s`);
    layer.appendChild(piece);
    setTimeout(() => { if (piece.parentNode) piece.parentNode.removeChild(piece); }, 2800);
  }
}

function renderProgressRing(pct, size) {
  const s = size || 64;
  const r = (s - 8) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return `
    <div class="relative shrink-0 flex items-center justify-center" style="width:${s}px;height:${s}px;">
      <svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" style="transform:rotate(-90deg);">
        <circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="none" stroke-width="5.5" class="ring-track"/>
        <circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="none" stroke-width="5.5" class="ring-fill" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/>
      </svg>
      <span class="absolute text-xs font-black text-white">${pct}%</span>
    </div>
  `;
}

function getRankProgress(pts) {
  const tiers = [
    { min: 0,    label: '✨ Débutant' },
    { min: 100,  label: '🌱 Explorateur' },
    { min: 250,  label: '🧬 Chercheur confirmé' },
    { min: 500,  label: '🔬 Expert SVT' },
    { min: 800,  label: '🏆 Prêt pour le BAC' },
    { min: 1200, label: '👑 Major SVT' }
  ];
  let cur = tiers[0];
  let next = null;
  for (let i = 0; i < tiers.length; i++) {
    if (pts >= tiers[i].min) {
      cur = tiers[i];
      next = tiers[i + 1] || null;
    }
  }
  if (!next) return { cur: cur.label, next: null, pct: 100, remaining: 0 };
  const span = next.min - cur.min;
  const pct = Math.min(100, Math.round(((pts - cur.min) / span) * 100));
  return { cur: cur.label, next: next.label, pct, remaining: next.min - pts };
}

function awardPointsOnce(rewardKey, pts) {
  if (!state.claimedRewards) state.claimedRewards = [];
  if (state.claimedRewards.includes(rewardKey)) return false;
  state.claimedRewards.push(rewardKey);
  state.points = (state.points || 0) + pts;
  saveStorage();
  showToast(`⭐ +${pts} pts !`);
  return true;
}

function getStudentRank(pts) {
  if (pts >= 1200) return '👑 Major SVT';
  if (pts >= 800) return '🏆 Prêt pour le BAC';
  if (pts >= 500) return '🔬 Expert SVT';
  if (pts >= 250) return '🧬 Chercheur confirmé';
  if (pts >= 100) return '🌱 Explorateur';
  return '✨ Débutant';
}

const COLOR_MAP = {
  emerald: { badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300', border: 'border-emerald-200 dark:border-emerald-800/60' },
  teal:    { badge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300', border: 'border-teal-200 dark:border-teal-800/60' },
  amber:   { badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300', border: 'border-amber-200 dark:border-amber-800/60' },
  green:   { badge: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300', border: 'border-green-200 dark:border-green-800/60' },
  pink:    { badge: 'bg-pink-100 text-pink-800 dark:bg-pink-900/50 dark:text-pink-300', border: 'border-pink-200 dark:border-pink-800/60' },
  lime:    { badge: 'bg-lime-100 text-lime-800 dark:bg-lime-900/50 dark:text-lime-300', border: 'border-lime-200 dark:border-lime-800/60' },
  sky:     { badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300', border: 'border-sky-200 dark:border-sky-800/60' },
  indigo:  { badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300', border: 'border-indigo-200 dark:border-indigo-800/60' },
  rose:    { badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300', border: 'border-rose-200 dark:border-rose-800/60' },
  purple:  { badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300', border: 'border-purple-200 dark:border-purple-800/60' }
};

function saveStorage() {
  const payload = {
    completedChapters: state.completedChapters,
    bestScores: state.bestScores,
    eceDone: state.eceDone,
    dailyStreak: state.dailyStreak,
    lastDailyDate: state.lastDailyDate,
    points: state.points || 0,
    claimedRewards: state.claimedRewards || [],
    missedQuestions: state.missedQuestions || [],
    favoriteChapters: state.favoriteChapters || [],
    favoriteEce: state.favoriteEce || [],
    flashMastered: state.flashMastered || [],
    flashReview: state.flashReview || [],
    bestBacBlanc: state.bestBacBlanc,
    bacSubjectScores: state.bacSubjectScores || {},
    bacDate: state.bacDate,
    eceDate: state.eceDate
  };
  try {
    localStorage.setItem(getProgressKey(state.user), JSON.stringify(payload));
  } catch (e) {}
  updateHeaderBadges();
}

function updateHeaderBadges() {
  const sc = document.getElementById('score-badge');
  if (sc) sc.textContent = `⭐ ${state.points || 0} pts`;
  const sb = document.getElementById('streak-badge');
  if (sb) sb.textContent = `🔥 ${state.dailyStreak}`;
  const ub = document.getElementById('user-header-btn');
  if (ub) {
    if (state.user) {
      ub.textContent = `👤 ${state.user.name.split(' ')[0].slice(0, 10)}`;
      ub.className = 'text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-600 text-white hover:bg-emerald-700 transition';
    } else {
      ub.textContent = 'Connexion';
      ub.className = 'text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition';
    }
  }
  const defiDot = document.getElementById('defi-nav-dot');
  if (defiDot) {
    const hasPending = state.lastDailyDate !== getTodayKey() || (state.missedQuestions || []).length > 0;
    defiDot.classList.toggle('hidden', !hasPending);
  }
}

/* ============================================================================
   NAVIGATION, DATES, FAVORIS & COMPTE ÉLÈVE
   ============================================================================ */
function openWelcome() {
  stopDefiTimer();
  stopAnimAutoPlay();
  state.showWelcome = true;
  state.authError = '';
  state.syncFeedback = '';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function enterApp(targetTab = 'cours') {
  state.showWelcome = false;
  state.tab = targetTab;
  state.activeChapterId = null;
  if (targetTab === 'defi') {
    if (state.defiQuestions.length === 0) initDailyChallenge('daily');
    else if (!state.defiSubmitted) startDefiTimer();
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openChapterFromWelcome(chapterId) {
  state.showWelcome = false;
  state.tab = 'cours';
  openChapter(chapterId);
}

function openFlashcardsFromWelcome() {
  state.showWelcome = false;
  state.tab = 'idees';
  state.ideesSubTab = 'flashcards';
  if ((state.flashReview || []).length > 0) state.flashThemeFilter = 'review';
  else state.flashThemeFilter = 'all';
  buildFlashcardDeck();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openBacBlancDirect() {
  state.showWelcome = false;
  state.tab = 'defi';
  state.activeChapterId = null;
  initDailyChallenge('bac');
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openBacSubjectsDirect() {
  state.showWelcome = false;
  state.tab = 'idees';
  state.ideesSubTab = 'sujets';
  state.activeBacSubjectId = null;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function jumpToTheme(themeId) {
  stopDefiTimer();
  state.showWelcome = false;
  state.tab = 'cours';
  state.activeChapterId = null;
  state.selectedThemeFilter = themeId;
  state.searchQuery = '';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function saveExamDates(event) {
  event.preventDefault();
  const bacIn = document.getElementById('bac-date-input');
  const eceIn = document.getElementById('ece-date-input');
  if (bacIn && bacIn.value) state.bacDate = bacIn.value;
  if (eceIn && eceIn.value) state.eceDate = eceIn.value;
  state.editingDates = false;
  saveStorage();
  render();
}

function toggleFavoriteChapter(chapId, event) {
  if (event) event.stopPropagation();
  if (!Array.isArray(state.favoriteChapters)) state.favoriteChapters = [];
  const idx = state.favoriteChapters.indexOf(chapId);
  if (idx === -1) state.favoriteChapters.push(chapId);
  else state.favoriteChapters.splice(idx, 1);
  saveStorage();
  render();
}

function toggleFavoriteEce(eceId) {
  if (!Array.isArray(state.favoriteEce)) state.favoriteEce = [];
  const idx = state.favoriteEce.indexOf(eceId);
  if (idx === -1) state.favoriteEce.push(eceId);
  else state.favoriteEce.splice(idx, 1);
  saveStorage();
  render();
}

function applyLoadedProgress(prog) {
  state.completedChapters = prog.completedChapters;
  state.bestScores = prog.bestScores;
  state.eceDone = prog.eceDone;
  state.dailyStreak = prog.dailyStreak;
  state.lastDailyDate = prog.lastDailyDate;
  state.points = prog.points;
  state.claimedRewards = prog.claimedRewards;
  state.missedQuestions = prog.missedQuestions;
  state.favoriteChapters = prog.favoriteChapters;
  state.favoriteEce = prog.favoriteEce;
  state.flashMastered = prog.flashMastered;
  state.flashReview = prog.flashReview;
  state.bestBacBlanc = prog.bestBacBlanc;
  state.bacSubjectScores = prog.bacSubjectScores || {};
  state.bacDate = prog.bacDate;
  state.eceDate = prog.eceDate;
  buildFlashcardDeck();
}

function handleStudentLogin(event) {
  event.preventDefault();
  const nameInput = document.getElementById('student-name-input');
  const name = (nameInput ? nameInput.value : '').trim();

  if (name.length < 2) {
    state.authError = 'Entre ton prénom (au moins 2 lettres) pour connecter ton compte.';
    render();
    return;
  }

  const slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_') || 'eleve';
  const user = { id: slug, name: name.slice(0, 32) };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  state.user = user;
  state.authError = '';
  applyLoadedProgress(loadUserProgress(user));
  saveStorage();
  enterApp('cours');
}

function logoutStudent() {
  stopDefiTimer();
  stopAnimAutoPlay();
  localStorage.removeItem(CURRENT_USER_KEY);
  state.user = null;
  applyLoadedProgress(loadUserProgress(null));
  state.showWelcome = true;
  state.showBackupBox = false;
  state.syncFeedback = '';
  render();
}

async function copyBackupCode() {
  const payload = {
    v: 5.2,
    user: state.user,
    prog: {
      completedChapters: state.completedChapters,
      bestScores: state.bestScores,
      eceDone: state.eceDone,
      dailyStreak: state.dailyStreak,
      lastDailyDate: state.lastDailyDate,
      points: state.points,
      claimedRewards: state.claimedRewards,
      missedQuestions: state.missedQuestions,
      favoriteChapters: state.favoriteChapters,
      favoriteEce: state.favoriteEce,
      flashMastered: state.flashMastered,
      flashReview: state.flashReview,
      bestBacBlanc: state.bestBacBlanc,
      bacSubjectScores: state.bacSubjectScores || {},
      bacDate: state.bacDate,
      eceDate: state.eceDate
    }
  };
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(code);
      state.syncFeedback = '✓ Code de sauvegarde copié ! Enregistre-le dans tes notes pour transférer ta progression.';
      render();
      return;
    } catch (e) {}
  }
  prompt('Copie ce code de sauvegarde :', code);
}

function importBackupCode() {
  const input = document.getElementById('backup-code-input');
  const raw = (input ? input.value : '').trim();
  if (!raw) {
    state.syncFeedback = '⚠️ Colle d’abord un code de sauvegarde.';
    render();
    return;
  }
  try {
    const decoded = JSON.parse(decodeURIComponent(escape(atob(raw))));
    if (!decoded || !decoded.prog) throw new Error('Format invalide');
    if (decoded.user && decoded.user.name && decoded.user.id) {
      state.user = { id: String(decoded.user.id).slice(0, 32), name: String(decoded.user.name).slice(0, 32) };
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(state.user));
    }
    applyLoadedProgress(normalizeProgress(decoded.prog));
    saveStorage();
    state.syncFeedback = '✓ Progression restaurée avec succès !';
    state.showBackupBox = false;
  } catch (e) {
    state.syncFeedback = '⚠️ Code invalide ou incomplet. Vérifie que tu as tout copié.';
  }
  render();
}

async function shareApp() {
  const shareUrl = window.location.href.split('#')[0];
  const shareData = {
    title: 'SVT Pocket — Spé Terminale BAC',
    text: 'Révise la Spé SVT Terminale avec SVT Pocket (160 QCM, Bac Blanc /20, 60 flashcards, ECE, Grand Oral et 15 animations) :',
    url: shareUrl
  };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      state.syncFeedback = '✓ Merci pour le partage !';
      render();
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(shareUrl);
      state.syncFeedback = '✓ Lien de l’application copié ! Tu peux l’envoyer à tes camarades.';
      render();
      return;
    } catch (e) {}
  }
  prompt('Copie le lien de l’application pour le partager :', shareUrl);
}

/* ============================================================================
   ÉCRAN D'ACCUEIL (COMPTE À REBOURS + MISSION DU JOUR + TROPHÉES)
   ============================================================================ */
function renderWelcomeScreen() {
  const totalChap = COURS_DATA.themes.reduce((acc, t) => acc + t.chapters.length, 0);
  const totalEce = COURS_DATA.eceList.length;
  const totalQcm = getAllQuestionsPool().length;
  const totalDefs = Object.keys(COURS_DATA.definitions).length;
  const pctChap = totalChap ? Math.round((state.completedChapters.length / totalChap) * 100) : 0;
  const errCount = (state.missedQuestions || []).length;
  const bacDays = daysUntilDate(state.bacDate);
  const eceDays = daysUntilDate(state.eceDate);
  const mission = getDailyMission();
  const trophies = getStudentTrophies();
  const unlockedTrophies = trophies.filter(t => t.ok).length;
  const rankInfo = getRankProgress(state.points || 0);

  return `
    <div class="v6-enter space-y-4 py-1">
      <!-- Carte Hero V6 avec anneau de progression SVG -->
      <div class="v6-hero rounded-3xl text-white p-5 space-y-3.5">
        <div class="flex items-center justify-between gap-3 relative">
          <div class="flex items-center gap-3 min-w-0">
            <img src="./icon-192.png?v=6.0" alt="Logo SVT Pocket" class="w-14 h-14 rounded-2xl object-cover bg-white border-2 border-white/80 shadow-md shrink-0" />
            <div class="min-w-0">
              <span class="text-[10px] font-extrabold uppercase tracking-widest opacity-90">Terminale Spé • V6</span>
              <h2 class="text-lg font-black leading-tight truncate">SVT Pocket</h2>
              <p class="text-[11px] opacity-90 truncate">Ton coach BAC 100 % hors-ligne</p>
            </div>
          </div>
          ${renderProgressRing(pctChap, 62)}
        </div>
        <div class="grid grid-cols-4 gap-1.5 pt-0.5 text-center relative">
          <div class="bg-white/15 rounded-2xl py-2 px-1">
            <div class="text-sm font-black">${totalChap}</div>
            <div class="text-[9px] uppercase font-bold opacity-90">Cours</div>
          </div>
          <div class="bg-white/15 rounded-2xl py-2 px-1">
            <div class="text-sm font-black">${totalQcm}</div>
            <div class="text-[9px] uppercase font-bold opacity-90">QCM</div>
          </div>
          <div class="bg-white/15 rounded-2xl py-2 px-1">
            <div class="text-sm font-black">${totalDefs}</div>
            <div class="text-[9px] uppercase font-bold opacity-90">Flash 3D</div>
          </div>
          <div class="bg-white/15 rounded-2xl py-2 px-1">
            <div class="text-sm font-black">${COURS_DATA.animations.length}</div>
            <div class="text-[9px] uppercase font-bold opacity-90">Anims</div>
          </div>
        </div>
      </div>

      <!-- Compte à rebours BAC & ECE + Ambiance -->
      <div class="v6-card rounded-3xl p-4 space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-slate-900 dark:text-white">⏳ Objectifs & Ambiance</span>
          <div class="flex items-center gap-2">
            <div class="flex items-center gap-1.5" title="Changer l'ambiance couleur">
              <button onclick="setAppSkin('emerald')" aria-label="Ambiance Émeraude" class="skin-dot ${currentAppSkin === 'emerald' ? 'skin-dot-active' : ''}" style="background:linear-gradient(135deg,#059669,#0d9488)"></button>
              <button onclick="setAppSkin('ocean')" aria-label="Ambiance Océan" class="skin-dot ${currentAppSkin === 'ocean' ? 'skin-dot-active' : ''}" style="background:linear-gradient(135deg,#0284c7,#4f46e5)"></button>
              <button onclick="setAppSkin('sunset')" aria-label="Ambiance Ambre" class="skin-dot ${currentAppSkin === 'sunset' ? 'skin-dot-active' : ''}" style="background:linear-gradient(135deg,#ea580c,#db2777)"></button>
            </div>
            <button onclick="state.editingDates=!state.editingDates; render();" class="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
              ${state.editingDates ? 'Fermer' : 'Dates'}
            </button>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2 text-center">
          <div class="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60">
            <div class="text-lg font-black text-indigo-700 dark:text-indigo-300">${formatCountdown(bacDays)}</div>
            <div class="text-[10px] font-bold text-slate-600 dark:text-slate-300">Écrit Spé SVT</div>
          </div>
          <div class="p-2.5 rounded-xl bg-teal-100 dark:bg-teal-900/50 border border-teal-200 dark:border-teal-800/60">
            <div class="text-lg font-black text-teal-800 dark:text-teal-300">${formatCountdown(eceDays)}</div>
            <div class="text-[10px] font-bold text-slate-600 dark:text-slate-300">Épreuve ECE</div>
          </div>
        </div>
        ${state.editingDates ? `
          <form onsubmit="saveExamDates(event)" class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 space-y-2">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-[10px] font-bold text-slate-500 mb-1">Date Écrit / DS</label>
                <input id="bac-date-input" type="date" value="${escapeHtml(state.bacDate)}" class="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px]"/>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-500 mb-1">Date ECE</label>
                <input id="ece-date-input" type="date" value="${escapeHtml(state.eceDate)}" class="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px]"/>
              </div>
            </div>
            <button type="submit" class="w-full py-2 rounded-lg bg-emerald-600 text-white text-[11px] font-extrabold">Enregistrer mes dates</button>
          </form>
        ` : ''}
      </div>

      <!-- Mission du jour intelligente -->
      ${mission.length > 0 ? `
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-amber-200 dark:border-amber-800/60 shadow-xs space-y-2.5">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-extrabold text-amber-800 dark:text-amber-300">🎯 Ta Mission du jour</h3>
            <span class="text-[10px] font-bold text-slate-400">10 min recommandées</span>
          </div>
          <div class="space-y-1.5">
            ${mission.map(m => `
              <button onclick="${m.action}" class="w-full text-left p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 hover:bg-amber-50 dark:hover:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between gap-2 transition">
                <span class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${m.icon} ${escapeHtml(m.label)}</span>
                <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 shrink-0">${m.badge}</span>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Carte Connexion / Compte Élève -->
      ${state.user ? `
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-emerald-200 dark:border-emerald-800/70 shadow-xs space-y-3.5">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-11 h-11 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-black text-base shrink-0">
                ${escapeHtml(state.user.name.charAt(0).toUpperCase())}
              </div>
              <div class="min-w-0">
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Compte local</div>
                <div class="text-sm font-extrabold truncate">${escapeHtml(state.user.name)}</div>
                <div class="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 truncate">${getStudentRank(state.points || 0)} • ⭐ ${state.points || 0} pts</div>
              </div>
            </div>
            <button onclick="logoutStudent()" class="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline shrink-0">
              Déconnexion
            </button>
          </div>

          <!-- Barre d'XP vers le prochain rang -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-[11px] font-bold">
              <span class="text-slate-600 dark:text-slate-300">${rankInfo.next ? `Prochain rang : ${rankInfo.next}` : '👑 Rang maximal atteint !'}</span>
              <span class="text-indigo-600 dark:text-indigo-400">${rankInfo.next ? `−${rankInfo.remaining} pts` : '100 %'}</span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div class="h-2.5 rounded-full bg-indigo-500 transition-all" style="width:${rankInfo.pct}%"></div>
            </div>
          </div>

          <!-- Résumé chiffré -->
          <div class="grid grid-cols-4 gap-1.5 text-center">
            <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/70">
              <div class="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">${state.completedChapters.length}/${totalChap}</div>
              <div class="text-[9px] font-semibold text-slate-500">Cours</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/70">
              <div class="text-xs font-extrabold text-amber-600 dark:text-amber-400">🔥 ${state.dailyStreak}</div>
              <div class="text-[9px] font-semibold text-slate-500">Série</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/70">
              <div class="text-xs font-extrabold text-teal-600 dark:text-teal-400">${state.eceDone.length}/${totalEce}</div>
              <div class="text-[9px] font-semibold text-slate-500">ECE</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/70">
              <div class="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">${state.bestBacBlanc !== null ? `${state.bestBacBlanc}/20` : '—'}</div>
              <div class="text-[9px] font-semibold text-slate-500">Bac Blanc</div>
            </div>
          </div>

          <!-- Bouton principal d'entrée tactile 3D -->
          <button onclick="enterApp('cours')" class="btn-3d btn-3d-brand w-full py-3.5 rounded-2xl text-sm font-black">
            Accéder à mes révisions →
          </button>

          <!-- Accès directs -->
          <div class="grid grid-cols-2 gap-2">
            <button onclick="openBacBlancDirect()" class="py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-800 dark:text-indigo-300 text-xs font-extrabold">
              🎓 Bac Blanc /20
            </button>
            <button onclick="openBacSubjectsDirect()" class="py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold">
              📝 Sujets BAC (Mots-clés)
            </button>
          </div>

          ${errCount > 0 ? `
            <button onclick="openErrorsReview()" class="w-full py-2.5 px-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-extrabold flex items-center justify-between">
              <span>🎯 Carnet d'erreurs à retravailler</span>
              <span class="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px]">${errCount}</span>
            </button>
          ` : ''}

          <!-- Trophées déblocables -->
          <div class="pt-2 border-t border-slate-100 dark:border-slate-700/70 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-extrabold text-slate-700 dark:text-slate-200">🏅 Mes trophées</span>
              <span class="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">${unlockedTrophies}/${trophies.length} débloqués</span>
            </div>
            <div class="grid grid-cols-4 gap-1.5 text-center">
              ${trophies.map(tr => `
                <div class="p-2 rounded-2xl border transition ${tr.ok ? 'trophy-unlocked' : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 opacity-50 grayscale'}">
                  <div class="text-base leading-none">${tr.icon}</div>
                  <div class="text-[9px] font-extrabold mt-1 truncate text-slate-800 dark:text-slate-100">${tr.title}</div>
                  <div class="text-[9px] text-slate-500 truncate">${tr.desc}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Sauvegarde / Transfert de progression -->
          <div class="pt-1 border-t border-slate-100 dark:border-slate-700/70 space-y-2">
            <button onclick="state.showBackupBox=!state.showBackupBox; render();" class="w-full text-[11px] font-bold text-slate-500 dark:text-slate-400 hover:text-emerald-600 flex items-center justify-center gap-1">
              <span>💾 Sauvegarder ou transférer ma progression</span>
            </button>
            ${state.showBackupBox ? `
              <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 space-y-2">
                <button onclick="copyBackupCode()" class="w-full py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-extrabold">
                  📋 Copier mon code de sauvegarde
                </button>
                <div class="flex gap-1.5">
                  <input id="backup-code-input" type="text" placeholder="Coller un code ici pour restaurer..." class="flex-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] focus:outline-none focus:ring-2 focus:ring-emerald-500"/>
                  <button onclick="importBackupCode()" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-extrabold shrink-0">OK</button>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      ` : `
        <form onsubmit="handleStudentLogin(event)" class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-xs space-y-3">
          <div>
            <h3 class="text-sm font-extrabold text-slate-900 dark:text-white">👤 Connecter mon compte élève</h3>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Enregistre ta progression, tes scores Bac Blanc, tes trophées et tes favoris uniquement sur ton appareil.</p>
          </div>

          ${state.authError ? `<div class="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs font-bold">${escapeHtml(state.authError)}</div>` : ''}

          <div>
            <label for="student-name-input" class="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Ton prénom *</label>
            <input id="student-name-input" type="text" maxlength="32" required placeholder="Ex : Lucas, Emma..." class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"/>
          </div>

          <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow transition">
            Connecter mon compte & commencer →
          </button>

          <div class="text-center pt-1">
            <button type="button" onclick="enterApp('cours')" class="text-[11px] font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline">
              Continuer sans compte (invité)
            </button>
          </div>
        </form>
      `}

      <!-- Carte Installer l'application -->
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-xs space-y-2.5">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="text-xs font-extrabold text-slate-900 dark:text-white">📲 Installer l'application</h3>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${swReadyOffline ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}">${swReadyOffline ? '✓ Prêt hors-ligne' : 'Hors-ligne après 1er chargement'}</span>
        </div>
        <button onclick="triggerInstallApp()" class="w-full py-2.5 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition ${
          isStandaloneInstalled
            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
            : 'bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 text-white shadow'
        }">
          <span>${isStandaloneInstalled ? '✓ Application installée (Voir le guide)' : (deferredInstallPrompt ? '⬇ Installer l’application maintenant' : '📲 Installer sur mon téléphone (iOS / Android)')}</span>
        </button>
      </div>

      <!-- Partage -->
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-xs space-y-2">
        <button onclick="shareApp()" class="w-full py-2.5 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold flex items-center justify-center gap-2 transition">
          <span>🔗 Partager l'application à un camarade</span>
        </button>
        ${state.syncFeedback ? `<p class="text-[11px] font-bold text-center text-emerald-600 dark:text-emerald-400">${escapeHtml(state.syncFeedback)}</p>` : ''}
      </div>
    </div>
  `;
}

/* ============================================================================
   THÈME SOMBRE, MOTS-CLÉS & NAVIGATION ONGLETS
   ============================================================================ */
function updateNavActiveState() {
  document.querySelectorAll('#bottom-nav .nav-btn').forEach(btn => {
    const active = btn.dataset.tab === state.tab;
    btn.classList.toggle('nav-btn-active', active);
    btn.classList.toggle('nav-btn-inactive', !active);
  });
}

function toggleDarkMode() {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('svt_v3_dark', document.documentElement.classList.contains('dark') ? '1' : '0');
}
if (localStorage.getItem('svt_v3_dark') === '1') document.documentElement.classList.add('dark');

function parseKeywords(text) {
  return text.replace(/\[\[([a-zA-Z0-9_]+)\|([^\]]+)\]\]/g, (_, key, label) => {
    return `<button onclick="openDefModal('${key}')" class="font-semibold text-emerald-700 dark:text-emerald-300 underline decoration-dotted underline-offset-2 hover:text-emerald-500">${escapeHtml(label)}</button>`;
  });
}

function openDefModal(key) {
  const def = COURS_DATA.definitions[key];
  if (!def) return;
  document.getElementById('def-title').textContent = def.title;
  document.getElementById('def-body').textContent = def.text;
  openModalById('def-modal');
}

function switchTab(tab) {
  if (tab !== 'animations') stopAnimAutoPlay();
  if (tab !== 'defi') stopDefiTimer();
  state.tab = tab;
  state.activeChapterId = null;
  if (tab === 'defi') {
    if (state.defiQuestions.length === 0) initDailyChallenge('daily');
    else if (!state.defiSubmitted) startDefiTimer();
  }
  updateNavActiveState();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openErrorsReview() {
  state.showWelcome = false;
  state.tab = 'defi';
  state.activeChapterId = null;
  initDailyChallenge('errors');
  updateNavActiveState();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function findChapterById(chapterId) {
  for (const t of COURS_DATA.themes) {
    const found = t.chapters.find(c => c.id === chapterId);
    if (found) return { theme: t, chapter: found };
  }
  return null;
}

function prepareChapterQuiz(chapter) {
  state.activeChapterQuiz = chapter.quiz.map((q, idx) =>
    prepareShuffledQuestion({ ...q, uid: `${chapter.id}_q${idx}` }, Math.random)
  );
  state.quizAnswers = {};
  state.quizSubmitted = false;
}

function openChapter(chapterId) {
  const found = findChapterById(chapterId);
  if (!found) return;
  state.activeChapterId = chapterId;
  state.chapterSubTab = 'resume';
  prepareChapterQuiz(found.chapter);
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openAnimationDirect(animId) {
  stopAnimAutoPlay();
  state.tab = 'animations';
  state.activeChapterId = null;
  state.animThemeFilter = 'all';
  state.activeAnimId = animId;
  state.animStep = 1;
  updateNavActiveState();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleSearchInput(val) {
  state.searchQuery = val;
  const listEl = document.getElementById('themes-list-container');
  if (listEl) {
    listEl.innerHTML = renderThemesCardsHtml();
  } else {
    render();
  }
}

/* ============================================================================
   DÉFI DU JOUR, DÉFI LIBRE, BAC BLANC (/20) & CARNET D'ERREURS
   ============================================================================ */
function initDailyChallenge(mode) {
  state.defiMode = mode;
  state.defiAnswers = {};
  state.defiSubmitted = false;
  const pool = getAllQuestionsPool();

  if (mode === 'daily') {
    const today = getTodayKey();
    let seed = 0;
    for (let i = 0; i < today.length; i++) seed = (seed * 31 + today.charCodeAt(i)) % 100000;
    const rng = createSeededRng(seed + 1337);
    const picked = [];
    const used = new Set();
    while (picked.length < 5 && used.size < pool.length) {
      const idx = Math.floor(rng() * pool.length);
      if (!used.has(idx)) {
        used.add(idx);
        picked.push(prepareShuffledQuestion(pool[idx], rng));
      }
    }
    state.defiQuestions = picked;
    startDefiTimer();
  } else if (mode === 'bac') {
    // 2 questions tirées au hasard par thème × 10 thèmes = 20 questions équilibrées !
    const picked = [];
    COURS_DATA.themes.forEach(t => {
      const themePool = pool.filter(q => q.themeId === t.id);
      const chosen = shuffleWithRng(themePool, Math.random).slice(0, 2);
      chosen.forEach(q => picked.push(prepareShuffledQuestion(q, Math.random)));
    });
    state.defiQuestions = shuffleWithRng(picked, Math.random);
    startDefiTimer();
  } else if (mode === 'errors') {
    const missedSet = new Set(state.missedQuestions || []);
    const missedPool = pool.filter(q => missedSet.has(q.uid));
    const shuffled = shuffleWithRng(missedPool, Math.random);
    state.defiQuestions = shuffled.slice(0, 8).map(q => prepareShuffledQuestion(q, Math.random));
    if (state.defiQuestions.length > 0) startDefiTimer();
    else stopDefiTimer();
  } else {
    const shuffled = shuffleWithRng(pool, Math.random);
    state.defiQuestions = shuffled.slice(0, 5).map(q => prepareShuffledQuestion(q, Math.random));
    startDefiTimer();
  }
}

function submitDefi() {
  const total = state.defiQuestions.length;
  const answeredCount = Object.keys(state.defiAnswers).length;
  if (answeredCount < total) return;

  stopDefiTimer();
  state.defiFinalSec = state.defiElapsedSec;
  state.defiSubmitted = true;

  recordQuizErrors(state.defiQuestions, state.defiAnswers);
  const score = state.defiQuestions.reduce((acc, q, idx) => acc + (state.defiAnswers[idx] === q.answer ? 1 : 0), 0);

  if (state.defiMode === 'daily') {
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    if (state.lastDailyDate !== today) {
      if (state.lastDailyDate === yesterday) state.dailyStreak += 1;
      else state.dailyStreak = 1;
      state.lastDailyDate = today;
      const pts = score >= 3 ? 20 : 10;
      awardPointsOnce('defi_' + today, pts);
    }
  } else if (state.defiMode === 'bac') {
    const note20 = Math.round((score / total) * 20);
    if (state.bestBacBlanc === null || note20 > state.bestBacBlanc) {
      state.bestBacBlanc = note20;
    }
    if (note20 >= 12) awardPointsOnce('bac_blanc_12', 40);
    if (note20 >= 16) awardPointsOnce('bac_blanc_16', 60);
    if (note20 >= 14) launchConfetti();
  }
  if (state.defiMode !== 'bac' && total > 0 && score >= Math.ceil(total * 0.8)) {
    launchConfetti();
  }
  saveStorage();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderBacBlancBreakdown() {
  const stats = COURS_DATA.themes.map(t => {
    let ok = 0;
    let tot = 0;
    state.defiQuestions.forEach((q, idx) => {
      if (q.themeId === t.id) {
        tot += 1;
        if (state.defiAnswers[idx] === q.answer) ok += 1;
      }
    });
    const pct = tot ? Math.round((ok / tot) * 100) : 0;
    return { theme: t, ok, tot, pct };
  });

  const weakThemes = stats.filter(s => s.pct < 100).sort((a, b) => a.pct - b.pct).slice(0, 2);

  return `
    <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-indigo-200 dark:border-indigo-800/60 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">📊 Bilan détaillé par thème</h3>
        <span class="text-[10px] font-bold text-slate-500">2 questions / thème</span>
      </div>
      <div class="space-y-2">
        ${stats.map(s => {
          const barColor = s.pct === 100 ? 'bg-emerald-500' : (s.pct >= 50 ? 'bg-amber-400' : 'bg-rose-500');
          return `
            <div class="space-y-1">
              <div class="flex items-center justify-between text-[11px]">
                <span class="font-bold text-slate-700 dark:text-slate-200 truncate">${getThemeIcon(s.theme.id)} ${escapeHtml(s.theme.num)} • ${escapeHtml(s.theme.title)}</span>
                <span class="font-extrabold shrink-0 pl-1 ${s.pct === 100 ? 'text-emerald-600 dark:text-emerald-400' : (s.pct >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400')}">${s.ok}/${s.tot}</span>
              </div>
              <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div class="h-1.5 rounded-full ${barColor}" style="width:${s.pct}%"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      ${weakThemes.length > 0 ? `
        <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 space-y-2">
          <div class="text-[11px] font-extrabold text-rose-800 dark:text-rose-300">🎯 À réviser en priorité :</div>
          <div class="flex flex-wrap gap-1.5">
            ${weakThemes.map(w => `
              <button onclick="jumpToTheme('${w.theme.id}')" class="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-rose-300 dark:border-rose-800 text-[11px] font-extrabold text-rose-700 dark:text-rose-300">
                ${escapeHtml(w.theme.num)} (${w.ok}/${w.tot}) →
              </button>
            `).join('')}
          </div>
        </div>
      ` : `<div class="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 text-center">🏆 Sans-faute sur les 10 thèmes !</div>`}
    </div>
  `;
}

function renderDefi() {
  if (state.defiQuestions.length === 0 && state.defiMode !== 'errors') initDailyChallenge('daily');
  const today = getTodayKey();
  const total = state.defiQuestions.length;
  const answeredCount = Object.keys(state.defiAnswers).length;
  const errCount = (state.missedQuestions || []).length;
  const score = state.defiQuestions.reduce((acc, q, idx) => acc + (state.defiAnswers[idx] === q.answer ? 1 : 0), 0);
  const shownTime = state.defiSubmitted ? state.defiFinalSec : state.defiElapsedSec;

  const headerGrad = state.defiMode === 'errors'
    ? 'from-rose-600 to-pink-600'
    : state.defiMode === 'bac'
      ? 'from-indigo-600 to-purple-800'
      : 'from-amber-500 to-orange-600';

  const modeBadge = state.defiMode === 'daily'
    ? `⚡ Défi du jour • ${today}`
    : state.defiMode === 'bac'
      ? '🎓 Bac Blanc • 20 questions'
      : state.defiMode === 'errors'
        ? '🎯 Carnet d’erreurs'
        : '🎲 Entraînement libre';

  const modeTitle = state.defiMode === 'bac'
    ? 'Examen complet noté sur 20 (10 thèmes)'
    : state.defiMode === 'errors'
      ? 'Corrige tes questions ratées'
      : '5 questions chrono multi-thèmes';

  const note20 = total ? Math.round((score / total) * 20) : 0;
  const mention = note20 >= 16 ? 'Mention Très Bien 🏆' : note20 >= 14 ? 'Mention Bien 🌟' : note20 >= 12 ? 'Mention Assez Bien 👍' : note20 >= 10 ? 'Admis — continue !' : 'À consolider 💪';

  return `
    <div class="bg-gradient-to-br ${headerGrad} text-white rounded-2xl p-4 shadow space-y-2.5">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-[11px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">${modeBadge}</span>
        <div class="flex items-center gap-2 text-xs font-extrabold">
          ${total > 0 ? `<span id="defi-timer-display" class="bg-white/20 px-2 py-0.5 rounded-full font-mono">⏱️ ${formatSeconds(shownTime)}</span>` : ''}
          <span>🔥 ${state.dailyStreak} j</span>
        </div>
      </div>
      <h2 class="text-base font-extrabold">${modeTitle}</h2>
      <div class="grid grid-cols-2 gap-1.5 pt-0.5">
        <button onclick="initDailyChallenge('daily'); render();" class="py-2 px-2 rounded-xl text-[11px] font-extrabold transition ${state.defiMode === 'daily' ? 'bg-white text-orange-700 shadow' : 'bg-white/20 text-white'}">
          ⚡ Défi du jour
        </button>
        <button onclick="initDailyChallenge('bac'); render();" class="py-2 px-2 rounded-xl text-[11px] font-extrabold transition ${state.defiMode === 'bac' ? 'bg-white text-indigo-700 shadow' : 'bg-white/20 text-white'}">
          🎓 Bac Blanc (/20)
        </button>
        <button onclick="initDailyChallenge('random'); render();" class="py-2 px-2 rounded-xl text-[11px] font-extrabold transition ${state.defiMode === 'random' ? 'bg-white text-orange-700 shadow' : 'bg-white/20 text-white'}">
          🎲 Défi libre (5)
        </button>
        <button onclick="initDailyChallenge('errors'); render();" class="py-2 px-2 rounded-xl text-[11px] font-extrabold transition ${state.defiMode === 'errors' ? 'bg-white text-rose-700 shadow' : 'bg-white/20 text-white'}">
          🎯 Erreurs (${errCount})
        </button>
      </div>
    </div>

    ${state.defiSubmitted && state.defiMode === 'bac' ? `
      <div class="p-4 rounded-2xl bg-emerald-600 text-white flex items-center justify-between gap-2 shadow">
        <div>
          <div class="text-xs font-bold opacity-90">${mention} • ⏱️ ${formatSeconds(state.defiFinalSec)}</div>
          <div class="text-2xl font-black">${note20} / 20</div>
        </div>
        <button onclick="initDailyChallenge('bac'); render();" class="px-4 py-2 rounded-xl bg-white text-emerald-700 text-xs font-extrabold shrink-0">
          Nouveau Bac Blanc →
        </button>
      </div>
      ${renderBacBlancBreakdown()}
    ` : ''}

    ${total === 0 ? `
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 text-center space-y-3">
        <div class="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">🎉 Aucune erreur en attente !</div>
        <p class="text-xs text-slate-600 dark:text-slate-300">Toutes les questions que tu as ratées ont été corrigées.</p>
        <button onclick="initDailyChallenge('bac'); render();" class="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">
          Tenter un Bac Blanc /20 →
        </button>
      </div>
    ` : `
      <div class="space-y-3">
        ${!state.defiSubmitted ? `
          <div class="v6-card rounded-2xl p-3 space-y-1.5">
            <div class="flex items-center justify-between text-[11px] font-bold">
              <span class="text-slate-600 dark:text-slate-300">Avancement du test</span>
              <span class="text-indigo-600 dark:text-indigo-400">${answeredCount} / ${total} répondues</span>
            </div>
            <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div class="h-2 rounded-full ${state.defiMode === 'bac' ? 'bg-indigo-500' : 'bg-amber-500'} transition-all" style="width:${total ? Math.round((answeredCount / total) * 100) : 0}%"></div>
            </div>
          </div>
        ` : ''}
        ${state.defiQuestions.map((q, qIdx) => {
          const chosen = state.defiAnswers[qIdx];
          return `
            <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-2.5">
              <div class="text-[10px] font-extrabold uppercase text-amber-600 dark:text-amber-400">${escapeHtml(q.themeNum)} • ${escapeHtml(q.chapTitle)}</div>
              <div class="text-xs font-extrabold text-slate-900 dark:text-white">${qIdx + 1}. ${escapeHtml(q.q)}</div>
              <div class="space-y-1.5">
                ${q.options.map((opt, oIdx) => {
                  let style = 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-200';
                  if (state.defiSubmitted) {
                    if (oIdx === q.answer) style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-bold';
                    else if (chosen === oIdx) style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                  } else if (chosen === oIdx) {
                    style = 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 font-semibold';
                  }
                  return `<button onclick="if(!state.defiSubmitted){state.defiAnswers[${qIdx}]=${oIdx}; render();}" class="w-full text-left p-2.5 rounded-xl border text-xs transition ${style}">${escapeHtml(opt)}</button>`;
                }).join('')}
              </div>
              ${state.defiSubmitted ? `<div class="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-[11px] text-slate-600 dark:text-slate-300"><strong>Correction :</strong> ${escapeHtml(q.exp)}</div>` : ''}
            </div>
          `;
        }).join('')}

        ${!state.defiSubmitted ? `
          <button onclick="submitDefi()" ${answeredCount < total ? 'disabled' : ''} class="btn-3d ${state.defiMode === 'bac' ? 'btn-3d-indigo' : 'btn-3d-amber'} w-full py-3.5 rounded-2xl text-xs font-black disabled:opacity-40">
            ${answeredCount < total ? `Réponds aux ${total - answeredCount} question(s) restante(s) (${answeredCount}/${total})` : (state.defiMode === 'bac' ? 'Corriger mon Bac Blanc (/20)' : 'Valider mon défi')}
          </button>
        ` : (state.defiMode !== 'bac' ? `
          <div class="p-4 rounded-2xl bg-emerald-600 text-white flex items-center justify-between gap-2">
            <div>
              <div class="text-xs font-bold opacity-90">Score • ⏱️ ${formatSeconds(state.defiFinalSec)}</div>
              <div class="text-xl font-extrabold">${score} / ${total}</div>
            </div>
            <button onclick="initDailyChallenge('${state.defiMode === 'errors' ? 'errors' : 'random'}'); render();" class="px-4 py-2 rounded-xl bg-white text-emerald-700 text-xs font-extrabold shrink-0">
              ${state.defiMode === 'errors' ? 'Continuer →' : 'Rejouer →'}
            </button>
          </div>
        ` : '')}
      </div>
    `}
  `;
}

/* ============================================================================
   ONGLET ANIMATIONS INTERACTIVES (15 ANIMATIONS • FILTRE PAR THÈME + AUTOPLAY)
   ============================================================================ */
function setAnimThemeFilter(themeNum) {
  stopAnimAutoPlay();
  state.animThemeFilter = themeNum;
  const filtered = COURS_DATA.animations.filter(a => themeNum === 'all' || a.themeNum === themeNum);
  if (filtered.length > 0 && !filtered.some(a => a.id === state.activeAnimId)) {
    state.activeAnimId = filtered[0].id;
    state.animStep = 1;
  }
  render();
}

function renderAnimationsTab() {
  const animThemes = [...new Set(COURS_DATA.animations.map(a => a.themeNum))];
  const filteredAnims = COURS_DATA.animations.filter(a => state.animThemeFilter === 'all' || a.themeNum === state.animThemeFilter);
  const anim = filteredAnims.find(a => a.id === state.activeAnimId) || filteredAnims[0] || COURS_DATA.animations[0];
  state.activeAnimId = anim.id;
  if (state.animStep > anim.steps.length) state.animStep = 1;
  const current = anim.steps.find(s => s.num === state.animStep) || anim.steps[0];
  if (current.num === anim.steps.length) {
    awardPointsOnce('anim_' + anim.id, 10);
  }
  const doneCount = COURS_DATA.animations.filter(a => (state.claimedRewards || []).includes('anim_' + a.id)).length;

  return `
    <div class="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white rounded-2xl p-4 space-y-1">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-200">100 % des 10 thèmes couverts</span>
        <span class="text-xs font-extrabold bg-white/20 px-2.5 py-0.5 rounded-full">${doneCount}/${COURS_DATA.animations.length} explorées</span>
      </div>
      <h2 class="text-base font-extrabold">Animations interactives BAC</h2>
      <p class="text-xs text-indigo-200">Avance pas-à-pas, lance la lecture auto ou agrandis en plein écran.</p>
    </div>

    <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
      <button onclick="setAnimThemeFilter('all')" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.animThemeFilter === 'all' ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
        Tous (${COURS_DATA.animations.length})
      </button>
      ${animThemes.map(th => `
        <button onclick="setAnimThemeFilter('${th}')" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.animThemeFilter === th ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
          ${escapeHtml(th)}
        </button>
      `).join('')}
    </div>

    <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
      ${filteredAnims.map(a => {
        const seen = (state.claimedRewards || []).includes('anim_' + a.id);
        return `
          <button onclick="stopAnimAutoPlay(); state.activeAnimId='${a.id}'; state.animStep=1; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition ${a.id === anim.id ? 'bg-indigo-600 text-white shadow' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'}">
            ${seen ? '✓ ' : ''}${escapeHtml(a.title)}
          </button>
        `;
      }).join('')}
    </div>

    <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <div class="min-w-0">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">${escapeHtml(anim.theme)}</span>
          <h2 class="text-sm font-extrabold truncate">${escapeHtml(anim.title)}</h2>
        </div>
        <span class="text-xs font-extrabold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300 shrink-0">
          Étape ${current.num}/${anim.steps.length}
        </span>
      </div>

      <div class="flex items-center justify-between gap-1 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl">
        ${anim.steps.map(s => `
          <button onclick="selectAnimStep(${s.num})" class="flex-1 py-1.5 rounded-lg text-xs font-extrabold transition ${
            s.num === current.num
              ? 'bg-indigo-600 text-white shadow'
              : s.num < current.num
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
                : 'text-slate-500 hover:bg-white/60 dark:hover:bg-slate-800'
          }">
            ${s.num}
          </button>
        `).join('')}
      </div>

      <div class="flex items-center justify-between gap-2">
        <button onclick="toggleAnimAutoPlay()" class="flex-1 py-2 px-3 rounded-xl text-xs font-extrabold transition ${
          state.animAutoPlay
            ? 'bg-amber-500 text-white shadow'
            : 'bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
        }">
          ${state.animAutoPlay ? '⏸ Pause lecture auto' : '▶ Lecture automatique'}
        </button>
        <button onclick="openSvgZoom()" class="py-2 px-3 rounded-xl text-xs font-extrabold bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shrink-0">
          🔍 Agrandir
        </button>
      </div>

      ${renderAnimationSvg(anim.id, current.num)}

      <div class="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 space-y-1">
        <div class="text-sm font-extrabold text-indigo-900 dark:text-indigo-200">${escapeHtml(current.title)}</div>
        <p class="text-xs leading-relaxed text-slate-700 dark:text-slate-300">${escapeHtml(current.desc)}</p>
      </div>

      <div class="flex items-center justify-between gap-2">
        <button onclick="selectAnimStep(Math.max(1, state.animStep - 1))" ${current.num === 1 ? 'disabled' : ''} class="flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold border border-slate-300 dark:border-slate-700 disabled:opacity-40">
          ← Précédente
        </button>
        <button onclick="selectAnimStep(Math.min(${anim.steps.length}, state.animStep + 1))" ${current.num === anim.steps.length ? 'disabled' : ''} class="flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 transition">
          Suivante →
        </button>
      </div>
    </div>
  `;
}

/* ============================================================================
   ONGLET LISTE ECE (18 PROTOCOLES + FAVORIS VEILLE DE DS)
   ============================================================================ */
function toggleEceDone(eceId) {
  const idx = state.eceDone.indexOf(eceId);
  if (idx === -1) {
    state.eceDone.push(eceId);
    awardPointsOnce('ece_' + eceId, 15);
  } else {
    state.eceDone.splice(idx, 1);
  }
  saveStorage();
  render();
}

function renderEceTab() {
  const themesInEce = [...new Set(COURS_DATA.eceList.map(e => e.theme))];
  const favCount = (state.favoriteEce || []).length;
  const filtered = COURS_DATA.eceList.filter(e => {
    if (state.eceThemeFilter === 'favs') return (state.favoriteEce || []).includes(e.id);
    return state.eceThemeFilter === 'all' || e.theme === state.eceThemeFilter;
  });

  return `
    <div class="bg-gradient-to-br from-teal-700 to-emerald-800 text-white rounded-2xl p-4 space-y-1">
      <div class="flex items-center justify-between">
        <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-200">Préparation Épreuve Pratique</span>
        <span class="text-xs font-extrabold bg-white/20 px-2.5 py-0.5 rounded-full">${state.eceDone.length}/${COURS_DATA.eceList.length} maîtrisées</span>
      </div>
      <h2 class="text-base font-extrabold">Liste des ECE & TP clés</h2>
      <p class="text-xs text-emerald-100">Matériel, protocole, attendus scientifiques et favoris ★ veille d'épreuve.</p>
    </div>

    <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
      <button onclick="state.eceThemeFilter='all'; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.eceThemeFilter === 'all' ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
        Toutes (${COURS_DATA.eceList.length})
      </button>
      <button onclick="state.eceThemeFilter='favs'; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.eceThemeFilter === 'favs' ? 'bg-amber-500 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
        ★ Favoris (${favCount})
      </button>
      ${themesInEce.map(th => `
        <button onclick="state.eceThemeFilter='${th}'; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.eceThemeFilter === th ? 'bg-teal-600 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
          ${escapeHtml(th)}
        </button>
      `).join('')}
    </div>

    ${filtered.length === 0 ? `
      <div class="text-center py-8 text-xs text-slate-500">Aucune ECE dans tes favoris pour le moment. Touche ☆ sur une fiche pour l’épingler.</div>
    ` : `
      <div class="space-y-3">
        ${filtered.map(ece => {
          const done = state.eceDone.includes(ece.id);
          const isFav = (state.favoriteEce || []).includes(ece.id);
          return `
            <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border ${done ? 'border-emerald-400 dark:border-emerald-600' : 'border-slate-200 dark:border-slate-700'} space-y-2">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300">${escapeHtml(ece.theme)}</span>
                  <h3 class="text-xs font-extrabold mt-1">${escapeHtml(ece.title)}</h3>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button onclick="toggleFavoriteEce('${ece.id}')" aria-label="Favori" title="Épingler en favori" class="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-sm leading-none ${isFav ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' : 'text-slate-400'}">
                    ${isFav ? '★' : '☆'}
                  </button>
                  <button onclick="toggleEceDone('${ece.id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${done ? 'bg-emerald-600 text-white border-emerald-600' : 'border-slate-300 dark:border-slate-600 text-slate-500'}">
                    ${done ? '✓ Maîtrisé' : 'À revoir'}
                  </button>
                </div>
              </div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400"><strong>Matériel / Outil :</strong> ${escapeHtml(ece.outil)}</div>
              <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <strong>Protocole :</strong> ${escapeHtml(ece.protocole)}
              </div>
              <div class="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 text-xs leading-relaxed text-emerald-900 dark:text-emerald-200">
                <strong>Attendu ECE :</strong> ${escapeHtml(ece.attendu)}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

/* ============================================================================
   TEST DE MOTS-CLÉS — SUJETS TYPES BAC (EXERCICE 1 TRANSVERSAL)
   ============================================================================ */
function normalizeSvtText(str) {
  return String(str == null ? '' : str)
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/δ/g, 'd')
    .replace(/[₀⁰]/g, '0').replace(/[₁¹]/g, '1').replace(/[₂²]/g, '2').replace(/[₃³]/g, '3')
    .replace(/[₄⁴]/g, '4').replace(/[₅⁵]/g, '5').replace(/[₆⁶]/g, '6').replace(/[₇⁷]/g, '7')
    .replace(/[₈⁸]/g, '8').replace(/[₉⁹]/g, '9')
    .replace(/⁺/g, '+').replace(/⁻/g, '-')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’\-/.,;:()?!]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripPluralWords(normStr) {
  return normStr.split(' ').map(w => (w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w)).join(' ');
}

function doesStudentKeywordMatch(userRaw, expectedMatches) {
  const uNorm = normalizeSvtText(userRaw);
  if (!uNorm) return false;
  const uSing = stripPluralWords(uNorm);

  return expectedMatches.some(variant => {
    const mNorm = normalizeSvtText(variant);
    if (!mNorm) return false;
    const mSing = stripPluralWords(mNorm);
    if (uNorm === mNorm || uSing === mSing) return true;
    if (mNorm.length >= 3 && (uNorm.includes(mNorm) || uSing.includes(mSing))) return true;
    if (uNorm.length >= 4 && (mNorm.includes(uNorm) || mSing.includes(uSing))) return true;
    return false;
  });
}

function openBacSubject(subjectId) {
  state.activeBacSubjectId = subjectId;
  state.bacUserKeywords = [];
  state.bacSubmitted = false;
  state.bacEvalResult = null;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function addBacKeywords(event) {
  if (event) event.preventDefault();
  if (state.bacSubmitted) return;
  const input = document.getElementById('bac-kw-input');
  const raw = (input ? input.value : '').trim();
  if (!raw) return;

  const pieces = raw.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
  const existingNorms = new Set(state.bacUserKeywords.map(k => normalizeSvtText(k)));

  pieces.forEach(p => {
    const norm = normalizeSvtText(p);
    if (norm && !existingNorms.has(norm)) {
      existingNorms.add(norm);
      state.bacUserKeywords.push(p.slice(0, 60));
    }
  });

  render();
  const nextInput = document.getElementById('bac-kw-input');
  if (nextInput) nextInput.focus();
}

function removeBacKeyword(idx) {
  if (state.bacSubmitted) return;
  state.bacUserKeywords.splice(idx, 1);
  render();
}

function submitBacSubjectTest() {
  const subject = (COURS_DATA.bacSubjects || []).find(s => s.id === state.activeBacSubjectId);
  if (!subject) return;

  // Ajoute aussi ce qui reste éventuellement tapé dans le champ avant validation
  const input = document.getElementById('bac-kw-input');
  if (input && input.value.trim()) {
    const pieces = input.value.trim().split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
    const existingNorms = new Set(state.bacUserKeywords.map(k => normalizeSvtText(k)));
    pieces.forEach(p => {
      const norm = normalizeSvtText(p);
      if (norm && !existingNorms.has(norm)) {
        existingNorms.add(norm);
        state.bacUserKeywords.push(p.slice(0, 60));
      }
    });
  }

  const usedStudentIndices = new Set();
  const found = [];
  const missed = [];

  subject.keywords.forEach(kw => {
    let matchedWord = null;
    for (let i = 0; i < state.bacUserKeywords.length; i++) {
      if (doesStudentKeywordMatch(state.bacUserKeywords[i], kw.matches)) {
        matchedWord = state.bacUserKeywords[i];
        usedStudentIndices.add(i);
        break;
      }
    }
    if (matchedWord !== null) {
      found.push({ label: kw.label, by: matchedWord });
    } else {
      missed.push({ label: kw.label });
    }
  });

  const unmatched = state.bacUserKeywords.filter((_, idx) => !usedStudentIndices.has(idx));
  const score = found.length;
  const total = subject.keywords.length;
  const pct = total ? Math.round((score / total) * 100) : 0;

  state.bacSubmitted = true;
  state.bacEvalResult = { found, missed, unmatched, score, total, pct };

  if (!state.bacSubjectScores || typeof state.bacSubjectScores !== 'object') state.bacSubjectScores = {};
  if (state.bacSubjectScores[subject.id] === undefined || score > state.bacSubjectScores[subject.id]) {
    state.bacSubjectScores[subject.id] = score;
  }
  if (pct >= 50) {
    awardPointsOnce('bacsubj_' + subject.id, 25);
  }
  if (pct >= 60) {
    launchConfetti();
  }
  saveStorage();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function giveBacHint() {
  const subject = (COURS_DATA.bacSubjects || []).find(s => s.id === state.activeBacSubjectId);
  if (!subject || state.bacSubmitted) return;
  const unfound = subject.keywords.find(kw =>
    !state.bacUserKeywords.some(u => doesStudentKeywordMatch(u, kw.matches))
  );
  if (!unfound) {
    showToast('🎉 Tu as déjà tous les mots-clés !');
    return;
  }
  const cleanLabel = unfound.label.split('(')[0].trim();
  const hint = cleanLabel.slice(0, Math.min(4, cleanLabel.length)) + '…';
  showToast(`💡 Indice : commence par « ${hint} »`);
}

function renderBacSubjectsSection() {
  const subjects = COURS_DATA.bacSubjects || [];
  if (state.activeBacSubjectId) {
    const subj = subjects.find(s => s.id === state.activeBacSubjectId);
    if (!subj) {
      state.activeBacSubjectId = null;
      return renderBacSubjectsSection();
    }
    const subjIdx = subjects.findIndex(s => s.id === subj.id);
    const nextSubj = subjects[(subjIdx + 1) % subjects.length];
    const res = state.bacEvalResult;

    return `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <button onclick="state.activeBacSubjectId=null; render();" class="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold">
            ← Tous les sujets (${subjects.length})
          </button>
          <span class="text-[11px] font-extrabold text-indigo-600 dark:text-indigo-400">
            ${subj.keywords.length} mots-clés attendus
          </span>
        </div>

        <!-- Énoncé du sujet BAC -->
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-indigo-200 dark:border-indigo-800/60 space-y-2.5 shadow-xs">
          <div class="flex flex-wrap gap-1.5">
            ${subj.themes.map(th => `<span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">${escapeHtml(th)}</span>`).join('')}
          </div>
          <h3 class="text-sm font-extrabold leading-snug text-slate-900 dark:text-white">${escapeHtml(subj.question)}</h3>
          <p class="text-[11px] text-slate-500 dark:text-slate-400">
            Propose tous les mots-clés, notions ou exemples précis que tu mobiliserais dans ta copie (un par un ou séparés par des virgules), puis valide pour te tester.
          </p>
        </div>

        ${!state.bacSubmitted ? `
          <!-- Formulaire de saisie des mots-clés -->
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-3">
            <form onsubmit="addBacKeywords(event)" class="flex gap-2">
              <input id="bac-kw-input" type="text" autocomplete="off" placeholder="Ex : méiose, crossing-over, endosymbiose..." class="flex-1 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"/>
              <button type="submit" class="px-3.5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold shrink-0">
                + Ajouter
              </button>
            </form>

            ${state.bacUserKeywords.length > 0 ? `
              <div class="space-y-1.5">
                <div class="text-[11px] font-bold text-slate-500">Tes mots-clés saisis (${state.bacUserKeywords.length}) :</div>
                <div class="flex flex-wrap gap-1.5">
                  ${state.bacUserKeywords.map((kw, i) => `
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-800 dark:text-indigo-200 text-xs font-bold">
                      <span>${escapeHtml(kw)}</span>
                      <button type="button" onclick="removeBacKeyword(${i})" aria-label="Supprimer" class="text-indigo-400 hover:text-rose-600 font-black">×</button>
                    </span>
                  `).join('')}
                </div>
              </div>
            ` : `<div class="text-[11px] text-slate-400 text-center py-2">Aucun mot-clé ajouté pour l’instant.</div>`}

            <div class="flex gap-2">
              <button type="button" onclick="giveBacHint()" class="px-3 py-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-extrabold shrink-0">
                💡 Indice
              </button>
              <button onclick="submitBacSubjectTest()" class="btn-3d btn-3d-brand flex-1 py-3 rounded-2xl text-xs font-black">
                Valider mes mots-clés (${state.bacUserKeywords.length}) →
              </button>
            </div>
          </div>
        ` : `
          <!-- Résultat de la validation avec anneau circulaire -->
          <div class="p-4 rounded-3xl ${res.pct >= 70 ? 'bg-emerald-600' : (res.pct >= 40 ? 'bg-amber-500' : 'bg-rose-600')} text-white shadow-lg space-y-2">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                ${renderProgressRing(res.pct, 58)}
                <div>
                  <div class="text-[10px] font-bold uppercase opacity-90">Mots-clés validés</div>
                  <div class="text-xl font-black">${res.score} / ${res.total}</div>
                </div>
              </div>
              <button onclick="openBacSubject('${subj.id}')" class="px-3.5 py-2 rounded-xl bg-white text-slate-900 text-xs font-extrabold shrink-0">
                Réessayer
              </button>
            </div>
            <div class="text-xs opacity-90">
              ${res.pct >= 80 ? '🏆 Excellente mobilisation des connaissances !' : res.pct >= 50 ? '👍 Bonne base (+25 pts) ! Regarde les notions oubliées ci-dessous.' : '💪 Bon début ! Retiens les mots-clés manqués puis réessaie.'}
            </div>
          </div>

          <!-- Mots-clés trouvés -->
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-emerald-200 dark:border-emerald-800/60 space-y-2">
            <div class="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">✓ Mots-clés validés (${res.found.length})</div>
            ${res.found.length > 0 ? `
              <div class="flex flex-wrap gap-1.5">
                ${res.found.map(f => `
                  <span class="px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-[11px] font-bold">
                    ✓ ${escapeHtml(f.label)} <span class="opacity-70 font-medium">(${escapeHtml(f.by)})</span>
                  </span>
                `).join('')}
              </div>
            ` : `<p class="text-xs text-slate-500">Aucun mot-clé attendu n’a été trouvé sur cet essai.</p>`}
          </div>

          <!-- Mots-clés attendus manqués -->
          ${res.missed.length > 0 ? `
            <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-rose-200 dark:border-rose-800/60 space-y-2">
              <div class="text-xs font-extrabold text-rose-700 dark:text-rose-300">✗ Mots-clés attendus à ne pas oublier (${res.missed.length})</div>
              <div class="flex flex-wrap gap-1.5">
                ${res.missed.map(m => `
                  <span class="px-2.5 py-1 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-[11px] font-bold">
                    ${escapeHtml(m.label)}
                  </span>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Autres mots saisis hors grille -->
          ${res.unmatched.length > 0 ? `
            <div class="bg-slate-50 dark:bg-slate-900/70 rounded-2xl p-3 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <div class="text-[11px] font-bold text-slate-500">Autres mots saisis (hors grille attendue) :</div>
              <div class="flex flex-wrap gap-1">
                ${res.unmatched.map(u => `<span class="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px]">${escapeHtml(u)}</span>`).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Piste de problématique et plan -->
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-2.5">
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Proposition de problématique & plan</div>
            <p class="text-xs italic text-slate-700 dark:text-slate-200"><strong>Problématique :</strong> ${escapeHtml(subj.problematique)}</p>
            <ul class="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              ${subj.plan.map(p => `<li class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70">${escapeHtml(p)}</li>`).join('')}
            </ul>
          </div>

          <button onclick="openBacSubject('${nextSubj.id}')" class="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow transition">
            Passer au sujet suivant →
          </button>
        `}
      </div>
    `;
  }

  // Vue liste des 12 sujets BAC
  const allThemes = COURS_DATA.themes.map(t => t.num);
  const filtered = subjects.filter(s => state.bacSubjectFilter === 'all' || s.themes.includes(state.bacSubjectFilter));
  const triedCount = subjects.filter(s => state.bacSubjectScores && state.bacSubjectScores[s.id] !== undefined).length;

  return `
    <div class="space-y-3">
      <div class="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-2xl p-4 space-y-1">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-200">Entraînement Exercice 1</span>
          <span class="text-xs font-extrabold bg-white/20 px-2.5 py-0.5 rounded-full">${triedCount}/${subjects.length} testés</span>
        </div>
        <h2 class="text-base font-extrabold">📝 Sujets types BAC (Mots-clés)</h2>
        <p class="text-xs text-emerald-100">Questions croisant plusieurs thèmes : propose tes mots-clés et vérifie ton score.</p>
      </div>

      <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button onclick="state.bacSubjectFilter='all'; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.bacSubjectFilter === 'all' ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
          Tous (${subjects.length})
        </button>
        ${allThemes.map(th => `
          <button onclick="state.bacSubjectFilter='${th}'; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.bacSubjectFilter === th ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
            ${escapeHtml(th)}
          </button>
        `).join('')}
      </div>

      <div class="space-y-2.5">
        ${filtered.map(s => {
          const best = state.bacSubjectScores ? state.bacSubjectScores[s.id] : undefined;
          const totalKw = s.keywords.length;
          return `
            <button onclick="openBacSubject('${s.id}')" class="w-full text-left bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 shadow-xs space-y-2 transition">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex flex-wrap gap-1">
                  ${s.themes.map(th => `<span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">${escapeHtml(th)}</span>`).join('')}
                </div>
                ${best !== undefined
                  ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">✓ Record ${best}/${totalKw}</span>`
                  : `<span class="text-[10px] font-bold text-slate-400">${totalKw} mots-clés →</span>`}
              </div>
              <div class="text-xs font-extrabold leading-snug text-slate-900 dark:text-white">${escapeHtml(s.question)}</div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function toggleFlashcard3D() {
  state.flashcardFlipped = !state.flashcardFlipped;
  const cardEl = document.getElementById('active-fc-card');
  const actionsEl = document.getElementById('fc-leitner-actions');
  const navEl = document.getElementById('fc-nav-actions');
  if (cardEl) {
    cardEl.classList.toggle('fc-flipped', state.flashcardFlipped);
    if (actionsEl) actionsEl.classList.toggle('hidden', !state.flashcardFlipped);
    if (navEl) navEl.classList.toggle('hidden', state.flashcardFlipped);
  } else {
    render();
  }
}

/* ============================================================================
   ONGLET IDÉES CLÉS (PLAN BAC + SUJETS BAC + FLASHCARDS 3D + MÉTHODE)
   ============================================================================ */
function renderIdeesClesTab() {
  const totalDefs = Object.keys(COURS_DATA.definitions).length;
  const totalSubj = (COURS_DATA.bacSubjects || []).length;
  let content = '';

  if (state.ideesSubTab === 'plan') {
    content = `
      <div class="space-y-3">
        ${COURS_DATA.themes.map(t => {
          const colors = COLOR_MAP[t.color] || COLOR_MAP.emerald;
          return `
            <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border ${colors.border} space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-extrabold uppercase px-2 py-0.5 rounded shrink-0 ${colors.badge}">${getThemeIcon(t.id)} ${escapeHtml(t.num)}</span>
                <span class="text-xs font-extrabold text-right">${escapeHtml(t.title)}</span>
              </div>
              <p class="text-xs italic text-slate-600 dark:text-slate-300">« ${escapeHtml(t.ideeGenerale)} »</p>
              <div class="space-y-2 text-xs leading-relaxed">
                <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70">
                  <span class="font-extrabold">Notions clés : </span>
                  <span class="text-slate-600 dark:text-slate-300">${escapeHtml(t.planBac.notions)}</span>
                </div>
                <div class="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30">
                  <span class="font-extrabold text-emerald-900 dark:text-emerald-300">Schémas & Savoir-faire : </span>
                  <span class="text-slate-700 dark:text-slate-300">${escapeHtml(t.planBac.schemas)}</span>
                </div>
                <div class="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30">
                  <span class="font-extrabold text-amber-900 dark:text-amber-300">Exemples concrets : </span>
                  <span class="text-slate-700 dark:text-slate-300">${escapeHtml(t.planBac.exemples)}</span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (state.ideesSubTab === 'sujets') {
    content = renderBacSubjectsSection();
  } else if (state.ideesSubTab === 'flashcards') {
    const masteredCount = (state.flashMastered || []).length;
    const reviewCount = (state.flashReview || []).length;
    const pctMastered = totalDefs ? Math.round((masteredCount / totalDefs) * 100) : 0;
    const allThemes = COURS_DATA.themes.map(t => t.num);

    if (!state.flashcardOrder) buildFlashcardDeck();
    const totalInDeck = state.flashcardOrder.length;
    if (state.flashcardIndex >= totalInDeck) state.flashcardIndex = 0;

    const cardKey = totalInDeck > 0 ? state.flashcardOrder[state.flashcardIndex] : null;
    const card = cardKey ? COURS_DATA.definitions[cardKey] : null;
    const isMastered = cardKey && (state.flashMastered || []).includes(cardKey);
    const isToReview = cardKey && (state.flashReview || []).includes(cardKey);

    content = `
      <div class="space-y-3">
        <!-- Barre de maîtrise Leitner -->
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-3.5 border border-slate-200 dark:border-slate-700 space-y-2">
          <div class="flex items-center justify-between text-[11px] font-bold">
            <span class="text-slate-600 dark:text-slate-300">🧠 Maîtrise flashcards : ${masteredCount}/${totalDefs} (${pctMastered} %)</span>
            <span class="text-amber-600 dark:text-amber-400">🔁 ${reviewCount} à revoir</span>
          </div>
          <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <div class="h-2 rounded-full bg-emerald-500 transition-all" style="width:${pctMastered}%"></div>
          </div>
        </div>

        <!-- Filtre par thème + À revoir -->
        <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button onclick="setFlashThemeFilter('all')" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.flashThemeFilter === 'all' ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
            Toutes (${totalDefs})
          </button>
          <button onclick="setFlashThemeFilter('review')" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.flashThemeFilter === 'review' ? 'bg-amber-500 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
            🔁 À revoir (${reviewCount})
          </button>
          ${allThemes.map(th => `
            <button onclick="setFlashThemeFilter('${th}')" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.flashThemeFilter === th ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
              ${escapeHtml(th)}
            </button>
          `).join('')}
        </div>

        ${!card ? `
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 text-center space-y-2.5">
            <div class="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">✓ Aucune carte dans cette pile !</div>
            <button onclick="setFlashThemeFilter('all')" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">Voir toutes les flashcards</button>
          </div>
        ` : `
          <div class="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
            <span>Carte ${state.flashcardIndex + 1}/${totalInDeck} • ${escapeHtml(card.theme || '')}</span>
            <button onclick="buildFlashcardDeck(); render();" class="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-extrabold">
              🔀 Mélanger
            </button>
          </div>

          <!-- Flashcard véritable rotation 3D -->
          <div class="fc-scene">
            <div id="active-fc-card" onclick="toggleFlashcard3D()" class="fc-card ${state.flashcardFlipped ? 'fc-flipped' : ''}">
              <div class="fc-face fc-front text-slate-900 dark:text-white">
                <div class="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <span>${getThemeIcon(card.theme)} ${escapeHtml(card.theme || 'Notion clé')}</span>
                  <span>${isMastered ? '✓ Maîtrisée' : (isToReview ? '🔁 Prioritaire' : 'Nouvelle')}</span>
                </div>
                <div class="my-auto py-4 text-center">
                  <p class="text-lg font-black leading-snug">${escapeHtml(card.title)}</p>
                </div>
                <div class="text-[11px] text-center text-slate-400 font-semibold">✨ Touche la carte pour la retourner</div>
              </div>
              <div class="fc-face fc-back">
                <div class="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider opacity-85">
                  <span>Définition BAC</span>
                  <span>${getThemeIcon(card.theme)} ${escapeHtml(card.theme || '')}</span>
                </div>
                <div class="my-auto py-3 text-center">
                  <p class="text-sm leading-relaxed font-semibold">${escapeHtml(card.text)}</p>
                </div>
                <div class="text-[11px] text-center opacity-80">Évalue ta maîtrise ci-dessous ↓</div>
              </div>
            </div>
          </div>

          <div id="fc-leitner-actions" class="${state.flashcardFlipped ? '' : 'hidden'} grid grid-cols-2 gap-2.5">
            <button onclick="markFlashcard('${cardKey}', false)" class="btn-3d btn-3d-amber py-3 rounded-2xl text-xs font-black">
              🔁 À revoir bientôt
            </button>
            <button onclick="markFlashcard('${cardKey}', true)" class="btn-3d btn-3d-brand py-3 rounded-2xl text-xs font-black">
              ✓ Je maîtrise (+5 pts)
            </button>
          </div>
          <div id="fc-nav-actions" class="${state.flashcardFlipped ? 'hidden' : ''} grid grid-cols-2 gap-2.5">
            <button onclick="state.flashcardIndex=(state.flashcardIndex-1+${totalInDeck})%${totalInDeck}; state.flashcardFlipped=false; render();" class="py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-extrabold">
              ← Précédente
            </button>
            <button onclick="state.flashcardIndex=(state.flashcardIndex+1)%${totalInDeck}; state.flashcardFlipped=false; render();" class="py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold">
              Suivante →
            </button>
          </div>
        `}
      </div>
    `;
  } else {
    // Sous-onglet Méthodologie BAC, ECE & 20 sujets Grand Oral
    const methods = COURS_DATA.methodology || [];
    const goList = COURS_DATA.grandOral || [];
    const goThemes = [...new Set(goList.map(g => g.theme))];
    const filteredGo = goList.filter(g => state.grandOralFilter === 'all' || g.theme === state.grandOralFilter);

    content = `
      <div class="space-y-4">
        <div class="space-y-3">
          ${methods.map(m => {
            const colors = COLOR_MAP[m.color] || COLOR_MAP.emerald;
            const pitfallsList = Array.isArray(m.pitfalls) ? m.pitfalls : (m.pitfalls ? [m.pitfalls] : []);
            return `
              <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border ${colors.border} space-y-2.5">
                <span class="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${colors.badge}">${escapeHtml(m.badge)}</span>
                <h3 class="text-sm font-extrabold">${escapeHtml(m.title)}</h3>
                ${m.note ? `
                  <div class="p-2.5 rounded-xl bg-sky-100 dark:bg-sky-900/50 border border-sky-200 dark:border-sky-800/60 text-[11px] leading-relaxed text-sky-800 dark:text-sky-300">
                    <strong>ℹ️ À noter :</strong> ${escapeHtml(m.note)}
                  </div>
                ` : ''}
                <ul class="space-y-2">
                  ${m.steps.map((st, idx) => {
                    const parts = st.split(' — ');
                    const htmlStep = parts.length > 1
                      ? `<strong>${escapeHtml(parts[0])}</strong> — ${escapeHtml(parts.slice(1).join(' — '))}`
                      : escapeHtml(st);
                    return `
                      <li class="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                        <span class="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 flex items-center justify-center text-[10px] font-extrabold shrink-0 mt-0.5">${idx + 1}</span>
                        <span>${htmlStep}</span>
                      </li>
                    `;
                  }).join('')}
                </ul>
                ${pitfallsList.length > 0 ? `
                  <div class="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-[11px] leading-relaxed text-rose-800 dark:text-rose-200 space-y-1">
                    <div class="font-extrabold">⚠️ Pièges à éviter :</div>
                    ${pitfallsList.map(p => {
                      const pParts = p.split(' : ');
                      const pHtml = pParts.length > 1
                        ? `<strong>${escapeHtml(pParts[0])}</strong> : ${escapeHtml(pParts.slice(1).join(' : '))}`
                        : escapeHtml(p);
                      return `<div>• ${pHtml}</div>`;
                    }).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="space-y-2.5">
          <div class="bg-gradient-to-br from-purple-600 to-indigo-800 text-white rounded-2xl p-4 space-y-1">
            <span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-200">Préparation Oral • 20 sujets</span>
            <h3 class="text-base font-extrabold">🎤 Idées de sujets Grand Oral SVT</h3>
            <p class="text-xs text-indigo-200">2 questions problématisées par thème, directement reliées aux notions du programme.</p>
          </div>

          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <button onclick="state.grandOralFilter='all'; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.grandOralFilter === 'all' ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
              Tous (${goList.length})
            </button>
            ${goThemes.map(th => `
              <button onclick="state.grandOralFilter='${th}'; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.grandOralFilter === th ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">
                ${escapeHtml(th)}
              </button>
            `).join('')}
          </div>

          <div class="space-y-2.5">
            ${filteredGo.map(g => `
              <div class="bg-white dark:bg-slate-800 rounded-2xl p-3.5 border border-slate-200 dark:border-slate-700 space-y-1.5">
                <span class="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300">${escapeHtml(g.theme)}</span>
                <div class="text-xs font-extrabold leading-snug text-slate-900 dark:text-white">${escapeHtml(g.question)}</div>
                <div class="text-[11px] text-slate-500 dark:text-slate-400"><strong>Notions à mobiliser :</strong> ${escapeHtml(g.notions)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="grid grid-cols-4 gap-1 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-xl">
      <button onclick="state.ideesSubTab='plan'; render();" class="py-2 px-1 rounded-lg text-[10px] font-extrabold transition ${state.ideesSubTab === 'plan' ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'}">
        Plan BAC
      </button>
      <button onclick="state.ideesSubTab='sujets'; render();" class="py-2 px-1 rounded-lg text-[10px] font-extrabold transition ${state.ideesSubTab === 'sujets' ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'}">
        Sujets (${totalSubj})
      </button>
      <button onclick="state.ideesSubTab='flashcards'; render();" class="py-2 px-1 rounded-lg text-[10px] font-extrabold transition ${state.ideesSubTab === 'flashcards' ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'}">
        Flash (${totalDefs})
      </button>
      <button onclick="state.ideesSubTab='methode'; render();" class="py-2 px-1 rounded-lg text-[10px] font-extrabold transition ${state.ideesSubTab === 'methode' ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'}">
        Méthode
      </button>
    </div>
    ${content}
  `;
}

/* ============================================================================
   ONGLET COURS (10 THÈMES, 20 CHAPITRES + FAVORIS VEILLE DE DS)
   ============================================================================ */
function renderThemesCardsHtml() {
  const query = state.searchQuery.trim().toLowerCase();
  const favSet = new Set(state.favoriteChapters || []);

  const filteredThemes = COURS_DATA.themes.map(t => {
    if (state.selectedThemeFilter !== 'all' && state.selectedThemeFilter !== 'favs' && t.id !== state.selectedThemeFilter) {
      return null;
    }
    const chapters = t.chapters.filter(c => {
      if (state.selectedThemeFilter === 'favs' && !favSet.has(c.id)) return false;
      if (!query) return true;
      return t.title.toLowerCase().includes(query) || t.num.toLowerCase().includes(query) ||
        c.title.toLowerCase().includes(query) || c.summary.join(' ').toLowerCase().includes(query) || c.arguments.join(' ').toLowerCase().includes(query);
    });
    if (chapters.length === 0) return null;
    return { ...t, chapters };
  }).filter(Boolean);

  if (filteredThemes.length === 0) {
    if (state.selectedThemeFilter === 'favs') {
      return `<div class="text-center py-8 text-xs text-slate-500">Aucun chapitre en favori. Touche ☆ sur un chapitre pour préparer ta « Veille de DS ».</div>`;
    }
    return `<div class="text-center py-8 text-xs text-slate-500">Aucun chapitre ne correspond à « ${escapeHtml(state.searchQuery)} ».</div>`;
  }

  return filteredThemes.map(theme => {
    const colors = COLOR_MAP[theme.color] || COLOR_MAP.emerald;
    const origTheme = COURS_DATA.themes.find(t => t.id === theme.id) || theme;
    const doneInTheme = origTheme.chapters.filter(c => state.completedChapters.includes(c.id)).length;
    return `
      <section class="v6-card rounded-3xl p-4 border ${colors.border} space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${colors.badge} mb-1">${getThemeIcon(theme.id)} ${escapeHtml(theme.num)}</span>
            <h2 class="text-sm font-extrabold leading-snug">${escapeHtml(theme.title)}</h2>
          </div>
          <span class="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 shrink-0">${doneInTheme}/${origTheme.chapters.length}</span>
        </div>
        <div class="space-y-2">
          ${theme.chapters.map(chap => {
            const isDone = state.completedChapters.includes(chap.id);
            const isFav = favSet.has(chap.id);
            const best = state.bestScores[chap.id];
            return `
              <div onclick="openChapter('${chap.id}')" class="cursor-pointer w-full text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between gap-2 transition">
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400">${escapeHtml(chap.num)}</span>
                    ${chap.animId ? `<span class="text-[10px] font-bold px-1.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">▶ Anim</span>` : ''}
                    ${best !== undefined ? `<span class="text-[10px] font-bold px-1.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">Quiz ${best}/${chap.quiz.length}</span>` : ''}
                  </div>
                  <div class="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug mt-0.5">${escapeHtml(chap.title)}</div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button onclick="toggleFavoriteChapter('${chap.id}', event)" aria-label="Favori" title="Épingler veille de DS" class="p-1.5 rounded-lg text-sm leading-none ${isFav ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'}">
                    ${isFav ? '★' : '☆'}
                  </button>
                  ${isDone ? `<span class="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[11px] font-bold">✓</span>` : `<span class="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600"></span>`}
                  <span class="text-slate-400 text-sm">›</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }).join('');
}

function renderCoursesHome() {
  const errCount = (state.missedQuestions || []).length;
  const favCount = (state.favoriteChapters || []).length;
  return `
    <div class="grid grid-cols-2 gap-2">
      <button onclick="switchTab('defi')" class="text-left p-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow space-y-0.5">
        <div class="text-[10px] font-extrabold uppercase tracking-wider opacity-90">⚡ Défi du jour</div>
        <div class="text-xs font-extrabold">5 QCM • 🔥 ${state.dailyStreak} j</div>
      </button>
      <button onclick="openBacBlancDirect()" class="text-left p-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-800 text-white shadow space-y-0.5">
        <div class="text-[10px] font-extrabold uppercase tracking-wider opacity-90">🎓 Bac Blanc</div>
        <div class="text-xs font-extrabold">${state.bestBacBlanc !== null ? `Record : ${state.bestBacBlanc}/20` : '20 QCM notés /20'}</div>
      </button>
    </div>

    ${errCount > 0 ? `
      <button onclick="openErrorsReview()" class="w-full text-left px-3.5 py-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 flex items-center justify-between gap-2 text-xs font-extrabold">
        <span>🎯 ${errCount} question(s) à revoir dans ton carnet d'erreurs</span>
        <span class="underline shrink-0">Réviser →</span>
      </button>
    ` : ''}

    <div class="space-y-2.5">
      <div class="relative">
        <input type="text" value="${escapeHtml(state.searchQuery)}" oninput="handleSearchInput(this.value)" placeholder="Rechercher une notion (ex. RubisCO, ophiolite, δ18O, Calvin...)" class="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"/>
        <svg class="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
      </div>

      <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button onclick="state.selectedThemeFilter='all'; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.selectedThemeFilter === 'all' ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">Tous (${COURS_DATA.themes.length})</button>
        <button onclick="state.selectedThemeFilter='favs'; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.selectedThemeFilter === 'favs' ? 'bg-amber-500 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">★ Favoris (${favCount})</button>
        ${COURS_DATA.themes.map(t => `<button onclick="state.selectedThemeFilter='${t.id}'; render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold ${state.selectedThemeFilter === t.id ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}">${escapeHtml(t.num)}</button>`).join('')}
      </div>
    </div>

    <div id="themes-list-container" class="space-y-4">
      ${renderThemesCardsHtml()}
    </div>
  `;
}

function toggleChapterCompleted(chapterId) {
  const idx = state.completedChapters.indexOf(chapterId);
  if (idx === -1) {
    state.completedChapters.push(chapterId);
    awardPointsOnce('chap_' + chapterId, 15);
  } else {
    state.completedChapters.splice(idx, 1);
  }
  saveStorage();
  render();
}

function submitChapterQuiz(chapId) {
  const quiz = state.activeChapterQuiz;
  if (!quiz || quiz.length === 0) return;
  if (Object.keys(state.quizAnswers).length < quiz.length) return;

  state.quizSubmitted = true;
  const total = quiz.length;
  const score = quiz.reduce((acc, q, idx) => acc + (state.quizAnswers[idx] === q.answer ? 1 : 0), 0);

  recordQuizErrors(quiz, state.quizAnswers);

  if (state.bestScores[chapId] === undefined || score > state.bestScores[chapId]) {
    state.bestScores[chapId] = score;
  }
  awardPointsOnce('quiz_' + chapId, 25);
  if (score >= Math.ceil(total * 0.75)) {
    launchConfetti();
    if (!state.completedChapters.includes(chapId)) {
      state.completedChapters.push(chapId);
      awardPointsOnce('chap_' + chapId, 15);
    }
  }
  saveStorage();
  render();
}

function restartChapterQuiz() {
  const found = findChapterById(state.activeChapterId);
  if (!found) return;
  prepareChapterQuiz(found.chapter);
  render();
}

function renderChapterDetail() {
  const found = findChapterById(state.activeChapterId);
  if (!found) return renderCoursesHome();
  const currentTheme = found.theme;
  const currentChap = found.chapter;

  if (!state.activeChapterQuiz || state.activeChapterQuiz.length !== currentChap.quiz.length) {
    prepareChapterQuiz(currentChap);
  }

  const isDone = state.completedChapters.includes(currentChap.id);
  const isFav = (state.favoriteChapters || []).includes(currentChap.id);
  const subTabs = [
    { id: 'resume', label: 'Résumé' },
    { id: 'arguments', label: 'Arguments BAC' },
    { id: 'quiz', label: `Quiz (${currentChap.quiz.length})` }
  ];

  let subContent = '';
  if (state.chapterSubTab === 'resume') {
    subContent = `
      ${currentChap.animId ? `
        <button onclick="openAnimationDirect('${currentChap.animId}')" class="w-full p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-between shadow transition">
          <span>▶ Ouvrir l'animation interactive pas-à-pas de ce chapitre</span>
          <span>→</span>
        </button>
      ` : ''}
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Essentiel du cours</span>
          <span class="text-[11px] text-slate-400">Mots soulignés cliquables</span>
        </div>
        <div class="space-y-3 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
          ${currentChap.summary.map(p => `<p>${parseKeywords(p)}</p>`).join('')}
        </div>
      </div>
    `;
  } else if (state.chapterSubTab === 'arguments') {
    subContent = `
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-3">
        <div class="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">Arguments expérimentaux & Exemples BAC</div>
        <ul class="space-y-2.5">
          ${currentChap.arguments.map(arg => `
            <li class="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200/70 dark:border-slate-700/70">
              <span class="w-5 h-5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 flex items-center justify-center text-[11px] font-extrabold shrink-0 mt-0.5">★</span>
              <span>${escapeHtml(arg)}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  } else {
    const quiz = state.activeChapterQuiz;
    const total = quiz.length;
    const answeredCount = Object.keys(state.quizAnswers).length;
    const score = quiz.reduce((acc, q, idx) => acc + (state.quizAnswers[idx] === q.answer ? 1 : 0), 0);

    subContent = `
      <div class="space-y-3">
        ${quiz.map((q, qIdx) => {
          const chosen = state.quizAnswers[qIdx];
          return `
            <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-2.5">
              <div class="text-xs font-extrabold">${qIdx + 1}. ${escapeHtml(q.q)}</div>
              <div class="space-y-1.5">
                ${q.options.map((opt, oIdx) => {
                  let style = 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-200';
                  if (state.quizSubmitted) {
                    if (oIdx === q.answer) style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-bold';
                    else if (chosen === oIdx) style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                  } else if (chosen === oIdx) {
                    style = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 font-semibold';
                  }
                  return `<button onclick="if(!state.quizSubmitted){state.quizAnswers[${qIdx}]=${oIdx}; render();}" class="w-full text-left p-2.5 rounded-xl border text-xs transition ${style}">${escapeHtml(opt)}</button>`;
                }).join('')}
              </div>
              ${state.quizSubmitted ? `<div class="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-[11px] text-slate-600 dark:text-slate-300"><strong>Correction :</strong> ${escapeHtml(q.exp)}</div>` : ''}
            </div>
          `;
        }).join('')}

        ${!state.quizSubmitted ? `
          <button onclick="submitChapterQuiz('${currentChap.id}')" ${answeredCount < total ? 'disabled' : ''} class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow disabled:opacity-40 transition">
            ${answeredCount < total ? `Réponds aux ${total - answeredCount} question(s) restante(s) (${answeredCount}/${total})` : 'Valider mes réponses'}
          </button>
        ` : `
          <div class="p-4 rounded-2xl bg-emerald-600 text-white flex items-center justify-between">
            <div><div class="text-xs font-bold opacity-90">Ton score</div><div class="text-lg font-extrabold">${score} / ${total}</div></div>
            <button onclick="restartChapterQuiz()" class="px-3.5 py-2 rounded-xl bg-white text-emerald-700 text-xs font-extrabold">Recommencer</button>
          </div>
        `}
      </div>
    `;
  }

  return `
    <div class="flex items-center justify-between gap-2">
      <button onclick="state.activeChapterId=null; render();" class="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold">← Thèmes</button>
      <div class="flex items-center gap-1.5">
        <button onclick="toggleFavoriteChapter('${currentChap.id}')" class="px-2.5 py-1.5 rounded-xl text-xs font-bold border ${isFav ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-600 dark:text-amber-300' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'}">
          ${isFav ? '★ Favori' : '☆ Favori'}
        </button>
        <button onclick="toggleChapterCompleted('${currentChap.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">${isDone ? '✓ Revu' : 'Marquer revu'}</button>
      </div>
    </div>

    <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
      <div class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">${escapeHtml(currentTheme.num)} • ${escapeHtml(currentChap.num)}</div>
      <h2 class="text-base font-extrabold mt-0.5">${escapeHtml(currentChap.title)}</h2>
    </div>

    <div class="grid grid-cols-3 gap-1 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-xl">
      ${subTabs.map(st => `<button onclick="state.chapterSubTab='${st.id}'; render();" class="py-2 rounded-lg text-[11px] font-extrabold transition ${state.chapterSubTab === st.id ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'}">${st.label}</button>`).join('')}
    </div>

    ${subContent}
  `;
}

/* ============================================================================
   RENDU PRINCIPAL
   ============================================================================ */
function render() {
  updateHeaderBadges();
  const nav = document.getElementById('bottom-nav');
  const main = document.getElementById('main-content');
  if (!main) return;

  if (state.showWelcome) {
    if (nav) nav.style.display = 'none';
    main.innerHTML = renderWelcomeScreen();
    return;
  }

  if (nav) nav.style.display = 'grid';
  updateNavActiveState();

  if (state.tab === 'cours') {
    main.innerHTML = state.activeChapterId ? renderChapterDetail() : renderCoursesHome();
  } else if (state.tab === 'defi') {
    main.innerHTML = renderDefi();
  } else if (state.tab === 'idees') {
    main.innerHTML = renderIdeesClesTab();
  } else if (state.tab === 'ece') {
    main.innerHTML = renderEceTab();
  } else if (state.tab === 'animations') {
    main.innerHTML = renderAnimationsTab();
  }
}

render();
