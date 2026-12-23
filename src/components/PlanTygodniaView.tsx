import React from 'react';
import {
  Check,
  Play,
  RotateCcw,
} from 'lucide-react';
import { DEFAULT_WEEK_PLAN } from '../data/academyData';
import { AppState, TabId } from '../types/app';

interface PlanTygodniaViewProps {
  state: AppState;
  onToggleDay: (dayId: string) => void;
  onResetWeek: () => void;
  onLaunchMission: (missionId: string) => void;
  onNavigate: (tab: TabId) => void;
}

export const PlanTygodniaView: React.FC<PlanTygodniaViewProps> = ({
  state,
  onToggleDay,
  onResetWeek,
  onLaunchMission,
}) => {
  const missionDays = DEFAULT_WEEK_PLAN.filter((d) => d.type === 'misja');
  const restDays = DEFAULT_WEEK_PLAN.filter((d) => d.type === 'regeneracja');

  const completedMissionDays = missionDays.filter((d) =>
    state.weekCompletedDayIds.includes(d.id)
  ).length;
  const completedRestDays = restDays.filter((d) =>
    state.weekCompletedDayIds.includes(d.id)
  ).length;
  const totalDone = state.weekCompletedDayIds.length;
  const percent = Math.round((totalDone / DEFAULT_WEEK_PLAN.length) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-600">
            Rytm 4 dni misji + 3 dni lżejsze i wolne · Regeneracja jest częścią treningu
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1A3A] mt-1">
            Plan tygodnia drużyny
          </h1>
        </div>

        <button
          type="button"
          onClick={onResetWeek}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-[#0B1A3A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Rozpocznij nowy tydzień</span>
        </button>
      </div>

      {/* Weekly Progress Overview */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Cały tydzień</p>
            <p className="font-mono-num text-3xl font-semibold text-[#0B1A3A] mt-0.5">
              {totalDone} <span className="text-base font-sans text-slate-500">/ 7 dni</span>
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Dni misji treningowych</p>
            <p className="font-mono-num text-3xl font-semibold text-[#A50044] mt-0.5">
              {completedMissionDays} <span className="text-base font-sans text-slate-500">/ 4 dni</span>
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Dni lekkie / regeneracja</p>
            <p className="font-mono-num text-3xl font-semibold text-[#166534] mt-0.5">
              {completedRestDays} <span className="text-base font-sans text-slate-500">/ 3 dni</span>
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
            <span>Postęp bieżącego tygodnia</span>
            <span className="font-semibold text-[#0B1A3A]">{percent}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0B1A3A] via-[#A50044] to-[#EDBB00] transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </section>

      {/* 7-Day Interactive List */}
      <section className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
        {DEFAULT_WEEK_PLAN.map((day) => {
          const isChecked = state.weekCompletedDayIds.includes(day.id);
          const isMission = day.type === 'misja';

          return (
            <div
              key={day.id}
              className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                isChecked ? 'bg-emerald-50/45' : 'bg-white'
              }`}
            >
              <div className="flex items-start gap-4 min-w-0">
                <button
                  type="button"
                  onClick={() => onToggleDay(day.id)}
                  aria-pressed={isChecked}
                  aria-label={`Odznacz ${day.fullName}: ${day.title}`}
                  className={`min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center border-2 transition-colors shrink-0 cursor-pointer ${
                    isChecked
                      ? 'bg-[#166534] border-[#166534] text-white'
                      : 'bg-white border-slate-300 text-transparent hover:border-[#0B1A3A]'
                  }`}
                >
                  <Check className="w-5 h-5 stroke-[2.5]" />
                </button>

                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs">
                    <span className="font-bold text-[#0B1A3A]">{day.fullName}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span
                      className={`font-semibold ${
                        isMission ? 'text-[#A50044]' : 'text-[#166534]'
                      }`}
                    >
                      {isMission ? 'Dzień misji (15–20 min)' : 'Dzień lżejszy / regeneracja'}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-500 tabular-nums">
                      +{day.bonusPoints} pkt za odznaczenie
                    </span>
                  </div>

                  <h2
                    className={`font-display text-2xl font-bold leading-snug ${
                      isChecked ? 'text-slate-500 line-through' : 'text-[#0B1A3A]'
                    }`}
                  >
                    {day.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                    {day.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:shrink-0 pl-[60px] sm:pl-0">
                {isMission && day.suggestedMissionId && (
                  <button
                    type="button"
                    onClick={() => onLaunchMission(day.suggestedMissionId!)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1A3A] hover:bg-[#13295B] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Otwórz misję</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onToggleDay(day.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    isChecked
                      ? 'bg-emerald-50 text-[#166534] border-emerald-200 hover:bg-emerald-100'
                      : 'bg-white text-[#0B1A3A] border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {isChecked ? 'Zaliczono' : 'Odznacz dzień'}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      <div className="rounded-xl bg-[#0B1A3A]/5 border border-[#0B1A3A]/12 px-5 py-4 text-sm text-slate-700 leading-relaxed">
        <strong className="text-[#0B1A3A]">Wskazówka trenera:</strong> Jeśli w poniedziałek lub środę wypadnie coś ważnego, śmiało zamieńcie dni miejscami! Najważniejsze, aby w całym tygodniu uzbierać 4 krótkie misje i dać mięśniom 3 spokojniejsze dni na wzrost i regenerację.
      </div>
    </div>
  );
};
