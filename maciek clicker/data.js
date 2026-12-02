// Dane gry Maciek Clicker — Kamikaze K1 Plus Tokyo Drift
window.GAME_DATA = {
  storyChapters: [
    {
      id: 1,
      title: 'Rozdział 1: Garażowe początki',
      reqTotal: 0,
      speech: 'Dobra, odpalamy garaż! Kamikaze K1 Plus stoi gotowa, czas na pierwszy tuning!'
    },
    {
      id: 2,
      title: 'Rozdział 2: Pierwszy lut i zestaw z Maka',
      reqTotal: 500,
      speech: 'Ale te styki teraz trzymają, lutownica robi robotę! A po zestawie z Maka lecimy dalej!'
    },
    {
      id: 3,
      title: 'Rozdział 3: Wielka dostawa z AliExpress',
      reqTotal: 15000,
      speech: 'Paczka z AliExpress w końcu dotarła, montujemy ledy i woltomierz na kierownicę!'
    },
    {
      id: 4,
      title: 'Rozdział 4: Nocny zlot na dzielni',
      reqTotal: 250000,
      speech: 'Cała ekipa pod Makiem patrzy jak ta Kamikaze K1 Plus klei w zakręcie!'
    },
    {
      id: 5,
      title: 'Rozdział 5: Odblokowanie V-Max',
      reqTotal: 3500000,
      speech: 'Kaganiec zdjęty, sterownik VESC podkręcony — lecimy pełnym ogniem!'
    },
    {
      id: 6,
      title: 'Rozdział 6: Legenda Tokyo Driftu',
      reqTotal: 30000000,
      speech: 'Nikt na dzielni nie ma podjazdu! Jesteśmy absolutną legendą Tokyo Driftu!'
    },
    {
      id: 7,
      title: 'Rozdział 7: Zlot pod Stadionem Narodowym',
      reqTotal: 150000000,
      speech: 'Tysiąc osób przyszło oglądać naszą zieloną Kamikaze K1 Plus! Ale show!'
    },
    {
      id: 8,
      title: 'Rozdział 8: Fabryka części w garażu',
      reqTotal: 800000000,
      speech: 'Mamy własną linię produkcyjną! Cała Polska zamawia tuning u Maćka!'
    },
    {
      id: 9,
      title: 'Rozdział 9: Prędkość ponaddźwiękowa',
      reqTotal: 4000000000,
      speech: '100V na baterii! Nawet fotoradary nie nadążają zrobić nam zdjęcia!'
    },
    {
      id: 10,
      title: 'Rozdział 10: Bóg Hulajnóg Elektrycznych',
      reqTotal: 25000000000,
      speech: 'Osiągnęliśmy absolutny szczyt! Kamikaze K1 Plus świeci jak złote słońce!'
    },
    {
      id: 11,
      title: 'Rozdział 11: Mistrzostwa Świata w Driftowaniu',
      reqTotal: 150000000000,
      speech: 'Cały świat patrzy na nasz boczny poślizg! Kamikaze K1 Plus nie ma sobie równych!'
    },
    {
      id: 12,
      title: 'Rozdział 12: Kosmiczny Zlot na Orbicie',
      reqTotal: 1000000000000,
      speech: 'Wylecieliśmy z atmosfery! Nawet satelity robią zdjęcia naszej zielonej hulajnodze!'
    },
    {
      id: 13,
      title: 'Rozdział 13: Bateria z Ciemnej Materii',
      reqTotal: 8000000000000,
      speech: 'Zero ładowania przez tysiąc lat! Sterownik VESC pracuje na energii kosmosu!'
    },
    {
      id: 14,
      title: 'Rozdział 14: Władca Czasoprzestrzeni K1+',
      reqTotal: 50000000000000,
      speech: 'Jedziemy tak szybko, że wyprzedzamy wczorajszy dzień!'
    },
    {
      id: 15,
      title: 'Rozdział 15: Absolutna Nieskończoność Maćka',
      reqTotal: 500000000000000,
      speech: 'To jest legenda, o której będą pisać w podręcznikach! Nieskończona moc!'
    },
    {
      id: 16,
      title: 'Rozdział 16: Imperium 2000 Bilionów',
      reqTotal: 2000000000000000,
      speech: 'Dwa tysiące bilionów punktów! Nasza Kamikaze K1 Plus ma własną grawitację!'
    },
    {
      id: 17,
      title: 'Rozdział 17: Galaktyczny Serwis K1+',
      reqTotal: 25000000000000000,
      speech: 'Klienci przylatują z Marsa, żeby Maciek polutował im sterowniki!'
    },
    {
      id: 18,
      title: 'Rozdział 18: Kwantowy Tuning Trytytką',
      reqTotal: 300000000000000000,
      speech: 'Jedna kwantowa trytytka trzyma razem całą galaktykę!'
    },
    {
      id: 19,
      title: 'Rozdział 19: Przekroczenie Prędkości Światła',
      reqTotal: 5000000000000000000,
      speech: 'Sterownik VESC zagiął czasoprzestrzeń! Lecimy szybciej niż światło!'
    },
    {
      id: 20,
      title: 'Rozdział 20: Wieczny Król Hulajnóg',
      reqTotal: 100000000000000000000,
      speech: 'Koniec skali! Maciek i Kamikaze K1 Plus rządzą całym wszechświatem!'
    }
  ],

  upgrades: [
    // ZAKŁADKA 1: Warsztat i Jedzenie (Moc kliknięcia)
    {
      id: 'tape',
      tab: 'click',
      name: 'Taśma izolacyjna i trytytki',
      desc: 'Podstawa każdego tuningu na dzielni.',
      baseCost: 15,
      type: 'click',
      power: 1,
      icon: 'tape'
    },
    {
      id: 'wires',
      tab: 'click',
      name: 'Kabelki i termokurczki',
      desc: 'Koniec z luźnymi przewodami przy kierownicy.',
      baseCost: 75,
      type: 'click',
      power: 4,
      icon: 'wires'
    },
    {
      id: 'soldering_basic',
      tab: 'click',
      name: 'Lutownica kolbowa',
      desc: 'Szybka poprawka styków w hulajnodze.',
      baseCost: 320,
      type: 'click',
      power: 12,
      icon: 'solder'
    },
    {
      id: 'mak_small',
      tab: 'click',
      name: 'Zestaw Mały Głód z Maka',
      desc: 'Szybki burger przed nocną jazdą.',
      baseCost: 1100,
      type: 'click',
      power: 30,
      icon: 'burger'
    },
    {
      id: 'multitool',
      tab: 'click',
      name: 'Multitool i klucze imbusowe',
      desc: 'Dokręcanie śrub w terenie w 5 sekund.',
      baseCost: 4200,
      type: 'click',
      power: 80,
      icon: 'wrench'
    },
    {
      id: 'soldering_gold',
      tab: 'click',
      name: 'Złota Lutownica Transformatorowa',
      desc: 'Legendarny sprzęt warsztatowy. Topi cynę z prędkością światła.',
      baseCost: 16500,
      type: 'click',
      power: 220,
      icon: 'gold_solder'
    },
    {
      id: 'mak_combo',
      tab: 'click',
      name: 'Super Combo z Maka',
      desc: 'Powiększony + Drwal + McFlurry — potężny zastrzyk kalorii i mocy!',
      baseCost: 65000,
      type: 'click',
      power: 650,
      icon: 'combo'
    },
    {
      id: 'turbo_finger',
      tab: 'click',
      name: 'Turbo Palec Mistrza',
      desc: 'Klikasz szybciej niż sterownik podaje prąd na silnik.',
      baseCost: 260000,
      type: 'click',
      power: 2000,
      icon: 'bolt'
    },
    {
      id: 'energy_drink',
      tab: 'click',
      name: 'Energetyk i hot-dog z Żabki',
      desc: 'Nocne paliwo każdego tunera.',
      baseCost: 1100000,
      type: 'click',
      power: 7500,
      icon: 'combo'
    },
    {
      id: 'torque_wrench',
      tab: 'click',
      name: 'Klucz dynamometryczny PRO',
      desc: 'Każda śruba dokręcona z chirurgiczną precyzją.',
      baseCost: 4800000,
      type: 'click',
      power: 28000,
      icon: 'wrench'
    },
    {
      id: 'cnc_stem',
      tab: 'click',
      name: 'Wspornik kierownicy CNC',
      desc: 'Zero luzów przy najostrzejszym starcie.',
      baseCost: 22000000,
      type: 'click',
      power: 110000,
      icon: 'helmet'
    },
    {
      id: 'quantum_solder',
      tab: 'click',
      name: 'Kwantowa Lutownica Plazmowa',
      desc: 'Spawa styki na poziomie atomowym.',
      baseCost: 500000000000,
      type: 'click',
      power: 450000000,
      icon: 'gold_solder'
    },
    {
      id: 'galactic_burger',
      tab: 'click',
      name: 'Galaktyczny Zestaw z Maka',
      desc: 'Energia czarnej dziury w jednej bułce.',
      baseCost: 80000000000000,
      type: 'click',
      power: 65000000000,
      icon: 'combo'
    },

    // ZAKŁADKA 2: Automatyzacja i Dostawy (Pasywne PM/sek)
    {
      id: 'stickers',
      tab: 'passive',
      name: 'Naklejki Tokyo Drift',
      desc: 'Minimum +15 KM do respektu na osiedlu.',
      baseCost: 40,
      type: 'passive',
      power: 2,
      icon: 'sticker'
    },
    {
      id: 'ali_leds',
      tab: 'passive',
      name: 'Paczka z AliExpress (Ledy i woltomierz)',
      desc: 'Tanie gadżety prosto z Chin nabijają punkty.',
      baseCost: 240,
      type: 'passive',
      power: 10,
      icon: 'package'
    },
    {
      id: 'ali_key',
      tab: 'passive',
      name: 'Druga Paczka z AliExpress (Manetka z kluczykiem)',
      desc: 'Profesjonalny kokpit na kierownicy.',
      baseCost: 1400,
      type: 'passive',
      power: 40,
      icon: 'key'
    },
    {
      id: 'powerbank',
      tab: 'passive',
      name: 'Powerbank 30 000 mAh na ramie',
      desc: 'Zapas energii na całą noc.',
      baseCost: 7500,
      type: 'passive',
      power: 150,
      icon: 'battery'
    },
    {
      id: 'battery_60v',
      tab: 'passive',
      name: 'Dodatkowa bateria 60V',
      desc: 'Większe napięcie, brutalny start spod świateł.',
      baseCost: 36000,
      type: 'passive',
      power: 550,
      icon: 'battery_60v'
    },
    {
      id: 'night_meet',
      tab: 'passive',
      name: 'Nocny zlot pod Makiem',
      desc: 'Cała ekipa wpada na zielonych hulajnogach.',
      baseCost: 185000,
      type: 'passive',
      power: 2200,
      icon: 'crew'
    },
    {
      id: 'garage_service',
      tab: 'passive',
      name: 'Własny serwis hulajnóg w garażu',
      desc: 'Całe miasto przyjeżdża na lutowanie do Maćka.',
      baseCost: 920000,
      type: 'passive',
      power: 9000,
      icon: 'garage'
    },
    {
      id: 'ali_vip',
      tab: 'passive',
      name: 'Status VIP na AliExpress (Własny kontener)',
      desc: 'Części płyną statkiem prosto pod dom.',
      baseCost: 4800000,
      type: 'passive',
      power: 40000,
      icon: 'ship'
    },
    {
      id: 'fast_charger',
      tab: 'passive',
      name: 'Ładowarka Fast-Charge 10A',
      desc: 'Ładuje baterię w 20 minut przed kolejnym zlotem.',
      baseCost: 24000000,
      type: 'passive',
      power: 180000,
      icon: 'battery'
    },
    {
      id: 'narodowy_meet',
      tab: 'passive',
      name: 'Wielki Zlot pod Narodowym',
      desc: 'Tysiąc zielonych Kamikaze K1+ na jednym parkingu!',
      baseCost: 130000000,
      type: 'passive',
      power: 850000,
      icon: 'crew'
    },
    {
      id: 'maciek_factory',
      tab: 'passive',
      name: 'Fabryka Hulajnóg Maćka',
      desc: 'Produkcja seryjna zielonych bestii na cały świat.',
      baseCost: 750000000,
      type: 'passive',
      power: 4200000,
      icon: 'garage'
    },
    {
      id: 'orbital_ali',
      tab: 'passive',
      name: 'Orbitalny Magazyn AliExpress',
      desc: 'Paczki spadają prosto z orbity na spadochronach.',
      baseCost: 1200000000000,
      type: 'passive',
      power: 1500000000,
      icon: 'ship'
    },
    {
      id: 'dark_matter_bat',
      tab: 'passive',
      name: 'Reaktor Ciemnej Materii 1000V',
      desc: 'Nieskończony prąd dla całej floty K1 Plus.',
      baseCost: 250000000000000,
      type: 'passive',
      power: 350000000000,
      icon: 'battery_60v'
    },

    // ZAKŁADKA 3: Tuning Kamikaze K1 Plus (Mnożniki i Specjalne)
    {
      id: 'rgb_deck',
      tab: 'tuning',
      name: 'Podświetlenie LED RGB pod podestem',
      desc: 'Hulajnoga świeci jak statek kosmiczny (x1.25 do wszystkich punktów).',
      baseCost: 2500,
      type: 'tuning_all_mult',
      power: 1.25,
      maxLevel: 5,
      icon: 'rgb'
    },
    {
      id: 'cst_tires',
      tab: 'tuning',
      name: 'Opony terenowe CST 11 cali',
      desc: 'Maksymalna przyczepność (+5% szansy na Krytyczne Kliknięcie x5).',
      baseCost: 8500,
      type: 'tuning_crit',
      power: 0.05,
      maxLevel: 8,
      icon: 'tire'
    },
    {
      id: 'hydro_shocks',
      tab: 'tuning',
      name: 'Amortyzatory hydrauliczne',
      desc: 'Gładko jak po stole (+3s czasu trwania trybu Tokyo Drift).',
      baseCost: 28000,
      type: 'tuning_drift_time',
      power: 3,
      maxLevel: 6,
      icon: 'shock'
    },
    {
      id: 'vesc_ctrl',
      tab: 'tuning',
      name: 'Sterownik VESC + Field Weakening',
      desc: 'Wyciąga z silnika 200% normy (x2 do pasywnego dochodu za poziom).',
      baseCost: 140000,
      type: 'tuning_passive_mult',
      power: 2,
      maxLevel: 4,
      icon: 'chip'
    },
    {
      id: 'fullface_helmet',
      tab: 'tuning',
      name: 'Kask Full-Face i rękawice',
      desc: 'Pełna aerodynamika (x2 do mocy klikania za poziom).',
      baseCost: 350000,
      type: 'tuning_click_mult',
      power: 2,
      maxLevel: 4,
      icon: 'helmet'
    },
    {
      id: 'vmax_unlock',
      tab: 'tuning',
      name: 'Odblokowanie V-Max (Zdjęcie kagańca)',
      desc: 'Brak ograniczeń prędkości w Kamikaze K1 Plus! (x3 do WSZYSTKICH punktów).',
      baseCost: 2200000,
      type: 'tuning_all_mult',
      power: 3,
      maxLevel: 3,
      icon: 'vmax'
    },
    {
      id: 'magura_brakes',
      tab: 'tuning',
      name: 'Hamulce hydrauliczne Magura',
      desc: 'Zatrzymuje się w miejscu z każdej prędkości (x2 do mocy klikania).',
      baseCost: 15000000,
      type: 'tuning_click_mult',
      power: 2,
      maxLevel: 3,
      icon: 'tire'
    },
    {
      id: 'hyper_100v',
      tab: 'tuning',
      name: 'Tryb Hyper-Boost 100V',
      desc: 'Absolutne szaleństwo energetyczne (x3 do WSZYSTKICH punktów).',
      baseCost: 180000000,
      type: 'tuning_all_mult',
      power: 3,
      maxLevel: 3,
      icon: 'battery_60v'
    },
    {
      id: 'warp_drive_k1',
      tab: 'tuning',
      name: 'Napęd Warp w Kamikaze K1+',
      desc: 'Skok w nadprzestrzeń prosto spod bloku (x5 do WSZYSTKICH punktów).',
      baseCost: 50000000000000,
      type: 'tuning_all_mult',
      power: 5,
      maxLevel: 4,
      icon: 'vmax'
    }
  ],

  achievements: [
    { id: 'click_1', name: 'Pierwszy Klik', desc: 'Kliknij w Maćka lub hulajnogę 1 raz', icon: 'bolt', check: (s) => s.totalClicks >= 1 },
    { id: 'click_100', name: 'Rozgrzany Palec', desc: 'Wykonaj 100 kliknięć', icon: 'bolt', check: (s) => s.totalClicks >= 100 },
    { id: 'click_1000', name: 'Mistrz Klikania', desc: 'Wykonaj 1 000 kliknięć', icon: 'bolt', check: (s) => s.totalClicks >= 1000 },
    { id: 'first_solder', name: 'Pierwszy Lut', desc: 'Kup Lutownicę kolbową', icon: 'solder', check: (s) => (s.upgrades.soldering_basic || 0) >= 1 },
    { id: 'mak_lover', name: 'Głodomor z Maka', desc: 'Kup Super Combo z Maka', icon: 'combo', check: (s) => (s.upgrades.mak_combo || 0) >= 1 },
    { id: 'ali_full', name: 'Paczkomat Pełen', desc: 'Kup oba zestawy paczek z AliExpress', icon: 'package', check: (s) => (s.upgrades.ali_leds || 0) >= 1 && (s.upgrades.ali_key || 0) >= 1 },
    { id: 'drift_1', name: 'Boczny Poślizg', desc: 'Odpal tryb Tokyo Drift po raz pierwszy', icon: 'rgb', check: (s) => s.driftCount >= 1 },
    { id: 'crit_10', name: 'Snajper Styków', desc: 'Traf 10 Krytycznych Kliknięć x5', icon: 'tire', check: (s) => s.critCount >= 10 },
    { id: 'golden_1', name: 'Złoty Strzał', desc: 'Złap Złoty Bonus przelatujący po ekranie', icon: 'burger', check: (s) => s.goldenCaught >= 1 },
    { id: 'pm_10k', name: 'Dziesięć Tysięcy', desc: 'Zdobądź łącznie 10 000 PM', icon: 'sticker', check: (s) => s.totalPM >= 10000 },
    { id: 'pm_1m', name: 'Milioner z Dzielni', desc: 'Zdobądź łącznie 1 000 000 PM', icon: 'garage', check: (s) => s.totalPM >= 1000000 },
    { id: 'pm_50m', name: 'Prędkość Światła', desc: 'Zdobądź łącznie 50 000 000 PM', icon: 'vmax', check: (s) => s.totalPM >= 50000000 },
    { id: 'top_10', name: 'Pierwsza Dziesiątka', desc: 'Wejdź do Top 10 w rankingu', icon: 'crew', check: (s) => s.bestRank <= 10 },
    { id: 'top_1', name: 'Król Rankingu', desc: 'Zajmij 1. miejsce w rankingu graczy', icon: 'ship', check: (s) => s.bestRank === 1 },
    { id: 'talk_5', name: 'Gaduła Warsztatowa', desc: 'Zagadaj do Maćka 5 razy', icon: 'helmet', check: (s) => s.talkCount >= 5 },
    { id: 'vmax_bought', name: 'Bez Kagańca', desc: 'Odblokuj V-Max w Kamikaze K1 Plus', icon: 'vmax', check: (s) => (s.upgrades.vmax_unlock || 0) >= 1 }
  ],

  rivals: [],

  randomQuotes: [
    'Ale te styki teraz trzymają, lutownica robi robotę!',
    'Po Super Combo z Maka mam energię na 100 kilometrów!',
    'Paczka z AliExpress w końcu dotarła, montujemy ledy!',
    'Patrzcie jak ta Kamikaze K1 Plus klei w zakręcie!',
    'Kaganiec zdjęty, lecimy pełnym ogniem!',
    'Trytytka i taśma izolacyjna trzymają mocniej niż spaw fabryczny!',
    'Podświetlenie RGB daje minimum plus piętnaście do szybkości!',
    'Kto nie driftuje pod Makiem w nocy, ten nie zna życia!',
    'Sterownik VESC wyregulowany, teraz przyspiesza jak odrzutowiec!',
    'Nowa bateria 60V robi taką robotę, że aż wyrywa kierownicę z rąk!',
    'Jeszcze jeden Drwal z Maka i bijemy rekord prędkości na dzielni!',
    'Opony terenowe CST kleją do asfaltu lepiej niż rzep!',
    'Klucz dynamometryczny w dłoni i żadna śrubka się nie odkręci!',
    'Kto zamawiał kontener z AliExpress? Bo właśnie podjechał pod garaż!',
    'Amortyzatory hydrauliczne wybierają każdą dziurę jak marzenie!',
    'Zielona Kamikaze K1 Plus to królowa wszystkich hulajnóg!',
    'Ładowarka Fast-Charge 10A już grzeje styki, zaraz znowu lecimy!',
    'Widzieliście ten wydech? A nie, to tylko iskry spod kół!',
    'Kask Full-Face na głowie, można odpalać tryb Hyper-Boost!',
    'Na zlocie pod Narodowym wszyscy pytali, kto tak ładnie polutował kable!',
    'Klikaj szybciej, bo zaraz odblokujemy kolejny rozdział fabuły!',
    'Żółto-biały klimat i zielona K1 Plus — lepszego zestawu nie ma!'
  ],

  gangQuotes: [
    'Siemano Maciek! Podjechaliśmy całą ekipą zobaczyć Twoją Kamikaze K1 Plus!',
    'Ale ten sterownik VESC teraz ciągnie, słychać go z drugiego końca osiedla!',
    'Zrobiliśmy zrzutkę na trytytki i nowe ledy, montujemy?',
    'Kucharz mówi, że po takim drifcie to aż się kotlety same smażą!',
    'Ej Maciek, kiedy lecimy na nocny zlot pod Narodowy?',
    'Twoja K1 Plus wygląda jak milion dolarów, szacun na dzielni!',
    'Wpadliśmy tylko na chwilę, ale widzę że klikasz jak szalony!',
    'Kto ma najlepszą hulajnogę w mieście? Wiadomo, że Maciek!',
    'Przynieśliśmy gorące zestawy z Maka, żebyś miał siłę na kolejne biliony!',
    'Uważaj na fotoradary, bo przy tym V-Maxie to już pełny odlot!'
  ]
};

