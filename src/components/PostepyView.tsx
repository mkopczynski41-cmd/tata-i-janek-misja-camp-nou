import React, { useState } from 'react';
import { Plus, ShieldCheck, Trash2, TrendingDown } from 'lucide-react';
import { AppState, JanekSkillEntry, JanekSkillType, WeightEntry } from '../types/app';
import { formatPolishDate, getTodayISO } from '../utils/storage';

interface PostepyViewProps {
  state: AppState;
  onAddWeight: (entry: Omit<WeightEntry, 'id'>) => void;
  onDeleteWeight: (id: string) => void;
  onAddJanekSkill: (entry: Omit<JanekSkillEntry, 'id'>) => void;
  onDeleteJanekSkill: (id: string) => void;
}

const JANEK_SKILL_META: Record<
  JanekSkillType,
  { label: string; unit: string; placeholder: string; defaultVariant: string }
> = {
  pompki: {
    label: 'Pompki (masa ciała)',
    unit: 'powt.',
    placeholder: 'np. 8',
    defaultVariant: 'Przy krześle / na kolanach',
  },
  deska: {
    label: 'Czas deski (plank)',
    unit: 'sek.',
    placeholder: 'np. 25',
    defaultVariant: 'Deska w duecie',
  },
  równowaga: {
    label: 'Stanie na jednej nodze',
    unit: 'sek.',
    placeholder: 'np. 20',
    defaultVariant: 'Pozycja bociana',
  },
  przysiady: {
    label: 'Przysiady piłkarskie',
    unit: 'powt.',
    placeholder: 'np. 12',
    defaultVariant: 'Bez obciążenia',
  },
};

