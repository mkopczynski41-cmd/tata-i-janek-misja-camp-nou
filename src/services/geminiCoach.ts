import { BUILT_IN_MISSIONS } from '../data/missions';
import { Mission } from '../types/app';

export interface CoachSuggestionResult {
  source: 'builtin' | 'gemini';
  notice: string;
  mission?: Mission;
  tip?: {
    title: string;
    body: string;
    forWhom: 'Mateusz' | 'Janek' | 'Drużyna';
  };
}

const BUILT_IN_COACH_TIPS: Array<{
  title: string;
  body: string;
  forWhom: 'Mateusz' | 'Janek' | 'Drużyna';
}> = [
  {
    title: 'Szybki trik na sytość przed obiadem',
    body: 'Wypij szklankę wody 15 minut przed posiłkiem i zacznij od kilku kęsów warzyw — łatwiej utrzymać rozsądną porcję bez uczucia głodu.',
    forWhom: 'Mateusz'
  },
  {
    title: 'Paliwo młodego skrzydłowego po treningu',
    body: 'Zróbcie razem szybki koktajl: szklanka mleka lub jogurtu naturalnego, 1 banan i garść płatków owsianych. Pyszna energia na wzrost i regenerację!',
    forWhom: 'Janek'
  },
  {
    title: 'Zasada 10 minut w słabszy dzień',
    body: 'Nie chce się zacząć? Umówcie się tylko na rozgrzewkę i 2 pierwsze ćwiczenia. Jeśli po 6 minutach nadal nie macie mocy — możecie skończyć z podniesioną głową.',
    forWhom: 'Drużyna'
  },
  {
    title: 'Zamiana słodkiego napoju na wodę smakową',
    body: 'Wrzuć do dzbanka wody kilka listków mięty i plasterki pomarańczy. Świetnie orzeźwia podczas domowego meczu i ma zero dodanego cukru.',
    forWhom: 'Mateusz'
  },
  {
    title: 'Trening słabszej nogi jak w La Masii',
    body: 'Podczas dzisiejszego slalomu między poduszkami spróbuj zrobić jedno okrążenie prowadząc piłkę tylko swoją słabszą nogą — najlepsi piłkarze grają obiema!',
    forWhom: 'Janek'
  },
  {
    title: 'Cisza to też technika!',
    body: 'Ciche lądowanie i miękkie stawianie stóp uczy ciało lepszej amortyzacji i kontroli mięśni — nie tylko chroni sąsiadów, ale też wzmacnia kostki i kolana.',
    forWhom: 'Drużyna'
  }
];

/**
 * Opcjonalny punkt integracji z Gemini API.
 * Aplikacja działa w 100% bez klucza API, korzystając z wbudowanej biblioteki polskich misji i porad.
 *
 * TODO: Jeśli zechcesz w przyszłości podłączyć własny backend /api/gemini-coach z @google/genai:
 * 1. Dodaj serwerowy endpoint (np. POST /api/gemini-coach) z kluczem GEMINI_API_KEY po stronie serwera.
 * 2. Wyślij tutaj fetch('/api/gemini-coach', { method: 'POST', body: JSON.stringify({ mode, currentMissionId }) }).
 * 3. Sparsuj odpowiedź JSON do typu Mission lub porady i zwróć { source: 'gemini', ... }.
 */
export async function generateNextMissionOrTip(
  mode: 'mission' | 'tip',
  excludeId?: string
): Promise<CoachSuggestionResult> {
  // TODO: Odkomentuj i podłącz swój endpoint backendowy Gemini API, gdy skonfigurujesz klucz po stronie serwera.
  // Nigdy nie wpisuj klucza API w kodzie przeglądarkowym!

  if (mode === 'mission') {
    const candidates = BUILT_IN_MISSIONS.filter((m) => m.id !== excludeId);
    const pool = candidates.length > 0 ? candidates : BUILT_IN_MISSIONS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    return {
      source: 'builtin',
      mission: picked,
      notice:
        'Tryb offline (bez klucza Gemini API): dobrano gotową misję z wbudowanej bazy treningów po polsku.'
    };
  }

  const pickedTip =
    BUILT_IN_COACH_TIPS[Math.floor(Math.random() * BUILT_IN_COACH_TIPS.length)];
  return {
    source: 'builtin',
    tip: pickedTip,
    notice:
      'Tryb offline (bez klucza Gemini API): wyświetlono wbudowaną poradę trenerską.'
  };
}