// Kolorowe ikony SVG 2D dla sklepu i osiągnięć
window.getIconSVG = function (key) {
  const icons = {
    tape: `<svg viewBox="0 0 36 36" width="32" height="32"><circle cx="18" cy="18" r="13" fill="#222" stroke="#07040f" stroke-width="2.5"/><circle cx="18" cy="18" r="5" fill="#39ff14" stroke="#07040f" stroke-width="2"/><rect x="24" y="23" width="8" height="5" rx="1" fill="#222" stroke="#07040f" stroke-width="2"/></svg>`,
    wires: `<svg viewBox="0 0 36 36" width="32" height="32"><path d="M6 26 Q14 8 20 18 T30 10" fill="none" stroke="#ff2a85" stroke-width="4" stroke-linecap="round"/><path d="M6 14 Q16 28 24 14 T30 24" fill="none" stroke="#00f0ff" stroke-width="4" stroke-linecap="round"/></svg>`,
    solder: `<svg viewBox="0 0 36 36" width="32" height="32"><line x1="6" y1="30" x2="22" y2="14" stroke="#ff7b00" stroke-width="5" stroke-linecap="round"/><line x1="22" y1="14" x2="30" y2="6" stroke="#cfd8dc" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="6" r="3" fill="#ffe600"/></svg>`,
    gold_solder: `<svg viewBox="0 0 36 36" width="32" height="32"><line x1="6" y1="30" x2="22" y2="14" stroke="#ffe600" stroke-width="6" stroke-linecap="round"/><line x1="22" y1="14" x2="30" y2="6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="6" r="4" fill="#00f0ff"/></svg>`,
    burger: `<svg viewBox="0 0 36 36" width="32" height="32"><path d="M6 16 Q18 5 30 16 Z" fill="#ffb74d" stroke="#07040f" stroke-width="2"/><rect x="5" y="17" width="26" height="4" rx="2" fill="#39ff14"/><rect x="6" y="21" width="24" height="5" rx="2" fill="#795548" stroke="#07040f" stroke-width="1.5"/><rect x="7" y="26" width="22" height="4" rx="2" fill="#ffb74d" stroke="#07040f" stroke-width="2"/></svg>`,
    combo: `<svg viewBox="0 0 36 36" width="32" height="32"><rect x="6" y="10" width="11" height="19" rx="2" fill="#ff2a85" stroke="#07040f" stroke-width="2"/><rect x="19" y="17" width="13" height="12" rx="3" fill="#ffe600" stroke="#07040f" stroke-width="2"/><circle cx="11" cy="8" r="3" fill="#00f0ff"/></svg>`,
    wrench: `<svg viewBox="0 0 36 36" width="32" height="32"><path d="M24 6 A7 7 0 0 0 15 15 L7 23 L12 28 L20 20 A7 7 0 0 0 29 11 L25 14 L22 11 Z" fill="#00f0ff" stroke="#07040f" stroke-width="2"/></svg>`,
    bolt: `<svg viewBox="0 0 36 36" width="32" height="32"><polygon points="20,3 8,20 17,20 15,33 28,15 19,15" fill="#ffe600" stroke="#07040f" stroke-width="2"/></svg>`,
    sticker: `<svg viewBox="0 0 36 36" width="32" height="32"><rect x="5" y="10" width="26" height="16" rx="4" fill="#ff2a85" stroke="#07040f" stroke-width="2.5"/><text x="18" y="21" text-anchor="middle" font-size="8" font-weight="900" fill="#fff">DRIFT</text></svg>`,
    package: `<svg viewBox="0 0 36 36" width="32" height="32"><rect x="6" y="8" width="24" height="20" rx="3" fill="#d99b52" stroke="#07040f" stroke-width="2.5"/><line x1="6" y1="15" x2="30" y2="15" stroke="#07040f" stroke-width="2"/><rect x="15" y="8" width="6" height="20" fill="#ffe600" opacity="0.8"/></svg>`,
    key: `<svg viewBox="0 0 36 36" width="32" height="32"><circle cx="12" cy="18" r="6" fill="none" stroke="#00f0ff" stroke-width="4"/><line x1="18" y1="18" x2="31" y2="18" stroke="#00f0ff" stroke-width="4" stroke-linecap="round"/><line x1="26" y1="18" x2="26" y2="24" stroke="#00f0ff" stroke-width="3"/></svg>`,
    battery: `<svg viewBox="0 0 36 36" width="32" height="32"><rect x="9" y="8" width="18" height="22" rx="3" fill="#1e163b" stroke="#39ff14" stroke-width="2.5"/><rect x="14" y="4" width="8" height="4" fill="#39ff14"/><rect x="12" y="13" width="12" height="13" fill="#39ff14"/></svg>`,
    battery_60v: `<svg viewBox="0 0 36 36" width="32" height="32"><rect x="7" y="8" width="22" height="22" rx="3" fill="#3b1035" stroke="#ff2a85" stroke-width="2.5"/><text x="18" y="23" text-anchor="middle" font-size="10" font-weight="900" fill="#ffe600">60V</text></svg>`,
    crew: `<svg viewBox="0 0 36 36" width="32" height="32"><circle cx="12" cy="14" r="5" fill="#39ff14" stroke="#07040f" stroke-width="2"/><circle cx="24" cy="14" r="5" fill="#00f0ff" stroke="#07040f" stroke-width="2"/><path d="M5 29 Q12 20 19 29" fill="#39ff14" stroke="#07040f" stroke-width="2"/><path d="M17 29 Q24 20 31 29" fill="#00f0ff" stroke="#07040f" stroke-width="2"/></svg>`,
    garage: `<svg viewBox="0 0 36 36" width="32" height="32"><polygon points="4,16 18,5 32,16" fill="#ff2a85" stroke="#07040f" stroke-width="2"/><rect x="7" y="16" width="22" height="15" fill="#281d4d" stroke="#07040f" stroke-width="2"/><rect x="12" y="20" width="12" height="11" fill="#39ff14"/></svg>`,
    ship: `<svg viewBox="0 0 36 36" width="32" height="32"><polygon points="4,22 32,22 27,30 9,30" fill="#00f0ff" stroke="#07040f" stroke-width="2"/><rect x="10" y="12" width="16" height="10" fill="#ff7b00" stroke="#07040f" stroke-width="2"/></svg>`,
    rgb: `<svg viewBox="0 0 36 36" width="32" height="32"><circle cx="13" cy="14" r="7" fill="#ff2a85" opacity="0.85"/><circle cx="23" cy="14" r="7" fill="#00f0ff" opacity="0.85"/><circle cx="18" cy="23" r="7" fill="#39ff14" opacity="0.85"/></svg>`,
    tire: `<svg viewBox="0 0 36 36" width="32" height="32"><circle cx="18" cy="18" r="12" fill="#181822" stroke="#39ff14" stroke-width="3" stroke-dasharray="5 3"/><circle cx="18" cy="18" r="5" fill="#00f0ff"/></svg>`,
    shock: `<svg viewBox="0 0 36 36" width="32" height="32"><rect x="14" y="6" width="8" height="24" rx="3" fill="#ffe600" stroke="#07040f" stroke-width="2"/><line x1="12" y1="13" x2="24" y2="13" stroke="#ff2a85" stroke-width="3"/><line x1="12" y1="21" x2="24" y2="21" stroke="#ff2a85" stroke-width="3"/></svg>`,
    chip: `<svg viewBox="0 0 36 36" width="32" height="32"><rect x="9" y="9" width="18" height="18" rx="3" fill="#00f0ff" stroke="#07040f" stroke-width="2.5"/><rect x="14" y="14" width="8" height="8" fill="#07040f"/></svg>`,
    helmet: `<svg viewBox="0 0 36 36" width="32" height="32"><path d="M8 22 A11 11 0 1 1 28 22 L24 28 L10 28 Z" fill="#39ff14" stroke="#07040f" stroke-width="2.5"/><rect x="15" y="15" width="12" height="6" rx="2" fill="#07040f"/></svg>`,
    vmax: `<svg viewBox="0 0 36 36" width="32" height="32"><circle cx="18" cy="18" r="13" fill="#181822" stroke="#ff2a85" stroke-width="3"/><line x1="18" y1="18" x2="27" y2="11" stroke="#39ff14" stroke-width="3.5" stroke-linecap="round"/><text x="18" y="27" text-anchor="middle" font-size="7" font-weight="900" fill="#ffe600">V-MAX</text></svg>`
  };
  return icons[key] || icons.bolt;
};
