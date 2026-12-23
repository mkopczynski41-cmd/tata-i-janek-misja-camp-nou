import React, { useEffect, useState } from 'react';
import {
  Award,
  Calendar,
  Flame,
  LayoutDashboard,
  Menu,
  Play,
  TrendingUp,
  Trophy,
  Utensils,
  X,
} from 'lucide-react';
import { MisjaDniaView } from './components/MisjaDniaView';
import { OdznakiView } from './components/OdznakiView';
import { FootballMark } from './components/PitchMotif';
import { PlanTygodniaView } from './components/PlanTygodniaView';
import { PostepyView } from './components/PostepyView';
import { PoziomyView } from './components/PoziomyView';
import { PulpitView } from './components/PulpitView';
import { ZywienieView } from './components/ZywienieView';
import { BADGE_DEFINITIONS, DEFAULT_WEEK_PLAN } from './data/academyData';
import { BUILT_IN_MISSIONS } from './data/missions';
import { AppState, JanekSkillEntry, Mission, TabId, WeightEntry } from './types/app';
import {
  evaluateBadges,
  getLevelInfo,
  getTodayISO,
  getYesterdayISO,
  loadAppState,
  saveAppState,
} from './utils/storage';

interface NavItem {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'pulpit', label: 'Pulpit', shortLabel: 'Pulpit', icon: LayoutDashboard },
  { id: 'misja', label: 'Misja dnia', shortLabel: 'Misja', icon: Play },
  { id: 'plan', label: 'Plan tygodnia', shortLabel: 'Plan', icon: Calendar },
  { id: 'zywienie', label: 'Porady żywieniowe', shortLabel: 'Żywienie', icon: Utensils },
  { id: 'odznaki', label: 'Odznaki i punkty', shortLabel: 'Odznaki', icon: Award },
  { id: 'poziomy', label: 'Poziomy', shortLabel: 'Poziomy', icon: Trophy },
  { id: 'postepy', label: 'Postępy', shortLabel: 'Postępy', icon: TrendingUp },
];

