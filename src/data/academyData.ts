import {
  BadgeDefinition,
  DailyHabit,
  LevelDefinition,
  NutritionGuideline,
  WeekDayPlan,
} from '../types/app';

export const TEAM_LEVELS: LevelDefinition[] = [
  {
    id: 'la-masia-nabor',
    rank: 1,
    name: 'La Masia — Nabór',
    stage: 'Start Akademii',
    minPoints: 0,
    description: 'Pierwszy dzień w akademii. Poznajemy zasady rozgrzewki, ciszy i wspólnej zabawy.',
    milestoneReward: 'Dostęp do pełnego planu startowego i pierwszych odznak'
  },
  {
    id: 'la-masia-mlodzik',
    rank: 2,
    name: 'La Masia — Młodzik',
    stage: 'Fundamenty',
    minPoints: 150,
    description: 'Pierwsze misje za wami! Budujecie nawyk wspólnego ruchu i dbania o nawodnienie.',
    milestoneReward: 'Tytuł Młodzika Akademii i pierwsza gwiazdka drużyny'
  },
  {
    id: 'akademia-trampkarz',
    rank: 3,
    name: 'Akademia — Trampkarz',
    stage: 'Rytm i Zwinność',
    minPoints: 350,
    description: 'Slalomy między poduszkami i deski w duecie wchodzą w krew. Świetna regularność!',
    milestoneReward: 'Druga gwiazdka na koszulce treningowej'
  },
  {
    id: 'szkola-techniki',
    rank: 4,
    name: 'Szkoła Techniki',
    stage: 'Kontrola i Równowaga',
    minPoints: 600,
    description: 'Coraz lepsza kondycja Taty i widoczna pewność ruchów Janka bez żadnej presji.',
    milestoneReward: 'Status Zawodnika Podstawowej Rotacji'
  },
  {
    id: 'druzyna-rezerw',
    rank: 5,
    name: 'Drużyna Rezerw',
    stage: 'Przedsmak Wielkiej Gry',
    minPoints: 900,
    description: 'Jesteście już o krok od kadry meczowej. Regularny tydzień 4+3 działa jak w zegarku.',
    milestoneReward: 'Powołanie na treningi z pierwszą drużyną'
  },
  {
    id: 'lawka-rezerwowych',
    rank: 6,
    name: 'Ławka Pierwszego Składu',
    stage: 'Kadra Meczowa',
    minPoints: 1250,
    description: 'Trener wywołuje wasze nazwiska! Wchodzicie w końcówce meczu i robicie różnicę.',
    milestoneReward: 'Koszulka z numerem meczowym duetu'
  },
  {
    id: 'pierwszy-sklad',
    rank: 7,
    name: 'Pierwszy Skład — Skrzydłowy',
    stage: 'Wyjściowa Jedenastka',
    minPoints: 1700,
    description: 'Stałe miejsce w wyjściowej jedenastce! Świetna forma, zdrowe nawyki i radość ze sportu.',
    milestoneReward: 'Cztery złote gwiazdki i opaska lidera skrzydła'
  },
  {
    id: 'gwiazda-camp-nou',
    rank: 8,
    name: 'Gwiazda Camp Nou',
    stage: 'Szczyt Drabinki',
    minPoints: 2300,
    description: 'Pełny stadion bije brawo! Tata i Janek stworzyli mistrzowski zespół w swoim domu.',
    milestoneReward: 'Pięć złotych gwiazdek i tytuł Legendy Domowej Murawy'
  }
];

