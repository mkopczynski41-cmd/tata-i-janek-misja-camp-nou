import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Droplets,
  Flame,
  Play,
  RefreshCw,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { DEFAULT_WEEK_PLAN, SAFETY_RULES } from '../data/academyData';
import { BUILT_IN_MISSIONS } from '../data/missions';
import { generateNextMissionOrTip } from '../services/geminiCoach';
import { AppState, Mission, TabId } from '../types/app';
import { formatPolishDate, getLevelInfo, getTodayISO } from '../utils/storage';
import { PitchLinesOverlay, StarRow } from './PitchMotif';

interface PulpitViewProps {
  state: AppState;
  activeMission: Mission;
  onSelectMission: (missionId: string) => void;
  onNavigate: (tab: TabId) => void;
}

const HERO_PITCH_IMAGE = '/src/assets/images/la_masia_academy_pitch_1798041867524.jpg';

export const PulpitView: React.FC<PulpitViewProps> = ({
  state,
  activeMission,
  onSelectMission,
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [aiNotice, setAiNotice] = useState<string | null>(null);
  const [isRotating, setIsRotating] = useState(false);

  const levelInfo = getLevelInfo(state.points);
  const todayISO = getTodayISO();
  const completedToday = state.completedMissions.some((m) => m.date === todayISO);
  const starCount = Math.min(5, Math.max(1, Math.ceil((levelInfo.current.rank / 8) * 5)));

  // Determine today's weekday index (0 = Mon .. 6 = Sun)
  const jsDay = new Date().getDay();
  const todayPlanIndex = jsDay === 0 ? 6 : jsDay - 1;
  const todayPlan = DEFAULT_WEEK_PLAN[todayPlanIndex] ?? DEFAULT_WEEK_PLAN[0];
  const weekDoneCount = state.weekCompletedDayIds.length;

  const handleDrawAnotherMission = async () => {
    setIsRotating(true);
    try {
      const result = await generateNextMissionOrTip('mission', activeMission.id);
      if (result.mission) {
        onSelectMission(result.mission.id);
        setAiNotice(result.notice);
      }
    } finally {
      setIsRotating(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner: Team Pitch & Daily Mission Anchor */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0B1A3A] text-white border border-[#1E3568]">
        {!heroImgFailed ? (
          <img
            src={HERO_PITCH_IMAGE}
            alt="Murawa treningowa o złotej godzinie z białymi liniami boiska i piłką"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1A3A]/95 via-[#0B1A3A]/82 to-[#7A0034]/65"
        />
        <PitchLinesOverlay className="absolute inset-0 h-full w-full text-white" />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-200">
                <StarRow count={starCount} size={15} />
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#EDBB00]">{levelInfo.current.name}</span>
                <span aria-hidden="true">·</span>
                <span>Tryb cichy w domu</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-white max-w-xl">
                Misja dnia: {activeMission.title}
              </h1>

              <p className="text-base text-slate-200 max-w-xl leading-relaxed">
                {activeMission.subtitle}. Wspólny trening dla Mateusza (kondycja i spalanie) oraz Janka (siła z masą własnego ciała i piłkarska zabawa).
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300 pt-1">
                <span className="tabular-nums font-medium text-white">
                  {activeMission.durationMinutes} minut
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeMission.steps.length} kroków z timerem</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#EDBB00] font-semibold">
                  +{activeMission.pointsReward} pkt drużyny
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('misja')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#A50044] hover:bg-[#8C0039] active:scale-[0.98] text-white font-semibold text-base transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDBB00]"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>{completedToday ? 'Zagraj kolejną misję' : 'Rozpocznij misję dnia'}</span>
              </button>

              <button
                type="button"
                onClick={handleDrawAnotherMission}
                disabled={isRotating}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 text-white font-medium text-sm border border-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <RefreshCw className={`w-4 h-4 ${isRotating ? 'animate-spin' : ''}`} />
                <span>Zmień misję z rotacji</span>
              </button>
            </div>

            {aiNotice && (
              <p className="text-xs text-slate-200/90 max-w-xl">{aiNotice}</p>
            )}
          </div>

          {/* Right Panel inside Hero: Shared Team Progress Bar */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl bg-[#08122B]/80 border border-white/15 p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-300">Wspólny postęp drużyny</p>
                  <h2 className="font-display text-2xl font-bold text-white mt-0.5">
                    {levelInfo.current.name}
                  </h2>
                </div>
                <div className="text-right">
                  <span className="font-mono-num text-2xl font-semibold text-[#EDBB00]">
                    {state.points}
                  </span>
                  <span className="block text-xs text-slate-300">punktów</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-200">
                  <span>Szczebel {levelInfo.current.rank} z 8</span>
                  <span className="tabular-nums font-medium">
                    {levelInfo.next
                      ? `Do „${levelInfo.next.name}”: ${levelInfo.pointsToNext} pkt`
                      : 'Osiągnięto szczyt Camp Nou'}
                  </span>
                </div>
                <div
                  className="h-3 w-full rounded-full bg-white/15 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={levelInfo.progressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Postęp do kolejnego poziomu drużyny"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#A50044] to-[#EDBB00] transition-all duration-300"
                    style={{ width: `${Math.max(4, levelInfo.progressPercent)}%` }}
                  />
                </div>
              </div>

              <p className="text-sm text-slate-200/90 leading-relaxed">
                {levelInfo.current.description}
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-white/15 flex items-center justify-between gap-3">
              <div className="text-xs text-slate-300">
                Sprzęt na dziś:{' '}
                <span className="text-white font-medium">
                  {activeMission.equipmentSummary.join(', ')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('poziomy')}
                className="text-xs font-semibold text-[#EDBB00] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Drabinka
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column KPI Summary Row */}
      <section aria-label="Statystyki drużyny" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium">Seria dni (Streak)</span>
            <Flame className="w-4 h-4 text-[#A50044]" />
          </div>
          <div className="font-mono-num text-3xl font-semibold text-[#0B1A3A]">
            {state.streak}
            <span className="text-base font-sans font-medium text-slate-500 ml-1.5">
              {state.streak === 1 ? 'dzień' : 'dni'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1.5 tabular-nums">
            Rekord serii: {state.bestStreak} {state.bestStreak === 1 ? 'dzień' : 'dni'}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium">Punkty drużyny</span>
            <Trophy className="w-4 h-4 text-[#B88A00]" />
          </div>
          <div className="font-mono-num text-3xl font-semibold text-[#0B1A3A]">
            {state.points}
          </div>
          <p className="text-xs text-slate-500 mt-1.5 tabular-nums">
            Zdobyte odznaki: {state.unlockedBadgeIds.length} / 12
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium">Ukończone misje</span>
            <CheckCircle2 className="w-4 h-4 text-[#166534]" />
          </div>
          <div className="font-mono-num text-3xl font-semibold text-[#0B1A3A]">
            {state.completedMissions.length}
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            {completedToday
              ? 'Dzisiejszy mecz już zaliczony!'
              : state.lastMissionDate
              ? `Ostatnia: ${formatPolishDate(state.lastMissionDate)}`
              : 'Gotowi na pierwszy gwizdek'}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium">Plan tygodnia (4+3)</span>
            <Calendar className="w-4 h-4 text-[#13295B]" />
          </div>
          <div className="font-mono-num text-3xl font-semibold text-[#0B1A3A]">
            {weekDoneCount}
            <span className="text-base font-sans font-medium text-slate-500 ml-1">/ 7</span>
          </div>
          <p className="text-xs text-slate-500 mt-1.5 truncate">
            Dziś ({todayPlan.fullName}): {todayPlan.type === 'misja' ? 'Dzień misji' : 'Dzień lekki'}
          </p>
        </div>
      </section>

      {/* Two-Column Actionable Overview: Today's Duo Roles + Today's Week Schedule */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0B1A3A]">
                Zespół Tata i Janek — cele na boisku
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Jedna wspólna misja, dwa dopasowane poziomy trudności — bez sprzętu z siłowni.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('postepy')}
              className="text-sm font-semibold text-[#A50044] hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>Zobacz postępy</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="rounded-xl bg-[#F8FAFD] border border-slate-200 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#0B1A3A]">Mateusz (prawie 35 lat)</h3>
                <span className="text-xs font-medium text-[#13295B]">Wersja mocniejsza</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cel: zdrowe odchudzanie, lepsza kondycja i mocny tułów. Ciche ćwiczenia bez podskoków chronią stawy i sąsiadów.
              </p>
              <div className="text-xs text-slate-500 pt-1">
                Śledzenie: waga raz w tygodniu · nawodnienie · regularność
              </div>
            </div>

            <div className="rounded-xl bg-[#FDF7F9] border border-[#A50044]/20 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#0B1A3A]">Janek (9 lat)</h3>
                <span className="text-xs font-medium text-[#A50044]">Wersja juniorska</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cel: siła, zwinność, równowaga i zdrowe budowanie masy. Wyłącznie masa własnego ciała, zero ciężarów i zero ważenia!
              </p>
              <div className="text-xs text-slate-500 pt-1">
                Śledzenie: pompki · czas deski · ukończone misje
              </div>
            </div>
          </div>

          {/* Quick Rotation Picker */}
          <div className="pt-3 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-[#0B1A3A]">
                Wybierz misję na dziś ({BUILT_IN_MISSIONS.length} gotowych zestawów)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BUILT_IN_MISSIONS.map((mission) => {
                const isSelected = mission.id === activeMission.id;
                return (
                  <button
                    key={mission.id}
                    type="button"
                    onClick={() => onSelectMission(mission.id)}
                    className={`min-h-[52px] text-left rounded-xl px-4 py-3 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B1A3A] text-white border-[#0B1A3A]'
                        : 'bg-white text-[#0B1A3A] border-slate-200 hover:border-[#13295B]/40 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm truncate">{mission.title}</span>
                      <span
                        className={`text-xs font-mono-num shrink-0 ${
                          isSelected ? 'text-[#EDBB00]' : 'text-slate-500'
                        }`}
                      >
                        {mission.durationMinutes} min
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-0.5 truncate ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {mission.focus}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Safety First & Quick Shortcuts */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#166534] shrink-0" />
              <h2 className="font-display text-2xl font-bold text-[#0B1A3A]">
                Zasady bezpieczeństwa przed startem
              </h2>
            </div>

            <div className="divide-y divide-slate-100">
              {SAFETY_RULES.map((rule) => (
                <div key={rule.id} className="py-3 first:pt-0 last:pb-0">
                  <h3 className="text-sm font-semibold text-[#0B1A3A]">{rule.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{rule.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0B1A3A]/8 flex items-center justify-center shrink-0">
                <Droplets className="w-5 h-5 text-[#13295B]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#0B1A3A]">
                  Nawyki żywieniowe dziś
                </h3>
                <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                  Odznaczone: {state.checkedNutritionHabitIds.length} z 6 codziennych nawyków
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('zywienie')}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#0B1A3A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Otwórz
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