const MOBILE_PRIMARY_TABS: TabId[] = ['pulpit', 'misja', 'plan', 'postepy'];
const MOBILE_DRAWER_TABS: TabId[] = ['zywienie', 'odznaki', 'poziomy'];

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<TabId>('pulpit');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 4500);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const activeMission =
    BUILT_IN_MISSIONS.find((m) => m.id === state.selectedMissionId) ?? BUILT_IN_MISSIONS[0];
  const levelInfo = getLevelInfo(state.points);

  const announceNewBadges = (ids: string[]) => {
    if (ids.length === 0) return;
    const titles = ids
      .map((id) => BADGE_DEFINITIONS.find((b) => b.id === id)?.title)
      .filter(Boolean)
      .join(', ');
    if (titles) {
      setToastMessage(`Nowa odznaka zdobyta: ${titles}!`);
    }
  };

  const commitStateWithBadges = (updater: (prev: AppState) => AppState): string[] => {
    const updated = updater(state);
    const evaluated = evaluateBadges(updated);
    setState(evaluated.nextState);
    return evaluated.newlyUnlocked;
  };

  const handleSelectMission = (missionId: string) => {
    setState((prev) => ({ ...prev, selectedMissionId: missionId }));
  };

  const handleNavigate = (tab: TabId) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteMission = (mission: Mission) => {
    const today = getTodayISO();
    const yesterday = getYesterdayISO();

    let nextStreak = state.streak;
    if (state.lastMissionDate === today) {
      nextStreak = Math.max(1, state.streak);
    } else if (state.lastMissionDate === yesterday) {
      nextStreak = state.streak + 1;
    } else {
      nextStreak = 1;
    }

    const bestStreak = Math.max(state.bestStreak, nextStreak);

    const jsDay = new Date().getDay();
    const planIdx = jsDay === 0 ? 6 : jsDay - 1;
    const todayPlan = DEFAULT_WEEK_PLAN[planIdx];
    const nextWeekIds =
      todayPlan && todayPlan.type === 'misja' && !state.weekCompletedDayIds.includes(todayPlan.id)
        ? [...state.weekCompletedDayIds, todayPlan.id]
        : state.weekCompletedDayIds;

    const updated: AppState = {
      ...state,
      points: state.points + mission.pointsReward,
      streak: nextStreak,
      bestStreak,
      lastMissionDate: today,
      weekCompletedDayIds: nextWeekIds,
      completedMissions: [
        ...state.completedMissions,
        {
          id: `log-${Date.now()}`,
          missionId: mission.id,
          missionTitle: mission.title,
          date: today,
          pointsEarned: mission.pointsReward,
          durationMinutes: mission.durationMinutes,
        },
      ],
    };

    const evaluated = evaluateBadges(updated);
    setState(evaluated.nextState);
    announceNewBadges(evaluated.newlyUnlocked);

    return {
      pointsEarned: mission.pointsReward,
      newlyUnlockedBadges: evaluated.newlyUnlocked,
    };
  };

  const handleToggleWeekDay = (dayId: string) => {
    const dayDef = DEFAULT_WEEK_PLAN.find((d) => d.id === dayId);
    const bonus = dayDef?.bonusPoints ?? 20;
    const unlocked = commitStateWithBadges((prev) => {
      const exists = prev.weekCompletedDayIds.includes(dayId);
      const nextIds = exists
        ? prev.weekCompletedDayIds.filter((id) => id !== dayId)
        : [...prev.weekCompletedDayIds, dayId];
      const nextPoints = Math.max(0, prev.points + (exists ? -bonus : bonus));
      return {
        ...prev,
        weekCompletedDayIds: nextIds,
        points: nextPoints,
      };
    });
    announceNewBadges(unlocked);
  };

  const handleResetWeek = () => {
    setState((prev) => ({
      ...prev,
      weekCompletedDayIds: [],
      weekStartedDate: getTodayISO(),
    }));
    setToastMessage('Rozpoczęto nowy tydzień w planie 4+3!');
  };

  const handleToggleHabit = (habitId: string) => {
    const unlocked = commitStateWithBadges((prev) => {
      const exists = prev.checkedNutritionHabitIds.includes(habitId);
      const nextIds = exists
        ? prev.checkedNutritionHabitIds.filter((id) => id !== habitId)
        : [...prev.checkedNutritionHabitIds, habitId];
      return {
        ...prev,
        checkedNutritionHabitsDate: getTodayISO(),
        checkedNutritionHabitIds: nextIds,
      };
    });
    announceNewBadges(unlocked);
  };

  const handleAddWeight = (entry: Omit<WeightEntry, 'id'>) => {
    const unlocked = commitStateWithBadges((prev) => ({
      ...prev,
      mateuszWeights: [
        ...prev.mateuszWeights,
        { ...entry, id: `w-${Date.now()}` },
      ],
    }));
    if (unlocked.length > 0) {
      announceNewBadges(unlocked);
    } else {
      setToastMessage('Zapisano tygodniowy pomiar wagi Mateusza.');
    }
  };

  const handleDeleteWeight = (id: string) => {
    setState((prev) => ({
      ...prev,
      mateuszWeights: prev.mateuszWeights.filter((w) => w.id !== id),
    }));
  };

  const handleAddJanekSkill = (entry: Omit<JanekSkillEntry, 'id'>) => {
    const unlocked = commitStateWithBadges((prev) => ({
      ...prev,
      janekSkills: [
        ...prev.janekSkills,
        { ...entry, id: `s-${Date.now()}` },
      ],
    }));
    if (unlocked.length > 0) {
      announceNewBadges(unlocked);
    } else {
      setToastMessage('Zapisano wynik sprawności Janka — świetna robota!');
    }
  };

  const handleDeleteJanekSkill = (id: string) => {
    setState((prev) => ({
      ...prev,
      janekSkills: prev.janekSkills.filter((s) => s.id !== id),
    }));
  };

  const activeNavMeta = NAV_ITEMS.find((n) => n.id === activeTab) ?? NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-[#F6F7FA] text-[#0D1B3E] flex flex-col lg:flex-row">
      {/* Desktop Blaugrana Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#0B1A3A] text-white border-r border-[#1A3063] z-30">
        <div className="px-6 h-16 flex items-center gap-3 border-b border-white/10">
          <FootballMark className="w-7 h-7 text-[#EDBB00] shrink-0" />
          <span className="font-display text-2xl font-bold tracking-tight whitespace-nowrap truncate">
            Tata i Janek
          </span>
        </div>

        <div className="px-6 py-3 text-xs text-slate-300 border-b border-white/10">
          Misja Camp Nou · Treningi w domu
        </div>

        <nav aria-label="Nawigacja główna" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#A50044] text-white font-semibold'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Team Summary inside Sidebar */}
        <div className="p-4 m-3 rounded-xl bg-white/8 border border-white/10 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-medium truncate">{levelInfo.current.name}</span>
            <span className="font-mono-num text-[#EDBB00] font-semibold shrink-0">
              {state.points} pkt
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#A50044] to-[#EDBB00] transition-all duration-300"
              style={{ width: `${Math.max(5, levelInfo.progressPercent)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-300 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[#EDBB00]" />
              Seria: {state.streak} {state.streak === 1 ? 'dzień' : 'dni'}
            </span>
            <span>Odznaki: {state.unlockedBadgeIds.length}/12</span>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar (Clean 1-row contract on both mobile & desktop) */}
        <header className="sticky top-0 z-20 h-14 lg:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <FootballMark className="w-6 h-6 text-[#A50044] lg:hidden shrink-0" />
            <span className="font-display text-xl sm:text-2xl font-bold text-[#0B1A3A] whitespace-nowrap truncate">
              <span className="lg:hidden">Tata i Janek: Misja Camp Nou</span>
              <span className="hidden lg:inline">{activeNavMeta.label}</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-xs text-slate-600 tabular-nums">
            <span>{levelInfo.current.name}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num font-semibold text-[#0B1A3A]">
              {state.points} pkt
            </span>
            <span aria-hidden="true">·</span>
            <span>Seria {state.streak} dni</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeTab !== 'misja' ? (
              <button
                type="button"
                onClick={() => handleNavigate('misja')}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A50044] hover:bg-[#8C0039] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start misji</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNavigate('pulpit')}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0B1A3A] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Pulpit
              </button>
            )}
          </div>
        </header>

        {/* Non-blocking Achievement / Save Toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed top-16 right-4 sm:right-8 z-50 max-w-sm rounded-xl bg-[#0B1A3A] text-white border border-[#EDBB00]/60 shadow-lg px-4 py-3 text-sm font-medium flex items-center justify-between gap-3"
          >
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label="Zamknij powiadomienie"
              className="text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Viewport Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 lg:pb-12">
          {activeTab === 'pulpit' && (
            <PulpitView
              state={state}
              activeMission={activeMission}
              onSelectMission={handleSelectMission}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'misja' && (
            <MisjaDniaView
              mission={activeMission}
              soundEnabled={state.soundEnabled}
              onToggleSound={() =>
                setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
              }
              onSelectMission={handleSelectMission}
              onCompleteMission={handleCompleteMission}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'plan' && (
            <PlanTygodniaView
              state={state}
              onToggleDay={handleToggleWeekDay}
              onResetWeek={handleResetWeek}
              onLaunchMission={(missionId) => {
                handleSelectMission(missionId);
                handleNavigate('misja');
              }}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'zywienie' && (
            <ZywienieView state={state} onToggleHabit={handleToggleHabit} />
          )}

          {activeTab === 'odznaki' && <OdznakiView state={state} />}

          {activeTab === 'poziomy' && <PoziomyView state={state} />}

          {activeTab === 'postepy' && (
            <PostepyView
              state={state}
              onAddWeight={handleAddWeight}
              onDeleteWeight={handleDeleteWeight}
              onAddJanekSkill={handleAddJanekSkill}
              onDeleteJanekSkill={handleDeleteJanekSkill}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (5 compact slots: 4 main + Więcej) */}
      <nav
        aria-label="Nawigacja mobilna"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 items-center"
      >
        {MOBILE_PRIMARY_TABS.map((tabId) => {
          const item = NAV_ITEMS.find((n) => n.id === tabId)!;
          const Icon = item.icon;
          const isActive = activeTab === tabId;
          return (
            <button
              key={tabId}
              type="button"
              onClick={() => handleNavigate(tabId)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                isActive ? 'text-[#A50044]' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMobileMenuOpen((o) => !o)}
          aria-expanded={mobileMenuOpen}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
            MOBILE_DRAWER_TABS.includes(activeTab) || mobileMenuOpen
              ? 'text-[#A50044]'
              : 'text-slate-500'
          }`}
        >
          <Menu className="w-5 h-5" />
          <span>Więcej</span>
        </button>
      </nav>

      {/* Mobile Bottom Sheet for Secondary Tabs */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-5 pb-8 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto mb-2" />
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="font-display text-2xl font-bold text-[#0B1A3A]">
                Więcej zakładek
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Zamknij menu"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              {MOBILE_DRAWER_TABS.map((tabId) => {
                const item = NAV_ITEMS.find((n) => n.id === tabId)!;
                const Icon = item.icon;
                const isActive = activeTab === tabId;
                return (
                  <button
                    key={tabId}
                    type="button"
                    onClick={() => handleNavigate(tabId)}
                    className={`w-full min-h-[52px] flex items-center gap-3.5 px-4 py-3 rounded-xl text-base font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#0B1A3A] text-white'
                        : 'bg-slate-50 text-[#0B1A3A] hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