export const DEFAULT_WEEK_PLAN: WeekDayPlan[] = [
  {
    id: 'pon',
    shortName: 'Pon',
    fullName: 'Poniedziałek',
    type: 'misja',
    title: 'Misja: Skrzydłowy w salonie',
    description: '17 minut zwinności, cichego slalomu z poduszkami i wspólnej deski.',
    suggestedMissionId: 'skrzydlowy-w-salonie',
    bonusPoints: 30
  },
  {
    id: 'wt',
    shortName: 'Wt',
    fullName: 'Wtorek',
    type: 'regeneracja',
    title: 'Dzień lekki: Spacer i nawodnienie',
    description: '20–30 minut spokojnego spaceru lub luźnego kopania piłki na dworze. Regeneracja mięśni.',
    bonusPoints: 20
  },
  {
    id: 'sr',
    shortName: 'Śr',
    fullName: 'Środa',
    type: 'misja',
    title: 'Misja: Tiki-Taka z poduszkami',
    description: '16 minut reakcji, pompek przy krześle i mocnego brzucha w parach.',
    suggestedMissionId: 'tiki-taka-z-poduszkami',
    bonusPoints: 30
  },
  {
    id: 'czw',
    shortName: 'Czw',
    fullName: 'Czwartek',
    type: 'regeneracja',
    title: 'Dzień lekki: Rozciąganie i luz',
    description: '8–10 minut spokojnego rozciągania pleców i nóg na dywanie. Zero pośpiechu.',
    bonusPoints: 20
  },
  {
    id: 'pt',
    shortName: 'Pt',
    fullName: 'Piątek',
    type: 'misja',
    title: 'Misja: Twierdza Obrońcy',
    description: '18 minut siły nóg, krzesełka przy ścianie i ćwiczeń na zdrowe plecy.',
    suggestedMissionId: 'twierdza-obroncy',
    bonusPoints: 30
  },
  {
    id: 'sob',
    shortName: 'Sob',
    fullName: 'Sobota',
    type: 'misja',
    title: 'Misja: Drybling Młodej Gwiazdy',
    description: '16 minut zabawy z piłką, zwodów barkiem i wspólnych podań przez bramkę z poduszek.',
    suggestedMissionId: 'drybling-mlodej-gwiazdy',
    bonusPoints: 30
  },
  {
    id: 'ndz',
    shortName: 'Ndz',
    fullName: 'Niedziela',
    type: 'regeneracja',
    title: 'Dzień wolny: Regeneracja drużyny',
    description: 'Pełny odpoczynek, rodzinny spacer albo mecz w parku bez presji. Zbieramy siły na nowy tydzień!',
    bonusPoints: 20
  }
];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'pierwszy-gwizdek',
    title: 'Pierwszy Gwizdek',
    description: 'Ukończcie swoją pierwszą wspólną misję dnia.',
    category: 'misje',
    pointsBonus: 25,
    requirementLabel: '1 ukończona misja',
    iconKey: 'whistle'
  },
  {
    id: 'cichy-sasiad',
    title: 'Cichy Trening Mistrzów',
    description: 'Trening wykonany bez tupania i głośnych podskoków — sąsiedzi dziękują!',
    category: 'styl',
    pointsBonus: 25,
    requirementLabel: '2 ukończone misje',
    iconKey: 'shield'
  },
  {
    id: 'seria-3-dni',
    title: 'Hat-trick Regularności',
    description: 'Utrzymajcie serię 3 dni aktywności lub 3 ukończone misje z rzędu.',
    category: 'seria',
    pointsBonus: 40,
    requirementLabel: 'Seria 3 dni',
    iconKey: 'flame'
  },
  {
    id: 'mistrz-nawodnienia',
    title: 'Bidon na Murawie',
    description: 'Odznaczcie w ciągu dnia co najmniej 4 zdrowe nawyki żywieniowe i nawodnienia.',
    category: 'styl',
    pointsBonus: 30,
    requirementLabel: '4 nawyki żywieniowe w 1 dniu',
    iconKey: 'droplet'
  },
  {
    id: 'zgrany-duet',
    title: 'Zgrany Duet',
    description: 'Zapiszcie pierwszy wpis postępów u Mateusza oraz pierwszy wynik sprawnościowy Janka.',
    category: 'zespol',
    pointsBonus: 35,
    requirementLabel: 'Wpis Taty + wpis Janka w Postępach',
    iconKey: 'heart'
  },
  {
    id: 'piec-misji',
    title: 'Piątka z La Masii',
    description: 'Zaliczone 5 pełnych misji treningowych w salonie.',
    category: 'misje',
    pointsBonus: 60,
    requirementLabel: '5 ukończonych misji',
    iconKey: 'star'
  },
  {
    id: 'pelny-tydzien',
    title: 'Tydzień Bez Pudła',
    description: 'Odznaczcie wszystkie 4 dni misji oraz co najmniej 2 dni lekkiej regeneracji w planie tygodnia.',
    category: 'seria',
    pointsBonus: 75,
    requirementLabel: '6 z 7 dni w planie tygodnia',
    iconKey: 'calendar'
  },
  {
    id: 'odkrywca-rotacji',
    title: 'Wszechstronny Zawodnik',
    description: 'Wykonajcie co najmniej 3 różne rodzaje misji z puli treningów.',
    category: 'styl',
    pointsBonus: 50,
    requirementLabel: '3 różne misje',
    iconKey: 'target'
  },
  {
    id: 'seria-7-dni',
    title: 'Tygodniowy Ogień',
    description: 'Niesamowita seria 7 dni wspólnej konsekwencji!',
    category: 'seria',
    pointsBonus: 100,
    requirementLabel: 'Seria 7 dni',
    iconKey: 'footprints'
  },
  {
    id: 'dziesiec-misji',
    title: 'Dziesiątka na Plecach',
    description: '10 ukończonych wspólnych misji dnia — prawdziwa dyscyplina!',
    category: 'misje',
    pointsBonus: 120,
    requirementLabel: '10 ukończonych misji',
    iconKey: 'award'
  },
  {
    id: 'sprawnosc-janka',
    title: 'Młody Talent w Formie',
    description: 'Janek zapisał co najmniej 3 wyniki swojej sprawności (bez żadnej presji!).',
    category: 'zespol',
    pointsBonus: 40,
    requirementLabel: '3 wpisy sprawności Janka',
    iconKey: 'trophy'
  },
  {
    id: 'pierwszy-sklad-odznaka',
    title: 'Debiut w Pierwszym Składzie',
    description: 'Drużyna osiągnęła poziom Pierwszy Skład — Skrzydłowy (1700 pkt).',
    category: 'zespol',
    pointsBonus: 150,
    requirementLabel: '1700 punktów drużyny',
    iconKey: 'crown'
  }
];

