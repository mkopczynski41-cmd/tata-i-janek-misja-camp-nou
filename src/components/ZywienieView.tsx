import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  DAILY_NUTRITION_HABITS,
  NUTRITION_JANEK,
  NUTRITION_MATEUSZ,
} from '../data/academyData';
import { generateNextMissionOrTip } from '../services/geminiCoach';
import { AppState } from '../types/app';

interface ZywienieViewProps {
  state: AppState;
  onToggleHabit: (habitId: string) => void;
}

export const ZywienieView: React.FC<ZywienieViewProps> = ({
  state,
  onToggleHabit,
}) => {
  const [activePerson, setActivePerson] = useState<'razem' | 'mateusz' | 'janek'>('razem');
  const [dailyTip, setDailyTip] = useState<{
    title: string;
    body: string;
    forWhom: string;
    notice: string;
  } | null>(null);

  const handleGetTip = async () => {
    const res = await generateNextMissionOrTip('tip');
    if (res.tip) {
      setDailyTip({
        title: res.tip.title,
        body: res.tip.body,
        forWhom: res.tip.forWhom,
        notice: res.notice,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-600">
            Proste, rodzinne zasady bez sztywnych diet · Oddzielne cele dla Taty i 9-latka
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1A3A] mt-1">
            Porady żywieniowe drużyny
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Filtr sekcji żywieniowych"
            className="inline-flex items-center p-1 rounded-xl bg-slate-200/75"
          >
            {(
              [
                { id: 'razem', label: 'Obie sekcje' },
                { id: 'mateusz', label: 'Mateusz' },
                { id: 'janek', label: 'Janek' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activePerson === tab.id}
                onClick={() => setActivePerson(tab.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activePerson === tab.id
                    ? 'bg-white text-[#0B1A3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1A3A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleGetTip}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-[#0B1A3A] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-[#A50044]" />
            <span>Porada dnia (Gemini AI)</span>
          </button>
        </div>
      </div>

      {dailyTip && (
        <section className="rounded-2xl bg-[#0B1A3A] text-white p-5 sm:p-6 space-y-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#EDBB00]">
              Porada dnia · Dla: {dailyTip.forWhom}
            </span>
            <button
              type="button"
              onClick={() => setDailyTip(null)}
              className="text-xs text-slate-300 hover:text-white underline cursor-pointer"
            >
              Zamknij
            </button>
          </div>
          <h2 className="font-display text-2xl font-bold">{dailyTip.title}</h2>
          <p className="text-sm text-slate-200 leading-relaxed">{dailyTip.body}</p>
          <p className="text-xs text-slate-400 pt-1">{dailyTip.notice}</p>
        </section>
      )}

      {/* Two Separate Nutrition Sections */}
      <div
        className={`grid grid-cols-1 ${
          activePerson === 'razem' ? 'lg:grid-cols-2' : ''
        } gap-6 items-start`}
      >
        {(activePerson === 'razem' || activePerson === 'mateusz') && (
          <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="bg-[#0B1A3A] text-white px-6 py-5">
              <p className="text-xs font-medium text-slate-300">
                Cel: zdrowe odchudzanie, sytość i kondycja
              </p>
              <h2 className="font-display text-3xl font-bold mt-0.5">
                Sekcja Mateusza (prawie 35 lat)
              </h2>
            </div>

            <div className="divide-y divide-slate-100 p-6">
              {NUTRITION_MATEUSZ.map((item, idx) => (
                <article key={item.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <h3 className="text-base font-bold text-[#0B1A3A]">
                    0{idx + 1}. {item.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{item.detail}</p>
                  <p className="text-xs text-slate-500 pt-0.5">
                    <strong className="text-[#13295B]">Praktyczny przykład:</strong> {item.example}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {(activePerson === 'razem' || activePerson === 'janek') && (
          <section className="bg-white rounded-2xl border border-[#A50044]/25 overflow-hidden">
            <div className="bg-[#A50044] text-white px-6 py-5">
              <p className="text-xs font-medium text-rose-100">
                Cel: energia, wzrost i zdrowe budowanie masy · ZERO zmuszania do jedzenia
              </p>
              <h2 className="font-display text-3xl font-bold mt-0.5">
                Sekcja Janka (9 lat)
              </h2>
            </div>

            <div className="divide-y divide-slate-100 p-6">
              {NUTRITION_JANEK.map((item, idx) => (
                <article key={item.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <h3 className="text-base font-bold text-[#0B1A3A]">
                    0{idx + 1}. {item.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{item.detail}</p>
                  <p className="text-xs text-slate-500 pt-0.5">
                    <strong className="text-[#A50044]">Pomysł na dziś:</strong> {item.example}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Interactive Daily Habits Checklist */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0B1A3A]">
              Dzisiejsza checklista nawyków i wody
            </h2>
            <p className="text-sm text-slate-600">
              Odznaczcie przynajmniej 4 nawyki w ciągu dnia, aby zdobyć odznakę „Bidon na Murawie” (+30 pkt).
            </p>
          </div>
          <span className="font-mono-num text-sm font-semibold text-[#0B1A3A]">
            {state.checkedNutritionHabitIds.length} / {DAILY_NUTRITION_HABITS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {DAILY_NUTRITION_HABITS.map((habit) => {
            const checked = state.checkedNutritionHabitIds.includes(habit.id);
            return (
              <button
                key={habit.id}
                type="button"
                onClick={() => onToggleHabit(habit.id)}
                aria-pressed={checked}
                className={`min-h-[56px] text-left rounded-xl p-3.5 border flex items-center gap-3.5 transition-colors cursor-pointer ${
                  checked
                    ? 'bg-emerald-50/70 border-emerald-300 text-[#0B1A3A]'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-md flex items-center justify-center border shrink-0 ${
                    checked
                      ? 'bg-[#166534] border-[#166534] text-white'
                      : 'border-slate-300 bg-white text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>
                <span className={`text-sm font-medium leading-snug ${checked ? 'line-through text-slate-500' : ''}`}>
                  {habit.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
