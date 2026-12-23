import React, { useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Crown,
  Droplets,
  Flame,
  Footprints,
  Heart,
  Lock,
  Shield,
  Star,
  Target,
  Trophy,
  Volume2,
} from 'lucide-react';
import { BADGE_DEFINITIONS } from '../data/academyData';
import { AppState, BadgeDefinition } from '../types/app';
import { formatPolishDate } from '../utils/storage';

interface OdznakiViewProps {
  state: AppState;
}

function renderBadgeIcon(key: BadgeDefinition['iconKey'], unlocked: boolean) {
  const cls = `w-6 h-6 ${unlocked ? 'text-[#0B1A3A]' : 'text-slate-400'}`;
  switch (key) {
    case 'whistle':
      return <Volume2 className={cls} />;
    case 'flame':
      return <Flame className={cls} />;
    case 'trophy':
      return <Trophy className={cls} />;
    case 'shield':
      return <Shield className={cls} />;
    case 'star':
      return <Star className={cls} />;
    case 'droplet':
      return <Droplets className={cls} />;
    case 'calendar':
      return <Calendar className={cls} />;
    case 'footprints':
      return <Footprints className={cls} />;
    case 'target':
      return <Target className={cls} />;
    case 'heart':
      return <Heart className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'crown':
      return <Crown className={cls} />;
  }
}

export const OdznakiView: React.FC<OdznakiViewProps> = ({ state }) => {
  const [filter, setFilter] = useState<'wszystkie' | 'zdobyte' | 'do-zdobycia'>('wszystkie');

  const unlockedCount = state.unlockedBadgeIds.length;
  const totalCount = BADGE_DEFINITIONS.length;

  const filteredBadges = BADGE_DEFINITIONS.filter((badge) => {
    const unlocked = state.unlockedBadgeIds.includes(badge.id);
    if (filter === 'zdobyte') return unlocked;
    if (filter === 'do-zdobycia') return !unlocked;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-600 tabular-nums">
            Zdobyto {unlockedCount} z {totalCount} odznak · Łącznie {state.points} punktów drużyny
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1A3A] mt-1">
            Odznaki i punkty
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filtr odznak"
          className="inline-flex items-center p-1 rounded-xl bg-slate-200/75 self-start sm:self-auto"
        >
          {(
            [
              { id: 'wszystkie', label: `Wszystkie (${totalCount})` },
              { id: 'zdobyte', label: `Zdobyte (${unlockedCount})` },
              { id: 'do-zdobycia', label: `Do zdobycia (${totalCount - unlockedCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-[#0B1A3A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1A3A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Points Breakdown Summary */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <p className="text-xs font-medium text-slate-500">Aktualne punkty drużyny</p>
          <p className="font-mono-num text-3xl font-semibold text-[#0B1A3A] mt-1">
            {state.points} <span className="text-base font-sans text-slate-500">pkt</span>
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Jak zdobywać punkty?</p>
          <p className="text-sm text-slate-700 mt-1 leading-relaxed">
            Misja dnia: +100 do +120 pkt · Dzień w planie: +20 do +30 pkt · Każda odznaka: premia +25 do +150 pkt.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Postęp kolekcji odznak</p>
          <div className="mt-2 space-y-1.5">
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#A50044] to-[#EDBB00]"
                style={{ width: `${Math.round((unlockedCount / totalCount) * 100)}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 tabular-nums">
              {Math.round((unlockedCount / totalCount) * 100)}% gabloty zapełnione
            </p>
          </div>
        </div>
      </section>

      {/* Badge Grid */}
      {filteredBadges.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
          <p className="font-display text-2xl font-bold text-[#0B1A3A]">
            {filter === 'zdobyte'
              ? 'Pierwsza odznaka czeka tuż za rogiem!'
              : 'Wszystkie odznaki już zdobyte — niesamowity wynik!'}
          </p>
          <p className="text-sm text-slate-600">
            {filter === 'zdobyte'
              ? 'Ukończcie swoją pierwszą misję dnia lub odznaczcie zdrowe nawyki, aby zapełnić gablotę.'
              : 'Tata i Janek wygrali cały sezon domowych treningów!'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBadges.map((badge) => {
            const unlocked = state.unlockedBadgeIds.includes(badge.id);
            const dateUnlocked = state.badgeUnlockedDates[badge.id];

            return (
              <article
                key={badge.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  unlocked
                    ? 'bg-white border-[#EDBB00]/70'
                    : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        unlocked ? 'bg-[#EDBB00]/25' : 'bg-slate-200/70'
                      }`}
                    >
                      {renderBadgeIcon(badge.iconKey, unlocked)}
                    </div>

                    <div className="text-right">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          unlocked ? 'text-[#166534]' : 'text-slate-500'
                        }`}
                      >
                        {unlocked ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Zdobyta</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            <span>Do zdobycia</span>
                          </>
                        )}
                      </span>
                      <div className="font-mono-num text-xs font-semibold text-[#A50044] mt-0.5">
                        +{badge.pointsBonus} pkt
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0B1A3A] leading-snug">
                      {badge.title}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {badge.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs text-slate-500">
                  <span>Cel: {badge.requirementLabel}</span>
                  {unlocked && dateUnlocked && (
                    <span className="tabular-nums font-medium text-slate-700">
                      {formatPolishDate(dateUnlocked)}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