export const NUTRITION_MATEUSZ: NutritionGuideline[] = [
  {
    id: 'm-talerz',
    title: 'Zasada mądrego talerza (bez głodówek)',
    detail:
      'Połowa talerza to warzywa, jedna czwarta to solidne źródło białka, a jedna czwarta to węglowodany złożone (kasza, ryż, ziemniaki, pełnoziarniste pieczywo). Dzięki temu jesteś syty i chudniesz stabilnie.',
    example: 'Np. pieczony filet z kurczaka lub ryba + kasza gryczana + duża porcja surówki z łyżeczką oliwy.'
  },
  {
    id: 'm-bialko',
    title: 'Białko w każdym głównym posiłku',
    detail:
      'Białko chroni mięśnie przy odchudzaniu i hamuje nagłe napady głodu wieczorem. Celuj w porcję wielkości swojej dłoni w każdym z 3–4 posiłków.',
    example: 'Jajka, twaróg, skyr naturalny, jogurt grecki light, drób, ryby, chuda wołowina, soczewica lub ciecierzyca.'
  },
  {
    id: 'm-woda',
    title: 'Woda zamiast słodkich napojów',
    detail:
      'Słodzone napoje, soki i słodzona kawa potrafią dodać 300–500 „niewidocznych” kalorii dziennie. Postaw na 2–2,5 litra wody, herbatę bez cukru i czarną kawę.',
    example: 'Trzymaj pełną butelkę wody na biurku i wypij szklankę przed każdym posiłkiem.'
  },
  {
    id: 'm-podjadanie',
    title: 'Koniec z wieczornym podjadaniem',
    detail:
      'Najczęściej podjadamy ze zmęczenia, a nie z głodu. Jeśli po kolacji kusi przekąska, sprawdź najpierw szklankę wody lub ciepłej herbaty, a słodycze nie trzymaj na widoku.',
    example: 'Gdy naprawdę jesteś głodny wieczorem: skyr z garścią borówek albo marchewka z hummusem zamiast chipsów.'
  },
  {
    id: 'm-sen',
    title: 'Sen i regularność = szybsze spalanie',
    detail:
      'Niedospanie podbija apetyt na słodkie następnego dnia. Stałe pory 3–4 posiłków ułatwiają trzymanie deficytu bez ciągłego myślenia o jedzeniu.',
    example: 'Zaplanuj kolację na 2–3 godziny przed snem, lekką i bogatą w białko.'
  }
];

