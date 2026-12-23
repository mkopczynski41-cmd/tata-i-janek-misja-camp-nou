import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BUILT_IN_MISSIONS } from '../data/missions';
import { generateNextMissionOrTip } from '../services/geminiCoach';
import { Mission, TabId } from '../types/app';
import { playSoftWhistle } from '../utils/storage';
import { PitchLinesOverlay } from './PitchMotif';

interface MisjaDniaViewProps {
  mission: Mission;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectMission: (missionId: string) => void;
  onCompleteMission: (mission: Mission) => {
    pointsEarned: number;
    newlyUnlockedBadges: string[];
  };
  onNavigate: (tab: TabId) => void;
}

function formatTimer(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const PHASE_LABELS: Record<'rozgrzewka' | 'trening' | 'wyciszenie', string> = {
  rozgrzewka: 'Rozgrzewka — przygotowanie stawów',
  trening: 'Trening główny w parach',
  wyciszenie: 'Wyciszenie i rozciąganie',
};

export const MisjaDniaView: React.FC<MisjaDniaViewProps> = ({
  mission,
  soundEnabled,
  onToggleSound,
  onSelectMission,
  onCompleteMission,
  onNavigate,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(mission.steps[0]?.durationSec ?? 120);
  const [isRunning, setIsRunning] = useState(false);
  const [completedStepIds, setCompletedStepIds] = useState<string[]>([]);
  const [completionSummary, setCompletionSummary] = useState<{
    pointsEarned: number;
    newlyUnlockedBadges: string[];
  } | null>(null);
  const [coachNotice, setCoachNotice] = useState<string | null>(null);

  // Reset step state when switching mission
  useEffect(() => {
    setStepIndex(0);
    setSecondsLeft(mission.steps[0]?.durationSec ?? 120);
    setIsRunning(false);
    setCompletedStepIds([]);
    setCompletionSummary(null);
  }, [mission.id, mission.steps]);

  const currentStep = mission.steps[stepIndex] ?? mission.steps[0];
  const isLastStep = stepIndex === mission.steps.length - 1;

  // Countdown tick
  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setCompletedStepIds((done) =>
            done.includes(currentStep.id) ? done : [...done, currentStep.id]
          );
          if (stepIndex < mission.steps.length - 1) {
            playSoftWhistle('step', soundEnabled);
            const nextIdx = stepIndex + 1;
            setStepIndex(nextIdx);
            return mission.steps[nextIdx].durationSec;
          } else {
            playSoftWhistle('finish', soundEnabled);
            setIsRunning(false);
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning, stepIndex, mission.steps, currentStep.id, soundEnabled]);

  const goToStep = (idx: number) => {
    if (idx < 0 || idx >= mission.steps.length) return;
    setStepIndex(idx);
    setSecondsLeft(mission.steps[idx].durationSec);
    setIsRunning(false);
  };

  const handleMarkAndNext = () => {
    setCompletedStepIds((done) =>
      done.includes(currentStep.id) ? done : [...done, currentStep.id]
    );
    if (!isLastStep) {
      playSoftWhistle('step', soundEnabled);
      goToStep(stepIndex + 1);
    } else {
      setIsRunning(false);
    }
  };

  const handleFinishMission = () => {
    setIsRunning(false);
    playSoftWhistle('finish', soundEnabled);
    const res = onCompleteMission(mission);
    setCompletionSummary(res);
  };

  const handleAiMissionRotation = async () => {
    const res = await generateNextMissionOrTip('mission', mission.id);
    if (res.mission) {
      onSelectMission(res.mission.id);
      setCoachNotice(res.notice);
    }
  };

  const stepProgressPercent =
    currentStep.durationSec > 0
      ? Math.round(((currentStep.durationSec - secondsLeft) / currentStep.durationSec) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Header & Mission Selector */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-600">
            Misja {mission.code} · {mission.durationMinutes} minut · {mission.steps.length} kroków · Tryb cichy
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1A3A] mt-1">
            {mission.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{mission.coachIntro}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Wybierz misję treningową"
            value={mission.id}
            onChange={(e) => onSelectMission(e.target.value)}
            className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-[#0B1A3A] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A50044]"
          >
            {BUILT_IN_MISSIONS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.code}: {m.title} ({m.durationMinutes} min)
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleAiMissionRotation}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-sm font-semibold text-[#0B1A3A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4 text-[#A50044]" />
            <span>Wylosuj misję (Gemini AI)</span>
          </button>
        </div>
      </div>

      {coachNotice && (
        <div className="rounded-xl bg-[#0B1A3A]/5 border border-[#0B1A3A]/15 px-4 py-3 text-xs text-[#0B1A3A] flex items-center justify-between gap-3">
          <span>{coachNotice}</span>
          <button
            type="button"
            onClick={() => setCoachNotice(null)}
            className="font-semibold underline cursor-pointer shrink-0"
          >
            Ukryj
          </button>
        </div>
      )}

      {/* Safety & Hydration Reminder Strip */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-amber-950">
        <div className="inline-flex items-center gap-2 font-semibold">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
          <span>Zasada STOP przy bólu — przerywamy natychmiast</span>
        </div>
        <div className="inline-flex items-center gap-1.5 text-amber-900">
          <Droplets className="w-4 h-4 text-sky-700 shrink-0" />
          <span>Miejcie pod ręką bidony z wodą i wolne 2×2 m podłogi</span>
        </div>
      </div>

      {/* Completion Celebration Banner */}
      {completionSummary && (
        <section className="rounded-2xl bg-[#166534] text-white p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-emerald-100">
                Koniec meczu — wspólna misja zaliczona!
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                Brawo Mateusz i Janek! +{completionSummary.pointsEarned} punktów
              </h2>
              <p className="text-sm text-emerald-100 max-w-2xl">
                Punkty oraz seria dni zostały zapisane. Wypijcie teraz spokojnie wodę i przybijcie piątkę!
              </p>
            </div>
            <CheckCircle2 className="w-12 h-12 text-[#EDBB00] shrink-0" />
          </div>

          {completionSummary.newlyUnlockedBadges.length > 0 && (
            <div className="rounded-xl bg-white/15 px-4 py-3 text-sm font-medium">
              Nowe odblokowane odznaki: {completionSummary.newlyUnlockedBadges.length} — sprawdź w zakładce Odznaki!
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('postepy')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white text-[#166534] font-semibold text-sm hover:bg-emerald-50 transition-colors cursor-pointer"
            >
              Zapisz wynik sprawności Janka
            </button>
            <button
              type="button"
              onClick={() => onNavigate('pulpit')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/15 text-white border border-white/25 font-semibold text-sm hover:bg-white/25 transition-colors cursor-pointer"
            >
              Wróć na Pulpit
            </button>
          </div>
        </section>
      )}

      {/* Main Stadium Scoreboard Timer Card */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0B1A3A] text-white border border-[#1E3568] p-6 sm:p-8">
        <PitchLinesOverlay className="absolute inset-0 h-full w-full text-white opacity-70" />
        <div className="relative z-10 space-y-6">
          {/* Top Step Meta */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs sm:text-sm font-medium text-[#EDBB00]">
                Krok {stepIndex + 1} z {mission.steps.length} · {PHASE_LABELS[currentStep.phase]}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                {currentStep.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Wycisz dźwięk gwizdka' : 'Włącz dźwięk gwizdka'}
              className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-white border border-white/15 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundEnabled ? 'Dźwięk włączony' : 'Wyciszono'}</span>
            </button>
          </div>

          {/* Center Countdown + Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 flex flex-col items-start gap-3">
              <div className="font-mono-num text-6xl sm:text-7xl font-semibold tracking-tight text-white">
                {formatTimer(secondsLeft)}
              </div>
              <div className="w-full max-w-sm space-y-1.5">
                <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#A50044] to-[#EDBB00] transition-all duration-300"
                    style={{ width: `${Math.min(100, Math.max(0, stepProgressPercent))}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-300 tabular-nums">
                  <span>Postęp kroku: {stepProgressPercent}%</span>
                  <span>Czas kroku: {formatTimer(currentStep.durationSec)}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsRunning((r) => !r)}
                  className="min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl bg-[#A50044] hover:bg-[#8C0039] active:scale-[0.98] text-white font-semibold text-base transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                  <span>{isRunning ? 'Pauza' : secondsLeft === 0 ? 'Zakończono krok' : 'Start odliczania'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => goToStep(stepIndex - 1)}
                  disabled={stepIndex === 0}
                  className="min-h-[52px] inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium border border-white/15 cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Poprzedni</span>
                </button>

                <button
                  type="button"
                  onClick={handleMarkAndNext}
                  disabled={isLastStep}
                  className="min-h-[52px] inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium border border-white/15 cursor-pointer whitespace-nowrap"
                >
                  <span>Następny krok</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setSecondsLeft((s) => s + 15)}
                  className="min-h-[52px] inline-flex items-center gap-1 px-3.5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium border border-white/15 cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>15 s</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsRunning(false);
                    setSecondsLeft(currentStep.durationSec);
                  }}
                  aria-label="Zresetuj czas kroku"
                  className="min-h-[52px] min-w-[52px] inline-flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-200">
                <span>
                  <strong className="text-white">Sprzęt:</strong> {currentStep.equipment.join(', ')}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-[#EDBB00]">Cisza:</strong> {currentStep.quietTip}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Player Exercise Variants — Side by Side */}
      <section aria-label="Wersje ćwiczenia dla Mateusza i Janka" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Mateusz Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#0B1A3A]">Mateusz</h3>
                <p className="text-xs text-slate-500">Wersja trudniejsza · kondycja i spalanie</p>
              </div>
              <span className="text-xs font-semibold text-[#13295B] tabular-nums">
                {currentStep.mateusz.repsOrTempo}
              </span>
            </div>

            <p className="text-base text-[#0D1B3E] leading-relaxed font-medium">
              {currentStep.mateusz.task}
            </p>
          </div>

          <div className="rounded-xl bg-[#F6F8FC] px-4 py-3 text-xs sm:text-sm text-slate-700">
            <strong className="text-[#0B1A3A]">Wskazówka techniczna:</strong> {currentStep.mateusz.tip}
          </div>
        </div>

        {/* Janek Card */}
        <div className="bg-white rounded-2xl border border-[#A50044]/25 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#A50044]">Janek (9 lat)</h3>
                <p className="text-xs text-slate-500">Wersja bezpieczna · tylko masa własnego ciała</p>
              </div>
              <span className="text-xs font-semibold text-[#A50044] tabular-nums">
                {currentStep.janek.repsOrTempo}
              </span>
            </div>

            <p className="text-base text-[#0D1B3E] leading-relaxed font-medium">
              {currentStep.janek.task}
            </p>
          </div>

          <div className="rounded-xl bg-[#FDF6F8] px-4 py-3 text-xs sm:text-sm text-slate-700">
            <strong className="text-[#A50044]">Wskazówka dla Janka:</strong> {currentStep.janek.tip}
          </div>
        </div>
      </section>

      {/* Complete Mission Action Bar */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#0B1A3A]">
            Gotowi na końcowy gwizdek?
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Po wykonaniu rozgrzewki, ćwiczeń i wyciszenia kliknij przycisk, aby zapisać misję i odebrać{' '}
            <strong className="text-[#0B1A3A]">+{mission.pointsReward} punktów</strong> dla drużyny.
          </p>
        </div>

        <button
          type="button"
          onClick={handleFinishMission}
          className="min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl bg-[#166534] hover:bg-[#14532D] active:scale-[0.98] text-white font-semibold text-base transition-all cursor-pointer whitespace-nowrap shrink-0"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>Ukończ misję (+{mission.pointsReward} pkt)</span>
        </button>
      </section>

      {/* Full Step List Roadmap */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="font-display text-2xl font-bold text-[#0B1A3A]">
            Wszystkie kroki w tej misji
          </h3>
          <span className="text-xs text-slate-500 tabular-nums">
            Kliknij krok, aby przejść do niego na timerze
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {mission.steps.map((step, idx) => {
            const isActive = idx === stepIndex;
            const isDone = completedStepIds.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => goToStep(idx)}
                className={`w-full min-h-[56px] text-left py-3.5 px-3 -mx-3 rounded-xl flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                  isActive ? 'bg-[#0B1A3A]/6' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono-num text-sm font-semibold shrink-0 ${
                      isDone
                        ? 'bg-[#166534] text-white'
                        : isActive
                        ? 'bg-[#A50044] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {isDone ? '✓' : idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm text-[#0B1A3A] truncate">
                      {step.name}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {PHASE_LABELS[step.phase]} · {step.equipment.join(', ')}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono-num text-sm font-medium text-slate-700">
                    {formatTimer(step.durationSec)}
                  </span>
                  {isActive && (
                    <span className="text-xs font-semibold text-[#A50044]">Teraz</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
