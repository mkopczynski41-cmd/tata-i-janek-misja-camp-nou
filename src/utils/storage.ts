import { BADGE_DEFINITIONS, TEAM_LEVELS } from '../data/academyData';
import { BUILT_IN_MISSIONS } from '../data/missions';
import { AppState, LevelDefinition } from '../types/app';

export const STORAGE_KEY = 'tata_janek_misja_camp_nou_v1';

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayISO(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatPolishDate(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

export function getDefaultState(): AppState {
  const today = getTodayISO();
  return {
    version: 1,
    points: 0,
    streak: 0,
    bestStreak: 0,
    lastMissionDate: null,
    selectedMissionId: BUILT_IN_MISSIONS[0].id,
    completedMissions: [],
    weekCompletedDayIds: [],
    weekStartedDate: today,
    unlockedBadgeIds: [],
    badgeUnlockedDates: {},
    mateuszWeights: [],
    janekSkills: [],
    checkedNutritionHabitsDate: today,
    checkedNutritionHabitIds: [],
    soundEnabled: true
  };
}

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const defaults = getDefaultState();
    const today = getTodayISO();

    // Reset daily nutrition checklist automatically if a new calendar day started
    const habitsSameDay = parsed.checkedNutritionHabitsDate === today;

    return {
      ...defaults,
      ...parsed,
      checkedNutritionHabitsDate: today,
      checkedNutritionHabitIds: habitsSameDay
        ? Array.isArray(parsed.checkedNutritionHabitIds)
          ? parsed.checkedNutritionHabitIds
          : []
        : [],
      completedMissions: Array.isArray(parsed.completedMissions)
        ? parsed.completedMissions
        : [],
      weekCompletedDayIds: Array.isArray(parsed.weekCompletedDayIds)
        ? parsed.weekCompletedDayIds
        : [],
      unlockedBadgeIds: Array.isArray(parsed.unlockedBadgeIds)
        ? parsed.unlockedBadgeIds
        : [],
      badgeUnlockedDates:
        parsed.badgeUnlockedDates && typeof parsed.badgeUnlockedDates === 'object'
          ? parsed.badgeUnlockedDates
          : {},
      mateuszWeights: Array.isArray(parsed.mateuszWeights)
        ? parsed.mateuszWeights
        : [],
      janekSkills: Array.isArray(parsed.janekSkills) ? parsed.janekSkills : []
    };
  } catch {
    return getDefaultState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getLevelInfo(points: number): {
  current: LevelDefinition;
  next: LevelDefinition | null;
  progressPercent: number;
  pointsToNext: number;
} {
  let current = TEAM_LEVELS[0];
  for (const lvl of TEAM_LEVELS) {
    if (points >= lvl.minPoints) {
      current = lvl;
    }
  }
  const currentIndex = TEAM_LEVELS.findIndex((l) => l.id === current.id);
  const next =
    currentIndex >= 0 && currentIndex < TEAM_LEVELS.length - 1
      ? TEAM_LEVELS[currentIndex + 1]
      : null;

  if (!next) {
    return { current, next: null, progressPercent: 100, pointsToNext: 0 };
  }

  const span = next.minPoints - current.minPoints;
  const gained = points - current.minPoints;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  const pointsToNext = Math.max(0, next.minPoints - points);

  return { current, next, progressPercent, pointsToNext };
}

/**
 * Evaluates all 12 badges and returns updated state + IDs of newly unlocked badges.
 */
export function evaluateBadges(state: AppState): {
  nextState: AppState;
  newlyUnlocked: string[];
} {
  const totalMissions = state.completedMissions.length;
  const uniqueMissionIds = new Set(state.completedMissions.map((m) => m.missionId));
  const today = getTodayISO();

  const missionDaysCount = ['pon', 'sr', 'pt', 'sob'].filter((id) =>
    state.weekCompletedDayIds.includes(id)
  ).length;
  const restDaysCount = ['wt', 'czw', 'ndz'].filter((id) =>
    state.weekCompletedDayIds.includes(id)
  ).length;

  const conditionMap: Record<string, boolean> = {
    'pierwszy-gwizdek': totalMissions >= 1,
    'cichy-sasiad': totalMissions >= 2,
    'seria-3-dni': state.bestStreak >= 3 || state.streak >= 3,
    'mistrz-nawodnienia': state.checkedNutritionHabitIds.length >= 4,
    'zgrany-duet': state.mateuszWeights.length >= 1 && state.janekSkills.length >= 1,
    'piec-misji': totalMissions >= 5,
    'pelny-tydzien': missionDaysCount >= 4 && restDaysCount >= 2,
    'odkrywca-rotacji': uniqueMissionIds.size >= 3,
    'seria-7-dni': state.bestStreak >= 7 || state.streak >= 7,
    'dziesiec-misji': totalMissions >= 10,
    'sprawnosc-janka': state.janekSkills.length >= 3,
    'pierwszy-sklad-odznaka': state.points >= 1700
  };

  const newlyUnlocked: string[] = [];
  let bonusPointsAdded = 0;
  const updatedUnlocked = [...state.unlockedBadgeIds];
  const updatedDates = { ...state.badgeUnlockedDates };

  for (const badge of BADGE_DEFINITIONS) {
    if (!updatedUnlocked.includes(badge.id) && conditionMap[badge.id]) {
      updatedUnlocked.push(badge.id);
      updatedDates[badge.id] = today;
      bonusPointsAdded += badge.pointsBonus;
      newlyUnlocked.push(badge.id);
    }
  }

  if (newlyUnlocked.length === 0) {
    return { nextState: state, newlyUnlocked: [] };
  }

  return {
    nextState: {
      ...state,
      points: state.points + bonusPointsAdded,
      unlockedBadgeIds: updatedUnlocked,
      badgeUnlockedDates: updatedDates
    },
    newlyUnlocked
  };
}

export function playSoftWhistle(type: 'step' | 'finish', enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'step') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.start();
      osc.stop(ctx.currentTime + 0.23);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.12);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.24);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
      osc.start();
      osc.stop(ctx.currentTime + 0.56);
    }
  } catch {
    // Web Audio blocked or unavailable
  }
}