export const NUTRITION_JANEK: NutritionGuideline[] = [
  {
    id: 'j-regularnosc',
    title: '4–5 regularnych posiłków dla energii i wzrostu',
    detail:
      '9-letni piłkarz rośnie i zużywa mnóstwo energii w szkole i na boisku. Regularne jedzenie co ok. 3 godziny pomaga zdrowo budować siłę i masę ciała bez nagłych spadków mocy.',
    example: 'Śniadanie w domu, drugie śniadanie do szkoły, ciepły obiad, podwieczorek po ruchu i pożywna kolacja.'
  },
  {
    id: 'j-bialko',
    title: 'Budulec dla mięśni: białko i dobre paliwo',
    detail:
      'Do zdrowego budowania masy potrzebne są zarówno białko (budulec), jak i wartościowe węglowodany (energia do gry) oraz zdrowe tłuszcze (orzechy, awokado, oliwa).',
    example: 'Owsianka na mleku z bananem i łyżeczką masła orzechowego, kanapka z jajkiem lub szynką i warzywem, makaron z sosem mięsnym lub twarogiem.'
  },
  {
    id: 'j-przekaski',
    title: 'Zdrowe przekąski po treningu (paliwo regeneracyjne)',
    detail:
      'W ciągu 30–60 minut po wspólnej misji świetnie sprawdzi się prosta przekąska łącząca owoc i białko — uzupełni energię i pomoże ciału rosnąć silnym.',
    example: 'Koktajl mleczno-bananowy, jogurt naturalny z miodem i płatkami, kanapka z masłem orzechowym, jajko na miękko z bułką.'
  },
  {
    id: 'j-bez-zmuszania',
    title: 'Złota zasada: ZERO zmuszania do jedzenia i zero ważenia',
    detail:
      'Dorosły decyduje CO i KIEDY jest na stole, ale dziecko decyduje ILE zje. Brak presji, brak karania za niedojedzenie i brak rozmów o odchudzaniu budują zdrową relację z jedzeniem na całe życie.',
    example: 'Wspólne wybieranie zdrowych dodatków (np. „Wolisz do koktajlu banana czy truskawki?”) działa znacznie lepiej niż namawianie.'
  },
  {
    id: 'j-woda',
    title: 'Woda i mleko jako napoje numer 1',
    detail:
      'Podczas treningu w domu najlepsza jest zwykła woda w ulubionym bidonie. Słodkie napoje gazowane i energetyki nie są dla młodych sportowców.',
    example: 'Woda z plasterkiem pomarańczy lub cytryny smakuje świetnie po meczu w salonie.'
  }
];

export const DAILY_NUTRITION_HABITS: DailyHabit[] = [
  { id: 'h-woda-t', person: 'mateusz', label: 'Mateusz: Wypiłem minimum 2 litry wody (bez słodkich napojów)' },
  { id: 'h-bialko-t', person: 'mateusz', label: 'Mateusz: Białko i warzywa były w głównych posiłkach' },
  { id: 'h-wieczor-t', person: 'mateusz', label: 'Mateusz: Bez wieczornego podjadania po kolacji' },
  { id: 'h-posilki-j', person: 'janek', label: 'Janek: Regularne posiłki w ciągu dnia (w swoim tempie, bez presji)' },
  { id: 'h-przekaska-j', person: 'janek', label: 'Janek: Pożywna przekąska po ruchu lub szkole (np. owoc + nabiał/kanapka)' },
  { id: 'h-bidon-r', person: 'razem', label: 'Razem: Bidony z wodą były pod ręką podczas aktywności' }
];

export const SAFETY_RULES = [
  {
    id: 's1',
    title: 'Zawsze zaczynamy od rozgrzewki',
    text: 'Każda misja rozpoczyna się od 2–3 minut spokojnej rozgrzewki stawów i mięśni. Nie pomijajcie pierwszego kroku.'
  },
  {
    id: 's2',
    title: 'Zasada STOP przy bólu',
    text: 'Lekkie zmęczenie mięśni jest normalne, ale ostry ból stawu, kręgosłupa, zawroty głowy lub kłucie oznaczają natychmiastowe przerwanie ćwiczenia.'
  },
  {
    id: 's3',
    title: '9-latek ćwiczy wyłącznie z masą ciała',
    text: 'Janek nie podnosi żadnych hantli ani ciężarów. Wzmacnia ciało przez zwinność, równowagę, pompki na podwyższeniu, deskę i zabawę z miękką piłką.'
  },
  {
    id: 's4',
    title: 'Woda i bezpieczna przestrzeń',
    text: 'Odsunąć ostre kanty stolika, postawić krzesło oparciem przy ścianie, ćwiczyć boso lub w antypoślizgowych skarpetkach i mieć pod ręką wodę.'
  }
];