export const PostepyView: React.FC<PostepyViewProps> = ({
  state,
  onAddWeight,
  onDeleteWeight,
  onAddJanekSkill,
  onDeleteJanekSkill,
}) => {
  // Mateusz weight form
  const [weightDate, setWeightDate] = useState(getTodayISO());
  const [weightInput, setWeightInput] = useState('');
  const [weightNote, setWeightNote] = useState('');
  const [weightError, setWeightError] = useState<string | null>(null);

  // Janek skill form
  const [skillDate, setSkillDate] = useState(getTodayISO());
  const [skillType, setSkillType] = useState<JanekSkillType>('pompki');
  const [skillValue, setSkillValue] = useState('');
  const [skillVariant, setSkillVariant] = useState(JANEK_SKILL_META.pompki.defaultVariant);
  const [skillNote, setSkillNote] = useState('');
  const [skillError, setSkillError] = useState<string | null>(null);

  const sortedWeightsAsc = [...state.mateuszWeights].sort((a, b) =>
    a.date.localeCompare(b.date)
  );
  const sortedWeightsDesc = [...sortedWeightsAsc].reverse();

  const sortedSkillsDesc = [...state.janekSkills].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  const handleSkillTypeChange = (nextType: JanekSkillType) => {
    setSkillType(nextType);
    setSkillVariant(JANEK_SKILL_META[nextType].defaultVariant);
    setSkillError(null);
  };

  const handleSubmitWeight = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(weightInput.replace(',', '.'));
    if (Number.isNaN(parsed) || parsed < 40 || parsed > 220) {
      setWeightError('Podaj realistyczną wagę w kilogramach (np. 88.5).');
      return;
    }
    setWeightError(null);
    onAddWeight({
      date: weightDate || getTodayISO(),
      weightKg: Math.round(parsed * 10) / 10,
      note: weightNote.trim(),
    });
    setWeightInput('');
    setWeightNote('');
  };

  const handleSubmitSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(skillValue, 10);
    if (Number.isNaN(parsed) || parsed <= 0 || parsed > 600) {
      setSkillError('Podaj liczbę większą od 0 (np. 10 powtórzeń lub 25 sekund).');
      return;
    }
    setSkillError(null);
    onAddJanekSkill({
      date: skillDate || getTodayISO(),
      skillType,
      value: parsed,
      unit: JANEK_SKILL_META[skillType].unit,
      variantLabel: skillVariant.trim() || JANEK_SKILL_META[skillType].defaultVariant,
      note: skillNote.trim(),
    });
    setSkillValue('');
    setSkillNote('');
  };

  // Best metrics for Janek
  const getBestForSkill = (type: JanekSkillType): number | null => {
    const items = state.janekSkills.filter((s) => s.skillType === type);
    if (items.length === 0) return null;
    return Math.max(...items.map((i) => i.value));
  };

  // Weight summary calculations
  const latestWeight =
    sortedWeightsAsc.length > 0
      ? sortedWeightsAsc[sortedWeightsAsc.length - 1]
      : null;
  const firstWeight = sortedWeightsAsc.length > 0 ? sortedWeightsAsc[0] : null;
  const totalDelta =
    latestWeight && firstWeight && sortedWeightsAsc.length > 1
      ? Math.round((latestWeight.weightKg - firstWeight.weightKg) * 10) / 10
      : null;

  // SVG Chart Geometry for Mateusz's weight
  const chartWidth = 560;
  const chartHeight = 200;
  const padX = 44;
  const padY = 24;
  const innerW = chartWidth - padX * 2;
  const innerH = chartHeight - padY * 2;

  const weightValues = sortedWeightsAsc.map((w) => w.weightKg);
  const rawMin = weightValues.length > 0 ? Math.min(...weightValues) : 80;
  const rawMax = weightValues.length > 0 ? Math.max(...weightValues) : 90;
  const minVal = Math.floor(rawMin - 1.5);
  const maxVal = Math.ceil(rawMax + 1.5);
  const range = Math.max(1, maxVal - minVal);

  const chartPoints = sortedWeightsAsc.map((entry, idx) => {
    const x =
      sortedWeightsAsc.length === 1
        ? padX + innerW / 2
        : padX + (idx / (sortedWeightsAsc.length - 1)) * innerW;
    const y = padY + innerH - ((entry.weightKg - minVal) / range) * innerH;
    return { ...entry, x, y };
  });

  const polylinePoints = chartPoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-slate-600">
          Zapis lokalny w przeglądarce (localStorage) · Dwa różne podejścia dopasowane do wieku
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1A3A] mt-1">
          Postępy drużyny
        </h1>
      </div>

      {/* SECTION 1: MATEUSZ (Weekly Weight Log + Chart) */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="bg-[#0B1A3A] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-300">
              Ważenie spokojnie raz w tygodniu (np. w sobotę rano)
            </p>
            <h2 className="font-display text-3xl font-bold mt-0.5">
              Mateusz — waga tygodniowa i kondycja
            </h2>
          </div>

          {latestWeight && (
            <div className="text-left sm:text-right">
              <div className="font-mono-num text-2xl font-semibold text-[#EDBB00]">
                {latestWeight.weightKg.toFixed(1)} kg
              </div>
              <div className="text-xs text-slate-300 tabular-nums">
                {totalDelta !== null
                  ? `Zmiana od startu: ${totalDelta > 0 ? '+' : ''}${totalDelta.toFixed(1)} kg`
                  : `Ostatni pomiar: ${formatPolishDate(latestWeight.date)}`}
              </div>
            </div>
          )}
        </div>

        <div className="p-6 space-y-6">
          {/* Add Weekly Weight Form */}
          <form
            onSubmit={handleSubmitWeight}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
          >
            <div className="sm:col-span-3">
              <label htmlFor="weight-date" className="block text-xs font-semibold text-slate-700 mb-1">
                Data pomiaru
              </label>
              <input
                id="weight-date"
                type="date"
                value={weightDate}
                onChange={(e) => setWeightDate(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#0B1A3A] tabular-nums focus:outline-2 focus:outline-[#0B1A3A]"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="weight-kg" className="block text-xs font-semibold text-slate-700 mb-1">
                Waga (kg)
              </label>
              <input
                id="weight-kg"
                type="text"
                inputMode="decimal"
                placeholder="np. 88.5"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#0B1A3A] tabular-nums focus:outline-2 focus:outline-[#0B1A3A]"
              />
            </div>

            <div className="sm:col-span-4">
              <label htmlFor="weight-note" className="block text-xs font-semibold text-slate-700 mb-1">
                Notatka (opcjonalnie)
              </label>
              <input
                id="weight-note"
                type="text"
                placeholder="np. Po 4 misjach w tym tygodniu"
                value={weightNote}
                onChange={(e) => setWeightNote(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#0B1A3A] focus:outline-2 focus:outline-[#0B1A3A]"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B1A3A] hover:bg-[#13295B] text-white text-sm font-semibold px-4 py-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Zapisz</span>
              </button>
            </div>
          </form>

          {weightError && (
            <p className="text-xs font-medium text-[#A50044]">{weightError}</p>
          )}

          {/* Weight Chart */}
          <div className="rounded-xl bg-[#F8FAFD] border border-slate-200 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-semibold text-[#0B1A3A] inline-flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-[#13295B]" />
                <span>Wykres wagi Mateusza w czasie</span>
              </h3>
              <span className="text-xs text-slate-500 tabular-nums">
                Liczba wpisów: {sortedWeightsAsc.length}
              </span>
            </div>

            {sortedWeightsAsc.length === 0 ? (
              <div className="py-10 text-center space-y-1.5">
                <p className="text-sm font-semibold text-[#0B1A3A]">
                  Brak zapisanych pomiarów wagi
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Dodaj pierwszy wpis powyżej, aby rozpocząć tygodniowy wykres trendu Mateusza. Wystarczy jedno ważenie w tygodniu rano.
                </p>
              </div>
            ) : (
              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="w-full min-w-[360px] h-48"
                  role="img"
                  aria-label="Wykres wagi Mateusza w kilogramach"
                >
                  {/* Horizontal Grid Lines */}
                  {[0, 0.5, 1].map((ratio, idx) => {
                    const y = padY + ratio * innerH;
                    const labelVal = (maxVal - ratio * range).toFixed(1);
                    return (
                      <g key={idx}>
                        <line
                          x1={padX}
                          y1={y}
                          x2={chartWidth - padX}
                          y2={y}
                          stroke="#E2E8F0"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                        />
                        <text
                          x={padX - 8}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-500 text-[10px] font-mono"
                        >
                          {labelVal}
                        </text>
                      </g>
                    );
                  })}

                  {/* Connecting Line */}
                  {chartPoints.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#0B1A3A"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={polylinePoints}
                    />
                  )}

                  {/* Points & Labels */}
                  {chartPoints.map((pt) => (
                    <g key={pt.id}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="5"
                        fill="#A50044"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        className="fill-[#0B1A3A] text-[10px] font-mono font-semibold"
                      >
                        {pt.weightKg.toFixed(1)}
                      </text>
                      <text
                        x={pt.x}
                        y={chartHeight - 4}
                        textAnchor="middle"
                        className="fill-slate-500 text-[9px] font-mono"
                      >
                        {pt.date.slice(5).split('-').reverse().join('.')}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            )}
          </div>

          {/* Weight History Table */}
          {sortedWeightsDesc.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2.5 pr-4 font-semibold">Data</th>
                    <th className="py-2.5 pr-4 font-semibold">Waga</th>
                    <th className="py-2.5 pr-4 font-semibold">Notatka</th>
                    <th className="py-2.5 text-right font-semibold">Akcja</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sortedWeightsDesc.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-4 font-mono-num text-slate-700 whitespace-nowrap">
                        {formatPolishDate(item.date)}
                      </td>
                      <td className="py-3 pr-4 font-mono-num font-semibold text-[#0B1A3A] whitespace-nowrap">
                        {item.weightKg.toFixed(1)} kg
                      </td>
                      <td className="py-3 pr-4 text-slate-600">
                        {item.note || '—'}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteWeight(item.id)}
                          aria-label={`Usuń wpis z dnia ${formatPolishDate(item.date)}`}
                          className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-[#A50044] hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: JANEK (Skills & Consistency ONLY — ZERO Weight!) */}
      <section className="bg-white rounded-2xl border border-[#A50044]/25 overflow-hidden">
        <div className="bg-[#A50044] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-rose-100">
              Tylko sprawność, zabawa i regularność · Bez ważenia i bez presji!
            </p>
            <h2 className="font-display text-3xl font-bold mt-0.5">
              Janek (9 lat) — sprawność i rekordy boiskowe
            </h2>
          </div>

          <div className="text-left sm:text-right">
            <div className="font-mono-num text-2xl font-semibold text-[#EDBB00]">
              {state.completedMissions.length}
            </div>
            <div className="text-xs text-rose-100">ukończonych misji z Tatą</div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-start gap-3 text-xs sm:text-sm text-emerald-950">
            <ShieldCheck className="w-5 h-5 text-[#166534] shrink-0 mt-0.5" />
            <p>
              <strong>Zasada akademii dla Janka:</strong> U 9-latka nigdy nie śledzimy wagi i nie robimy wyścigu na wyniki. Świętujemy regularną zabawę, lepszą równowagę, coraz pewniejsze pompki na krześle i dłuższy czas w desce!
            </p>
          </div>

          {/* 4 Friendly Skill Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {(Object.keys(JANEK_SKILL_META) as JanekSkillType[]).map((key) => {
              const meta = JANEK_SKILL_META[key];
              const best = getBestForSkill(key);
              return (
                <div
                  key={key}
                  className="rounded-xl bg-[#FDF7F9] border border-[#A50044]/15 p-4"
                >
                  <p className="text-xs font-medium text-slate-600">{meta.label}</p>
                  <div className="font-mono-num text-2xl font-semibold text-[#0B1A3A] mt-1">
                    {best !== null ? (
                      <>
                        {best}{' '}
                        <span className="text-sm font-sans font-normal text-slate-500">
                          {meta.unit}
                        </span>
                      </>
                    ) : (
                      <span className="text-sm font-sans text-slate-400">Brak wpisu</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Najlepszy zapisany wynik</p>
                </div>
              );
            })}
          </div>

          {/* Add Janek Skill Form */}
          <form
            onSubmit={handleSubmitSkill}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
          >
            <div className="sm:col-span-3">
              <label htmlFor="skill-type" className="block text-xs font-semibold text-slate-700 mb-1">
                Ćwiczenie Janka
              </label>
              <select
                id="skill-type"
                value={skillType}
                onChange={(e) => handleSkillTypeChange(e.target.value as JanekSkillType)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#0B1A3A] cursor-pointer"
              >
                {(Object.keys(JANEK_SKILL_META) as JanekSkillType[]).map((key) => (
                  <option key={key} value={key}>
                    {JANEK_SKILL_META[key].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="skill-val" className="block text-xs font-semibold text-slate-700 mb-1">
                Wynik ({JANEK_SKILL_META[skillType].unit})
              </label>
              <input
                id="skill-val"
                type="number"
                min={1}
                max={600}
                placeholder={JANEK_SKILL_META[skillType].placeholder}
                value={skillValue}
                onChange={(e) => setSkillValue(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#0B1A3A] tabular-nums"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="skill-date" className="block text-xs font-semibold text-slate-700 mb-1">
                Data
              </label>
              <input
                id="skill-date"
                type="date"
                value={skillDate}
                onChange={(e) => setSkillDate(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#0B1A3A] tabular-nums"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="skill-note" className="block text-xs font-semibold text-slate-700 mb-1">
                Wariant / komentarz
              </label>
              <input
                id="skill-note"
                type="text"
                placeholder="np. Przy krześle, pełen luz!"
                value={skillNote}
                onChange={(e) => setSkillNote(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#0B1A3A]"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#A50044] hover:bg-[#8C0039] text-white text-sm font-semibold px-4 py-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Dodaj</span>
              </button>
            </div>
          </form>

          {skillError && (
            <p className="text-xs font-medium text-[#A50044]">{skillError}</p>
          )}

          {/* Janek Skills List */}
          {sortedSkillsDesc.length === 0 ? (
            <div className="rounded-xl bg-slate-50 border border-slate-200 py-8 px-4 text-center space-y-1">
              <p className="text-sm font-semibold text-[#0B1A3A]">
                Czas na pierwszy zapis sprawności Janka!
              </p>
              <p className="text-xs text-slate-500">
                Po treningu wpiszcie np. ile sekund trwała deska albo ile udało się zrobić pompek przy krześle.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2.5 pr-4 font-semibold">Data</th>
                    <th className="py-2.5 pr-4 font-semibold">Ćwiczenie</th>
                    <th className="py-2.5 pr-4 font-semibold">Wynik</th>
                    <th className="py-2.5 pr-4 font-semibold">Komentarz</th>
                    <th className="py-2.5 text-right font-semibold">Akcja</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sortedSkillsDesc.map((entry) => (
                    <tr key={entry.id} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-4 font-mono-num text-slate-700 whitespace-nowrap">
                        {formatPolishDate(entry.date)}
                      </td>
                      <td className="py-3 pr-4 font-medium text-[#0B1A3A]">
                        {JANEK_SKILL_META[entry.skillType]?.label ?? entry.skillType}
                      </td>
                      <td className="py-3 pr-4 font-mono-num font-semibold text-[#A50044] whitespace-nowrap">
                        {entry.value} {entry.unit}
                      </td>
                      <td className="py-3 pr-4 text-slate-600">
                        {entry.note || entry.variantLabel || '—'}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteJanekSkill(entry.id)}
                          aria-label="Usuń wpis sprawności Janka"
                          className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-[#A50044] hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: Recent Mission History */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-[#0B1A3A]">
            Historia ukończonych misji
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
            Razem: {state.completedMissions.length}
          </span>
        </div>

        {state.completedMissions.length === 0 ? (
          <p className="text-sm text-slate-600">
            Jeszcze żadna misja nie została ukończona. Uruchom pierwszą misję dnia w zakładce „Misja dnia”!
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {[...state.completedMissions].reverse().slice(0, 10).map((log) => (
              <div
                key={log.id}
                className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm"
              >
                <div>
                  <span className="font-semibold text-[#0B1A3A]">{log.missionTitle}</span>
                  <span className="text-slate-400 mx-2">·</span>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {formatPolishDate(log.date)} · {log.durationMinutes} min
                  </span>
                </div>
                <span className="font-mono-num text-xs font-semibold text-[#166534]">
                  +{log.pointsEarned} pkt
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
