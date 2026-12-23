import { Mission } from '../types/app';

export const BUILT_IN_MISSIONS: Mission[] = [
  {
    id: 'skrzydlowy-w-salonie',
    code: 'M-01',
    title: 'Skrzydłowy w salonie',
    subtitle: 'Zwinność, kontrola ciała i kondycja bez ani jednego głośnego podskoku',
    focus: 'Kondycja Mateusza · Zwinność i równowaga Janka',
    durationMinutes: 17,
    pointsReward: 100,
    equipmentSummary: ['Poduszki (2–3 szt. jako pachołki)', 'Miękka piłka', 'Butelka z wodą'],
    coachIntro:
      'Zaczynamy od spokojnej rozgrzewki stawów. Wszystkie kroki stawiamy miękko na palcach — sąsiedzi piętro niżej nic nie usłyszą!',
    steps: [
      {
        id: 'm1-s1',
        name: 'Rozgrzewka: Marsz piłkarza i krążenia',
        phase: 'rozgrzewka',
        durationSec: 120,
        equipment: ['Podłoga / dywan'],
        quietTip: 'Stawiaj stopy cicho od palców, bez tupania piętami.',
        mateusz: {
          task: 'Żwawy marsz w miejscu z wysokim unoszeniem kolan + szerokie krążenia ramion i bioder.',
          repsOrTempo: '2 minuty płynnym tempem',
          tip: 'Trzymaj wyprostowane plecy i oddychaj równo nosem i ustami.'
        },
        janek: {
          task: 'Cichy marsz skradającego się skrzydłowego + krążenia rąk jak wiatrak (przód i tył).',
          repsOrTempo: '2 minuty spokojnej zabawy',
          tip: 'Uśmiech i luźne barki — rozgrzewamy ciało przed wyjściem na murawę!'
        }
      },
      {
        id: 'm1-s2',
        name: 'Rozgrzewka: Toczenie piłki podeszwą',
        phase: 'rozgrzewka',
        durationSec: 120,
        equipment: ['Miękka piłka'],
        quietTip: 'Miękka piłka lub zwinięta para skarpet toczy się zupełnie bezgłośnie.',
        mateusz: {
          task: 'Szybkie przetaczanie piłki podeszwą w przód i w tył ze zmianą nogi co 4 ruchy (bez podskoku).',
          repsOrTempo: '2 minuty ciągłej pracy',
          tip: 'Lekko ugnij kolana — poczujesz pracę ud i łydek.'
        },
        janek: {
          task: 'Spokojne przetaczanie piłki raz prawą, raz lewą nogą, patrząc przed siebie jak rozgrywający.',
          repsOrTempo: '2 minuty z uśmiechem',
          tip: 'Jeśli piłka ucieknie, po prostu ją dogoń — bez pośpiechu!'
        }
      },
      {
        id: 'm1-s3',
        name: 'Slalom między poduszkami',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Poduszki (3 szt.)', 'Miękka piłka'],
        quietTip: 'Szybkie krótkie kroczki w skarpetkach lub boso na dywanie — zero tupania.',
        mateusz: {
          task: 'Niski bieg krokiem dostawnym slalomem wokół 3 poduszek (co 1,5 m) z dotknięciem podłogi na nawrocie.',
          repsOrTempo: '2,5 minuty w równym tempie (15 s przerwy w połowie)',
          tip: 'Utrzymuj nisko biodra — świetnie spala kalorie i wzmacnia nogi.'
        },
        janek: {
          task: 'Drybling miękką piłką slalomem między poduszkami (podeszwa i wewnętrzna część stopy).',
          repsOrTempo: '2,5 minuty własnym tempem',
          tip: 'Zrób zwód barkiem przy ostatniej poduszce jak młody skrzydłowy!'
        }
      },
      {
        id: 'm1-s4',
        name: 'Przysiad piłkarski i podanie',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Miękka piłka'],
        quietTip: 'Ciche turlanie piłki po podłodze z ręki do ręki albo nogą po dywanie.',
        mateusz: {
          task: 'Głęboki przysiad kontrolowany (3 sekundy w dół), wstanie i celne podanie piłki do Janka.',
          repsOrTempo: '12–15 powtórzeń w serii, krótki oddech i powtórka',
          tip: 'Kolana prowadź w linii stóp, pięty przyklejone do podłogi.'
        },
        janek: {
          task: 'Półprzysiad piłkarski z rękami przed sobą, wstanie i miękkie przyjęcie podania od Taty.',
          repsOrTempo: '8–10 spokojnych powtórzeń, przerwa i druga seria',
          tip: 'Wyobraź sobie, że siadasz lekko na niewidzialnej ławce rezerwowych.'
        }
      },
      {
        id: 'm1-s5',
        name: 'Deska w duecie z przybiciem piątki',
        phase: 'trening',
        durationSec: 120,
        equipment: ['Podłoga / mata'],
        quietTip: 'Ćwiczenie statyczne w leżeniu przodem — absolutna cisza.',
        mateusz: {
          task: 'Klasyczna deska na dłoniach naprzeciwko Janka — na przemian delikatnie przybijacie sobie piątkę bez kołysania biodrami.',
          repsOrTempo: '3 rundy po 25–30 s z 15 s odpoczynku',
          tip: 'Napnij brzuch i pośladki, nie zapadaj się w lędźwiach.'
        },
        janek: {
          task: 'Deska na kolanach (lub na prostych nogach, jeśli łatwo) naprzeciwko Taty z przybijaniem piątki.',
          repsOrTempo: '3 rundy po 15–20 s z 20 s odpoczynku',
          tip: 'Wyłącznie masa ciała — gdy ręce się zmęczą, odpocznij na kolanach.'
        }
      },
      {
        id: 'm1-s6',
        name: 'Ciche wykroki w tył i równowaga',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Podłoga / mata'],
        quietTip: 'Powolny krok w tył i miękkie odłożenie stopy bez uderzania kolanem o podłogę.',
        mateusz: {
          task: 'Wykroki w tył naprzemiennie z uniesieniem kolana w górę przy powrocie.',
          repsOrTempo: 'Po 10 powtórzeń na każdą nogę, powolna kontrola',
          tip: 'Utrzymuj tułów pionowo, pilnuj równego oddechu.'
        },
        janek: {
          task: 'Pozycja bociana (stanie na jednej nodze jak przed strzałem) po 10 s na każdą nogę + lekki krok w tył.',
          repsOrTempo: 'Na zmianę lewa i prawa noga',
          tip: 'Patrz w jeden nieruchomy punkt na ścianie — łatwiej złapać równowagę.'
        }
      },
      {
        id: 'm1-s7',
        name: 'Wyciszenie: Rozciąganie po meczu i woda',
        phase: 'wyciszenie',
        durationSec: 180,
        equipment: ['Podłoga / mata', 'Butelka z wodą'],
        quietTip: 'Spokojne rozciąganie na siedząco i kilka łyków wody.',
        mateusz: {
          task: 'Rozciąganie mięśni dwugłowych, pośladków w siadzie oraz koci grzbiet w klęku podpartym.',
          repsOrTempo: '3 minuty spokojnego oddechu (wdech 4 s, wydech 6 s)',
          tip: 'Rozciągaj do lekkiego napięcia, nigdy do bólu.'
        },
        janek: {
          task: 'Siad motylka (stopy razem), skłon do wyprostowanych nóg i rozluźnienie ramion jak po wygranym meczu.',
          repsOrTempo: '3 minuty relaksu + łyk wody',
          tip: 'Świetna robota! Przybijcie sobie piątkę po końcowym gwizdku.'
        }
      }
    ]
  },
  {
    id: 'tiki-taka-z-poduszkami',
    code: 'M-02',
    title: 'Tiki-Taka z poduszkami',
    subtitle: 'Szybkie reakcje, mocny brzuch i podania w małej przestrzeni',
    focus: 'Spalanie i stabilizacja Mateusza · Koordynacja i siła core Janka',
    durationMinutes: 16,
    pointsReward: 100,
    equipmentSummary: ['Poduszki (2 szt.)', 'Miękka piłka', 'Krzesło', 'Butelka z wodą'],
    coachIntro:
      'Dzisiaj stawiamy na dokładność podań i stabilny środek ciała. Ćwiczymy cicho, płynnie i z szacunkiem dla własnego tempa.',
    steps: [
      {
        id: 'm2-s1',
        name: 'Rozgrzewka: Otwieranie bramek biodrami',
        phase: 'rozgrzewka',
        durationSec: 150,
        equipment: ['Podłoga / dywan'],
        quietTip: 'Kroki w miejscu na miękkich kolanach, bez podskakiwania.',
        mateusz: {
          task: 'Marsz w miejscu przeplatany „otwieraniem i zamykaniem bramek” (krążenia kolana na zewnątrz i do wewnątrz) + wymachy ramion.',
          repsOrTempo: '2,5 minuty płynnie',
          tip: 'Poczuj, jak biodra stają się coraz luźniejsze.'
        },
        janek: {
          task: 'Przekładanie kolana nad niewidzialną poduszką w przód i w tył + krążenia kostek i nadgarstków.',
          repsOrTempo: '2,5 minuty bez pośpiechu',
          tip: 'Trzymaj równowagę, możesz delikatnie oprzeć dłoń o krzesło.'
        }
      },
      {
        id: 'm2-s2',
        name: 'Pompki przy krześle w parach',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Stabilne krzesło przy ścianie'],
        quietTip: 'Postaw krzesło oparciem przy ścianie lub kanapie, żeby nie przesuwało się po podłodze.',
        mateusz: {
          task: 'Pompki klasyczne na podłodze (lub wolne pompki z pauzą 2 s na dole).',
          repsOrTempo: '3 serie po 8–12 powtórzeń (przerwa 25 s)',
          tip: 'Łokcie prowadź pod kątem ~45 stopni, nie rozstawiaj ich szeroko.'
        },
        janek: {
          task: 'Pompki z dłońmi opartymi wysoko na siedzisku stabilnego krzesła (lub o ścianę).',
          repsOrTempo: '3 serie po 6–8 powtórzeń (przerwa 25 s)',
          tip: 'Ciało proste jak struna — tylko własna masa ciała, zero ciężarów!'
        }
      },
      {
        id: 'm2-s3',
        name: 'Tiki-Taka z podaniem w siadzie',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Miękka piłka', 'Podłoga / mata'],
        quietTip: 'Siedzicie naprzeciwko siebie w lekkim odchyleniu i podajecie piłkę z rąk do rąk.',
        mateusz: {
          task: 'Siad równoważny (stopy lekko nad podłogą lub pięty na macie), skręt tułowia i podanie piłki do Janka.',
          repsOrTempo: '3 rundy po 35 s pracy / 15 s odpoczynku',
          tip: 'Im wolniejszy skręt, tym lepiej pracuje brzuch.'
        },
        janek: {
          task: 'Siad z piętami stabilnie na podłodze, złapanie piłki oburącz, dotknięcie poduszki obok biodra i oddanie do Taty.',
          repsOrTempo: '3 rundy po 30 s pracy / 20 s odpoczynku',
          tip: 'Plecy proste — patrz na piłkę jak bramkarz na rzucie karnym.'
        }
      },
      {
        id: 'm2-s4',
        name: 'Dotknij poduszki na komendę',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Poduszki (2 szt. po bokach)'],
        quietTip: 'Szybkie ciche przejścia krokiem odstawno-dostawnym bez podskoków.',
        mateusz: {
          task: 'Pozycja półprzysiadu pośrodku; na hasło Janka („Lewa!” / „Prawa!”) cichy krok boczny i dotknięcie poduszki.',
          repsOrTempo: '60 s Tata reaguje, potem 60 s zamiana ról (+ 30 s przerwy)',
          tip: 'Świetny trening tętna bez hałasu — pracują nogi i głowa!'
        },
        janek: {
          task: 'Najpierw jesteś trenerem i wołasz „Lewa / Prawa!”, a potem sam szybko i cicho dotykasz poduszek na komendę Taty.',
          repsOrTempo: '60 s jako trener, 60 s jako zawodnik',
          tip: 'Krótkie, sprężyste kroki jak na małym boisku treningowym.'
        }
      },
      {
        id: 'm2-s5',
        name: 'Mostek biodrowy obrońcy',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Podłoga / mata', 'Miękka piłka między kolanami'],
        quietTip: 'Leżenie na plecach — w pełni ciche, bezpieczne dla stawów i kręgosłupa.',
        mateusz: {
          task: 'Unoszenie bioder w górę z lekkim ściśnięciem miękkiej piłki między kolanami (pauza 2 s na górze).',
          repsOrTempo: '3 serie po 12–15 powtórzeń',
          tip: 'Wypychaj biodra przez pięty, poczujesz mocną pracę pośladków.'
        },
        janek: {
          task: 'Unoszenie bioder w górę („robimy tunel dla piłki”) z przytrzymaniem 2 sekundy na górze.',
          repsOrTempo: '3 serie po 8–10 powtórzeń',
          tip: 'Brzuch napięty, stopy spokojnie oparte całą podeszwą o podłogę.'
        }
      },
      {
        id: 'm2-s6',
        name: 'Wyciszenie: Oddech i rozciąganie nóg',
        phase: 'wyciszenie',
        durationSec: 180,
        equipment: ['Podłoga / mata', 'Butelka z wodą'],
        quietTip: 'Spokojne leżenie na plecach i przyciąganie kolan do klatki.',
        mateusz: {
          task: 'Przyciąganie kolan do piersi, skręt kolan na boki w leżeniu oraz rozciąganie łydek przy ścianie.',
          repsOrTempo: '3 minuty wyciszenia',
          tip: 'Wypij kilka dużych łyków wody po treningu.'
        },
        janek: {
          task: 'Kołyska na macie (delikatne przytulenie kolan), pozycja dziecka i spokojny głęboki oddech.',
          repsOrTempo: '3 minuty relaksu',
          tip: 'Pamiętaj o wodzie i krótkim rozluźnieniu rąk.'
        }
      }
    ]
  },
  {
    id: 'twierdza-obroncy',
    code: 'M-03',
    title: 'Twierdza Obrońcy',
    subtitle: 'Siła nóg, pleców i stabilność z użyciem krzesła i butelek z wodą',
    focus: 'Siła funkcjonalna Mateusza · Zdrowa postawa i sprawność Janka',
    durationMinutes: 18,
    pointsReward: 110,
    equipmentSummary: ['Stabilne krzesło', 'Butelki z wodą (tylko jako znaczniki lub lekki opór dla Taty)', 'Podłoga / mata'],
    coachIntro:
      'Uwaga na zasady bezpieczeństwa: butelki z wodą służą jako pachołki dla Janka (Janek ćwiczy wyłącznie z masą własnego ciała), a Mateusz może użyć ich jako lekkiego obciążenia przy wznosach ramion.',
    steps: [
      {
        id: 'm3-s1',
        name: 'Rozgrzewka: Obudzenie całego ciała',
        phase: 'rozgrzewka',
        durationSec: 180,
        equipment: ['Podłoga / mata'],
        quietTip: 'Spokojny marsz, krążenia bioder, barków i delikatne skłony bez tupania.',
        mateusz: {
          task: 'Marsz z naprzemiennym unoszeniem kolan i dotknięciem łokciem przeciwnego kolana + 10 wolnych półprzysiadów.',
          repsOrTempo: '3 minuty płynnej rozgrzewki',
          tip: 'Rozgrzewaj stawy stopniowo, szczególnie barki i kolana.'
        },
        janek: {
          task: 'Cichy marsz piłkarza, dotykanie kolan dłońmi na krzyż i „sięganie po górną piłkę” w górę na palcach.',
          repsOrTempo: '3 minuty lekkiego ruchu',
          tip: 'Wyciągaj się wysoko jak bramkarz łapiący dośrodkowanie!'
        }
      },
      {
        id: 'm3-s2',
        name: 'Krzesełko przy ścianie',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Wolny kawałek ściany'],
        quietTip: 'Ćwiczenie izometryczne w pełnej ciszy — idealne nawet późnym popołudniem.',
        mateusz: {
          task: 'Przysiad oparty plecami o ścianę (kąt w kolanach ok. 90°).',
          repsOrTempo: '3 rundy po 35 s / 15 s odpoczynku',
          tip: 'Nie opieraj dłoni o uda — trzymaj ręce skrzyżowane na piersi lub przed sobą.'
        },
        janek: {
          task: 'Łagodniejsze krzesełko przy ścianie (kolana ugięte lżej, ok. 115–120°) obok Taty.',
          repsOrTempo: '3 rundy po 20 s / 30 s odpoczynku',
          tip: 'Gdy poczujesz zmęczenie w nogach, spokojnie wstań — bez wyścigu na ból!'
        }
      },
      {
        id: 'm3-s3',
        name: 'Superbohater na macie (plecy i postawa)',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Podłoga / mata'],
        quietTip: 'Leżenie na brzuchu — ciche i fantastyczne na zdrowy kręgosłup.',
        mateusz: {
          task: 'W leżeniu na brzuchu jednoczesne uniesienie klatki piersiowej i ramion w literę „W” ze ściągnięciem łopatek.',
          repsOrTempo: '3 serie po 12 wolnych powtórzeń (2 s u góry)',
          tip: 'Patrz w podłogę, nie zadzieraj głowy do góry.'
        },
        janek: {
          task: '„Pływanie żabką na trawie” lub unoszenie na przemian prawej ręki i lewej nogi w leżeniu na brzuchu.',
          repsOrTempo: '3 serie po 8 spokojnych powtórzeń',
          tip: 'Powoli i dokładnie — wzmacniamy plecy młodego sportowca.'
        }
      },
      {
        id: 'm3-s4',
        name: 'Wchodzenie i stabilizacja przy krześle',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Stabilne krzesło', 'Butelki z wodą jako pachołki'],
        quietTip: 'Stawiaj stopę miękko i bez szurania nogami krzesła.',
        mateusz: {
          task: 'Przysiad bułgarski z tylną stopą na krześle LUB kontrolowane przysiady z lekkimi butelkami wody w dłoniach (unoszenie ramion w przód).',
          repsOrTempo: 'Po 10 powtórzeń na każdą stronę (2 serie)',
          tip: 'Kontroluj ruch w dół, nie opadaj gwałtownie.'
        },
        janek: {
          task: 'Wspinanie na palce stojąc (wspięcia na łydki) z rękami opartymi o oparcie krzesła + omijanie 2 butelek krokiem bocznym.',
          repsOrTempo: '2 serie po 12 wspięć + cichy slalom',
          tip: 'Janek NIE podnosi butelek jako ciężarków — służą wyłącznie jako pachołki!'
        }
      },
      {
        id: 'm3-s5',
        name: 'Cichy wspinacz w podporze',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Podłoga / mata'],
        quietTip: 'Powolne przyciąganie kolan do klatki bez biegu w miejscu — całkowicie bezgłośne.',
        mateusz: {
          task: 'Powolny „mountain climber” w podporze przodem — kolano do przeciwnego łokcia z pauzą 1 s.',
          repsOrTempo: '3 rundy po 35 s / 15 s odpoczynku',
          tip: 'Biodra trzymaj nisko w jednej linii z barkami.'
        },
        janek: {
          task: 'Podpór przodem na dłoniach (lub z dłońmi na siedzisku krzesła) i powolne przyciąganie kolana w przód jak skradający się kot.',
          repsOrTempo: '3 rundy po 20 s / 30 s odpoczynku',
          tip: 'Liczy się cichy, kontrolowany ruch, nie szybkość.'
        }
      },
      {
        id: 'm3-s6',
        name: 'Wyciszenie: Rozciąganie pleców i barków',
        phase: 'wyciszenie',
        durationSec: 180,
        equipment: ['Podłoga / mata', 'Butelka z wodą'],
        quietTip: 'Spokojne ruchy na macie i uzupełnienie płynów.',
        mateusz: {
          task: 'Pozycja dziecka z sięganiem dłońmi daleko w przód, otwieranie klatki przy ścianie, rozciąganie czworogłowych.',
          repsOrTempo: '3 minuty pełnego luzu',
          tip: 'Świetna robota dla pleców i nóg.'
        },
        janek: {
          task: 'Koci grzbiet (kociak zły / kociak wesoły), rozciąganie ramion nad głową i kilka łyków wody.',
          repsOrTempo: '3 minuty spokojnego wyciszenia',
          tip: 'Twierdza obroniona! Gotowi na piątkę po meczu.'
        }
      }
    ]
  },
  {
    id: 'drybling-mlodej-gwiazdy',
    code: 'M-04',
    title: 'Drybling Młodej Gwiazdy',
    subtitle: 'Lekkość na stopach, zwody barkiem i rytm bez podskakiwania',
    focus: 'Praca nóg i cardio Mateusza · Czucie piłki i zabawa Janka',
    durationMinutes: 16,
    pointsReward: 100,
    equipmentSummary: ['Miękka piłka', 'Poduszki (3 szt.)', 'Butelka z wodą'],
    coachIntro:
      'Inspirujemy się polotem młodych skrzydłowych: lekka stopa, szybka głowa i radość z gry. Wszystkie ćwiczenia w trybie cichym!',
    steps: [
      {
        id: 'm4-s1',
        name: 'Rozgrzewka: Rytm stóp i krążenia',
        phase: 'rozgrzewka',
        durationSec: 150,
        equipment: ['Miękka piłka'],
        quietTip: 'Lekkie dotknięcia piłki podeszwą — bez podskoku, na ugiętych kolanach.',
        mateusz: {
          task: 'Ciche naprzemienne stawianie podeszwy na piłce w rytmicznym tempie (marszowo, bez skakania) + krążenia ramion.',
          repsOrTempo: '2,5 minuty z narastającym rytmem',
          tip: 'Utrzymuj lekką sprężystość w kolanach.'
        },
        janek: {
          task: 'Powolne „głaskanie” piłki podeszwą na zmianę prawą i lewą stopą + koła biodrami.',
          repsOrTempo: '2,5 minuty spokojnie',
          tip: 'Spróbuj policzyć, ile razy dotkniesz piłki bez jej odtoczenia!'
        }
      },
      {
        id: 'm4-s2',
        name: 'Zwód barkiem przy poduszce',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Poduszki (2 szt.)', 'Miękka piłka'],
        quietTip: 'Płynne przeniesienie ciężaru ciała z nogi na nogę, bez tupnięcia.',
        mateusz: {
          task: 'Niski wypad boczny w lewo i w prawo wokół poduszki (aktywne uda i pośladki), powrót do środka.',
          repsOrTempo: '3 rundy po 35 s / 15 s przerwy',
          tip: 'Trzymaj ciężar na pięcie nogi wykrocznej.'
        },
        janek: {
          task: 'Przetoczenie piłki podeszwą w bok, udany zwód barkiem wokół poduszki i zatrzymanie piłki stopą.',
          repsOrTempo: '3 rundy po 30 s / 20 s przerwy',
          tip: 'Raz zwód w lewo, raz w prawo — rozwijamy obie nogi!'
        }
      },
      {
        id: 'm4-s3',
        name: 'Marsz niedźwiedzia w zwolnionym tempie',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Podłoga / dywan'],
        quietTip: 'Dłonie i palce stóp miękko dotykają dywanu — zero hałasu.',
        mateusz: {
          task: 'Uniesienie kolan 3 cm nad podłogę w klęku podpartym + 3 ciche kroki w przód i 3 w tył.',
          repsOrTempo: '3 rundy po 30 s / 20 s odpoczynku',
          tip: 'Wyobraź sobie, że masz kubek wody na plecach — nie rozlej go!'
        },
        janek: {
          task: 'Ciche przejście niedźwiedzia od jednej poduszki do drugiej (2 metry) i powrót na czworakach.',
          repsOrTempo: '3 rundy po 20 s / 30 s odpoczynku',
          tip: 'Świetne ćwiczenie z masą własnego ciała na ramiona i brzuch!'
        }
      },
      {
        id: 'm4-s4',
        name: 'Celne podanie między poduszkami',
        phase: 'trening',
        durationSec: 180,
        equipment: ['Poduszki (2 szt. jako bramka)', 'Miękka piłka'],
        quietTip: 'Turlanie miękkiej piłki po podłodze przez bramkę z poduszek.',
        mateusz: {
          task: 'Przed każdym podaniem 1 przysiad; podanie wewnętrzną częścią stopy między poduszkami do Janka.',
          repsOrTempo: '3 minuty wspólnej gry',
          tip: 'Podawaj raz prawą, raz lewą nogą.'
        },
        janek: {
          task: 'Przyjęcie piłki podeszwą, obrót o 360° z piłką i celne podanie przez bramkę z poduszek do Taty.',
          repsOrTempo: '3 minuty wspólnej gry',
          tip: 'Policzcie razem, ile celnych podań z rzędu uda się zrobić!'
        }
      },
      {
        id: 'm4-s5',
        name: 'Deska boczna i gwiazda równowagi',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Podłoga / mata'],
        quietTip: 'Statyczne trzymanie pozycji — w pełni bezgłośne.',
        mateusz: {
          task: 'Deska boczna na przedramieniu (po 25 s na stronę, 2 rundy).',
          repsOrTempo: '2 rundy na lewy i prawy bok',
          tip: 'Biodra wysoko w linii z barkiem i stopami.'
        },
        janek: {
          task: 'Deska boczna z ugiętymi kolanami (15 s na stronę) lub stanie w pozycji „jaskółki” przez 10 s na każdą nogę.',
          repsOrTempo: '2 rundy na każdą stronę',
          tip: 'Jeśli czujesz zmęczenie, zrób krótką przerwę i uśmiechnij się!'
        }
      },
      {
        id: 'm4-s6',
        name: 'Wyciszenie: Rozluźnienie po dryblingu',
        phase: 'wyciszenie',
        durationSec: 180,
        equipment: ['Podłoga / mata', 'Butelka z wodą'],
        quietTip: 'Spokojny siad, głębokie wydechy i nawodnienie.',
        mateusz: {
          task: 'Rozciąganie łydek, zginaczy bioder (w klęku jednonóż) i spokojne krążenia szyi.',
          repsOrTempo: '3 minuty wyciszenia',
          tip: 'Zadbaj o szklankę wody po zakończonej sesji.'
        },
        janek: {
          task: 'Siad po turecku, głębokie „dmuchanie balonika” (wdech nosem, długi wydech ustami) i rozciągnięcie nóg.',
          repsOrTempo: '3 minuty relaksu',
          tip: 'Znakomity drybling dzisiaj — kolejny krok bliżej pierwszego składu!'
        }
      }
    ]
  },
  {
    id: 'kondycja-na-90-minute',
    code: 'M-05',
    title: 'Kondycja na 90. minutę',
    subtitle: 'Cichy trening krążeniowy dla Taty i zabawa ruchowa dla Janka',
    focus: 'Spalanie kalorii i wydolność Mateusza · Wytrzymałość zabawowa Janka',
    durationMinutes: 19,
    pointsReward: 120,
    equipmentSummary: ['Poduszki (2 szt.)', 'Krzesło', 'Podłoga / mata', 'Butelka z wodą'],
    coachIntro:
      'Budujemy płuca na pełny mecz bez ani jednego głośnego skoku. Gdy tętno rośnie, oddychaj spokojnie i pamiętaj o przerwie na łyk wody!',
    steps: [
      {
        id: 'm5-s1',
        name: 'Rozgrzewka: Cichy bieg bokserski i mobilizacja',
        phase: 'rozgrzewka',
        durationSec: 180,
        equipment: ['Podłoga / dywan'],
        quietTip: 'Przenoszenie ciężaru z nogi na nogę bez odrywania palców od podłogi.',
        mateusz: {
          task: 'Szybki cichy marsz z pracą rąk, dotknięcia piętą z przodu oraz krążenia tułowia i ramion.',
          repsOrTempo: '3 minuty płynnej rozgrzewki',
          tip: 'Stopniowo podnoś temperaturę ciała.'
        },
        janek: {
          task: 'Cichy marsz piłkarza, dotykanie piętami dłoni za plecami (bez skakania) i rozgrzewka barków.',
          repsOrTempo: '3 minuty w rytmie',
          tip: 'Wszystkie stawy gotowe do gry!'
        }
      },
      {
        id: 'm5-s2',
        name: 'Ciche pajacyki w kroku (Step Jacks)',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Podłoga / dywan'],
        quietTip: 'Zamiast podskakiwać, wystawiasz na zmianę prawą i lewą stopę w bok — 100% cicho!',
        mateusz: {
          task: 'Dynamiczne kroki boczne z unoszeniem ramion wysoko nad głowę — szybkie, ale miękkie tempo.',
          repsOrTempo: '3 rundy po 40 s pracy / 10 s oddechu',
          tip: 'Świetnie podnosi tętno i oszczędza stawy kolanowe oraz sąsiadów.'
        },
        janek: {
          task: 'Rytmiczne kroki w bok z klaśnięciem nad głową w duecie z Tatą (możecie klaskać razem do rytmu).',
          repsOrTempo: '3 rundy po 30 s pracy / 20 s oddechu',
          tip: 'Leciutko na palcach — cicho jak ninja na boisku!'
        }
      },
      {
        id: 'm5-s3',
        name: 'Przysiad z dotknięciem krzesła',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Stabilne krzesło'],
        quietTip: 'Delikatne muśnięcie siedziska i płynne wstanie.',
        mateusz: {
          task: 'Przysiad do lekkiego dotknięcia krzesła (bez siadania), szybkie wstanie i wspięcie na palce.',
          repsOrTempo: '3 serie po 15 powtórzeń',
          tip: 'Utrzymuj kolana stabilnie, nie uciekaj nimi do środka.'
        },
        janek: {
          task: 'Usiądź miękko na krześle i wstań bez pomagania sobie rękami — równo i pewnie.',
          repsOrTempo: '3 serie po 8–10 powtórzeń',
          tip: 'Wyciągnij ręce przed siebie dla równowagi.'
        }
      },
      {
        id: 'm5-s4',
        name: 'Cichy „Burpee” bez skoku vs Gąsienica',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Podłoga / mata'],
        quietTip: 'Wychodzenie rękami po podłodze i powrót krokiem — zero skoków i hałasu.',
        mateusz: {
          task: 'Cichy pół-burpee: skłon, dłonie na matę, spokojne odejście stopami do deski, powrót stopami i wyprost z sięgnięciem rąk w górę.',
          repsOrTempo: '3 rundy po 35 s / 15 s przerwy',
          tip: 'Płynne tempo daje mocny efekt kondycyjny bez żadnego łomotu.'
        },
        janek: {
          task: '„Gąsienica”: skłon, przejście dłońmi w przód do podpórki (jak deska), chwila przerwy i powrót dłońmi do stóp.',
          repsOrTempo: '3 rundy po 4–5 powtórzeń z przerwami',
          tip: 'Powoli jak gąsienica na liściu — super ćwiczenie dla całego ciała!'
        }
      },
      {
        id: 'm5-s5',
        name: 'Płaski brzuch: Martwy robak (Dead Bug)',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Podłoga / mata'],
        quietTip: 'Leżenie na plecach — pełna cisza i bezpieczeństwo dla dolnych pleców.',
        mateusz: {
          task: 'W leżeniu na plecach z kolanami w górze (90°): powolne prostowanie przeciwnej ręki i nogi tuż nad podłogą, plecy przyklejone do maty.',
          repsOrTempo: '3 serie po 10 powtórzeń (po 5 na stronę)',
          tip: 'Jeśli dolne plecy odrywają się od maty, opuszczaj nogę wyżej.'
        },
        janek: {
          task: 'Leżenie na plecach „śmieszny żuczek”: machanie powoli raz prawą ręką i lewą nogą, raz odwrotnie, trzymając brzuch napięty.',
          repsOrTempo: '3 serie po 6–8 spokojnych ruchów',
          tip: 'Nie spiesz się — trudniej znaczy wolniej i dokładniej!'
        }
      },
      {
        id: 'm5-s6',
        name: 'Przerwa na wodę + Ćwiczenie równowagi',
        phase: 'trening',
        durationSec: 120,
        equipment: ['Butelka z wodą', 'Poduszka'],
        quietTip: 'Chwila na nawodnienie i ciche stanie na złożonej poduszce.',
        mateusz: {
          task: 'Łyk wody, a potem 30 s stania na jednej nodze na poduszce (lewa i prawa) ze stabilnym tułowiem.',
          repsOrTempo: 'Po 30 s na każdą nogę',
          tip: 'Wzmacnia staw skokowy i chroni przed kontuzjami.'
        },
        janek: {
          task: 'Łyk wody, a potem zabawa „surfer na poduszce” — stań na poduszce obunóż (lub na jednej nodze) i utrzymaj równowagę.',
          repsOrTempo: 'Po 20 s z uśmiechem',
          tip: 'Rozłóż ręce jak skrzydła samolotu!'
        }
      },
      {
        id: 'm5-s7',
        name: 'Wyciszenie: Pełny spokój po 90 minutach',
        phase: 'wyciszenie',
        durationSec: 240,
        equipment: ['Podłoga / mata', 'Butelka z wodą'],
        quietTip: 'Dłuższe, przyjemne rozciąganie i uspokojenie tętna.',
        mateusz: {
          task: 'Rozciąganie tylnej taśmy nóg, pośladków (pozycja czwórki na plecach), klatki piersiowej i głębokie oddychanie przeponowe.',
          repsOrTempo: '4 minuty regeneracji',
          tip: 'Poczuj, jak tętno spokojnie wraca do normy.'
        },
        janek: {
          task: 'Rozciąganie motylka, wyciągnięcie całego ciała na podłodze jak długa strzała i spokojne oddychanie brzuchem.',
          repsOrTempo: '4 minuty relaksu + woda',
          tip: 'Kapitalna kondycja! Zasłużona przerwa.'
        }
      }
    ]
  },
  {
    id: 'pilkarska-rownowaga-i-core',
    code: 'M-06',
    title: 'Piłkarska Równowaga i Core',
    subtitle: 'Precyzja, stabilny tułów i kontrola ciała w stylu pomocnika',
    focus: 'Spalanie i mocny core Mateusza · Równowaga i zwinność Janka',
    durationMinutes: 17,
    pointsReward: 105,
    equipmentSummary: ['Miękka piłka', 'Poduszki (2 szt.)', 'Podłoga / mata', 'Butelka z wodą'],
    coachIntro:
      'Najlepsi pomocnicy nie przewracają się w pojedynkach, bo mają mocny środek ciała i świetną równowagę. Ćwiczymy cicho i dokładnie!',
    steps: [
      {
        id: 'm6-s1',
        name: 'Rozgrzewka: Krążenia i przenoszenie piłki',
        phase: 'rozgrzewka',
        durationSec: 150,
        equipment: ['Miękka piłka'],
        quietTip: 'Płynne ruchy w staniu, zero skoków.',
        mateusz: {
          task: 'Przekładanie piłki wokół pasa i wokół kolan w ósemkę (w lekkim półprzysiadzie) + marsz w miejscu.',
          repsOrTempo: '2,5 minuty płynnie',
          tip: 'Patrz przed siebie, nie pochylaj pleców w koci grzbiet.'
        },
        janek: {
          task: 'Przekładanie miękkiej piłki dookoła brzucha (w prawo i w lewo) oraz między kolanami jak na rozgrzewce w akademii.',
          repsOrTempo: '2,5 minuty zabawy',
          tip: 'Spróbuj zmienić kierunek po każdych 5 kółkach!'
        }
      },
      {
        id: 'm6-s2',
        name: 'Ptak-Pies (Bird-Dog) w klęku',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Podłoga / mata'],
        quietTip: 'Klęk podparty na macie — idealnie ciche i bezpieczne ćwiczenie.',
        mateusz: {
          task: 'Wyciąganie przeciwnej ręki i nogi w linii tułowia z pauzą 2 s i lekkim spięciem brzucha.',
          repsOrTempo: '3 serie po 10 powtórzeń naprzemiennie',
          tip: 'Nie unoś nogi zbyt wysoko, trzymaj biodra równolegle do podłogi.'
        },
        janek: {
          task: 'W klęku podpartym wyciąganie ręki w przód i przeciwnej nogi w tył („super-równowaga”).',
          repsOrTempo: '3 serie po 6–8 powtórzeń',
          tip: 'Wyobraź sobie, że na plecach siedzi maskotka i nie może spaść!'
        }
      },
      {
        id: 'm6-s3',
        name: 'Przysiad sumo i podanie górą / dołem',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Miękka piłka'],
        quietTip: 'Stańcie plecami do siebie (lub przodem w parach) i cicho przekazujcie piłkę.',
        mateusz: {
          task: 'Szeroki przysiad sumo, a przy wyjściu w górę przekazanie piłki nad głową do Janka (potem dołem między nogami).',
          repsOrTempo: '3 rundy po 35 s / 15 s przerwy',
          tip: 'Stopy lekko na zewnątrz, plecy cały czas wyprostowane.'
        },
        janek: {
          task: 'Łagodny szeroki przysiad i szybkie odebranie piłki od Taty górą, a potem oddanie dołem.',
          repsOrTempo: '3 rundy po 30 s / 20 s przerwy',
          tip: 'Zgrany duet! Uważajcie, żeby nie zderzyć się głowami.'
        }
      },
      {
        id: 'm6-s4',
        name: 'Przesuwanie poduszki w desce',
        phase: 'trening',
        durationSec: 150,
        equipment: ['Poduszka (1 szt.)', 'Podłoga / mata'],
        quietTip: 'Ciche przesuwanie miękkiej poduszki po dywanie lub panelach.',
        mateusz: {
          task: 'W wysokiej desce przekładanie poduszki raz pod prawą, raz pod lewą pachą z minimalnym ruchem bioder.',
          repsOrTempo: '3 rundy po 30 s / 20 s odpoczynku',
          tip: 'Rozstaw stopy nieco szerzej — będzie łatwiej utrzymać stabilność.'
        },
        janek: {
          task: 'W desce na kolanach (lub w klęku podpartym) przekładanie poduszki z lewej na prawą stronę przed sobą.',
          repsOrTempo: '3 rundy po 20 s / 30 s odpoczynku',
          tip: 'Rób to spokojnie, licząc do 10.'
        }
      },
      {
        id: 'm6-s5',
        name: 'Wykroki boczne i zatrzymanie piłki',
        phase: 'trening',
        durationSec: 180,
        equipment: ['Poduszki (2 szt.)', 'Miękka piłka'],
        quietTip: 'Miękki krok w bok i zatrzymanie piłki bez szurania.',
        mateusz: {
          task: 'Kontrolowane wykroki boczne z sięgnięciem ręką do przeciwnej stopy (lewa i prawa strona).',
          repsOrTempo: '3 serie po 10 powtórzeń',
          tip: 'Noga prosta pozostaje rozciągnięta, biodra cofnięte jak przy siadaniu.'
        },
        janek: {
          task: 'Krok w bok do poduszki, przytrzymanie piłki podeszwą przez 3 sekundy i powrót do środka.',
          repsOrTempo: '3 serie po 8 powtórzeń',
          tip: 'Świetna kontrola i balans ciała!'
        }
      },
      {
        id: 'm6-s6',
        name: 'Wyciszenie: Rozciąganie całego ciała',
        phase: 'wyciszenie',
        durationSec: 210,
        equipment: ['Podłoga / mata', 'Butelka z wodą'],
        quietTip: 'Spokojna regeneracja w ciszy i woda.',
        mateusz: {
          task: 'Skręty kręgosłupa w leżeniu, rozciąganie pachwin i mięśni dwugłowych + spokojne wydechy.',
          repsOrTempo: '3,5 minuty wyciszenia',
          tip: 'Regularność wygrywa każdy mecz — świetna robota!'
        },
        janek: {
          task: 'Rozciąganie jak „długi kot” na podłodze, rozluźnienie łydek i kilka łyków wody z bidonu.',
          repsOrTempo: '3,5 minuty relaksu',
          tip: 'Brawo Janek i Tata — zgrany środek pola!'
        }
      }
    ]
  }
];
