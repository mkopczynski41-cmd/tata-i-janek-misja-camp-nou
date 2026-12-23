import React from 'react';
import { CheckCircle2, Lock, Trophy } from 'lucide-react';
import { TEAM_LEVELS } from '../data/academyData';
import { AppState } from '../types/app';
import { getLevelInfo } from '../utils/storage';
import { PitchLinesOverlay, StarRow } from './PitchMotif';

interface PoziomyViewProps {
  state: AppState;
}

export const PoziomyView: React.FC<PoziomyViewProps> = ({ state }) => {
  const { current, next, progressPercent, pointsToNext } = getLevelInfo(state.points);
  const currentStars = Math.min(5, Math.max(1, Math.ceil((current.rank / TEAM_LEVELS.length) * 5)));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-slate-600">
          Droga od naboru w La Masii aż po wyjściową jedenastkę na wielkim stadionie
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1A3A] mt-1">
          Poziomy drużyny
        </h1>
      </div>

      {/* Current Rank Highlight */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0B1A3A] text-white border border-[#1E3568] p-6 sm:p-8">
        <PitchLinesOverlay className="absolute inset-0 h-full w-full text-white opacity-60" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <div className="flex items-center gap-3 text-sm text-slate-200">
              <StarRow count={currentStars} size={16} />
              <span aria-hidden="true">·</span>
              <span>Aktualny poziom: szczebel {current.rank} z {TEAM_LEVELS.length}</span>
            </div>
            <h2 className="font-display text-4xl font-bold text-white">{current.name}</h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="w-full lg:w-80 rounded-xl bg-white/10 border border-white/15 p-5 space-y-3 shrink-0">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-slate-300">Wasze punkty</span>
              <span className="font-mono-num text-2xl font-semibold text-[#EDBB00]">
                {state.points} pkt
              </span>
            </div>

            <div className="h-3 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#A50044] to-[#EDBB00] transition-all duration-300"
                style={{ width: `${Math.max(4, progressPercent)}%` }}
              />
            </div>

            <p className="text-xs text-slate-200 tabular-nums">
              {next
                ? `Brakuje ${pointsToNext} pkt do poziomu „${next.name}” (${next.minPoints} pkt).`
                : 'Osiągnęliście najwyższy poziom w akademii!'}
            </p>
          </div>
        </div>
      </section>

      {/* Ladder Steps */}
      <section className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
        {TEAM_LEVELS.map((lvl) => {
          const isReached = state.points >= lvl.minPoints;
          const isCurrent = lvl.id === current.id;
          const stars = Math.min(5, Math.max(1, Math.ceil((lvl.rank / TEAM_LEVELS.length) * 5)));

          return (
            <div
              key={lvl.id}
              className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isCurrent ? 'bg-[#0B1A3A]/[0.04]' : ''
              }`}
            >
              <div className="flex items-start gap-4 min-w-0">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center font-mono-num text-base font-bold shrink-0 ${
                    isCurrent
                      ? 'bg-[#A50044] text-white'
                      : isReached
                      ? 'bg-[#0B1A3A] text-[#EDBB00]'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {lvl.rank}
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs">
                    <span className="font-semibold text-[#13295B]">{lvl.stage}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="font-mono-num text-slate-600">
                      Wymagane: {lvl.minPoints} pkt
                    </span>
                    {isCurrent && (
                      <>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="font-bold text-[#A50044]">Tu jesteście teraz</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#0B1A3A]">
                    {lvl.name}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                    {lvl.description}
                  </p>

                  <p className="text-xs text-slate-500 pt-0.5">
                    <strong className="text-slate-700">Kamień milowy:</strong> {lvl.milestoneReward}
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pl-[60px] sm:pl-0 shrink-0">
                <StarRow count={stars} size={14} />
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                    isCurrent
                      ? 'text-[#A50044]'
                      : isReached
                      ? 'text-[#166534]'
                      : 'text-slate-500'
                  }`}
                >
                  {isCurrent ? (
                    <>
                      <Trophy className="w-4 h-4" />
                      <span>Aktualny szczebel</span>
                    </>
                  ) : isReached ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Zdobyty</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span className="tabular-nums">
                        Jeszcze {lvl.minPoints - state.points} pkt
                      </span>
                    </>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
