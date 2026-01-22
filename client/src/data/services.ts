export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  fullDescription: string;
  reasons: string[];
  faqs: FAQ[];
}

export const services: Service[] = [
  {
    id: "splosna-medicina",
    icon: "HeartPulse",
    title: "Splošna veterinarska medicina in preventiva",
    description: "Osnova za ohranjanje zdravja vašega ljubljenčka skozi vsa življenjska obdobja.",
    fullDescription: "Splošna in preventivna medicina predstavlja temelj našega veterinarskega dela. Zajema vso oskrbo, katere cilj je ohranjanje dobrega zdravja vašega ljubljenčka ter zgodnje odkrivanje morebitnih bolezni. Med splošnim veterinarskim pregledom veterinar oceni splošno zdravstveno stanje živali, opravi temeljit klinični pregled ter vam svetuje glede oskrbe, prilagojene starosti, načinu življenja in posebnim potrebam vašega ljubljenčka.",
    reasons: [
      "Letni preventivni pregled",
      "Spremembe v vedenju",
      "Prebavne težave",
      "Dihalne težave",
      "Kožne težave",
      "Šepanje ali bolečine v sklepih",
      "Spremljanje starejših živali",
      "Svetovanje glede prehrane in vzgoje"
    ],
    faqs: [
      {
        question: "Kaj je splošna veterinarska medicina in preventiva?",
        answer: "Splošna medicina predstavlja osnovo veterinarske oskrbe. Zajema klinične preglede, diagnosticiranje pogostih obolenj, preventivo ter spremljanje vašega ljubljenčka skozi vsa življenjska obdobja. Preventivna medicina pa je usmerjena v preprečevanje nastanka bolezni s cepljenjem, odstranjevanjem parazitiov, ustrezno prehrano in zgodnjim odkrivanjem zdravstvenih težav."
      },
      {
        question: "Kolikokrat moram svojega ljubljenčka pripeljati na osnovni ali preventivni pregled k veterinarju?",
        answer: "Priporočljivo je, da svojega ljubljenčka pripeljete na preventivni zdravstveni pregled vsaj enkrat letno, tudi če se zdi popolnoma zdrav. Obisk veterinarja je priporočljiv tudi takoj, ko opazite nenavadne znake, kot so spremembe v vedenju, izguba apetita, bruhanje, kašelj, šepanje, srbenje in podobno."
      },
      {
        question: "Kaj spada pod splošni klinični pregled?",
        answer: "Med pregledom veterinar opravi celovit klinični pregled (teža, telesna temperatura, avskultacija, palpacija, pregled oči, ušes, zob, kože itd.). Po potrebi lahko predlaga posodobitev cepljenj, zaščito proti parazitom ter svetovanje glede prehrane."
      },
      {
        question: "Zakaj je preventiva pomembna?",
        answer: "Preventiva pomaga zaščititi vašega ljubljenčka pred številnimi nalezljivimi in parazitarnimi boleznimi. Omogoča zgodnje odkrivanje obolenj, še preden se poslabšajo, kar podaljšuje življenjsko dobo vaše živali."
      }
    ]
  },
  {
    id: "kirurgija",
    icon: "Scissors",
    title: "Veterinarska kirurgija",
    description: "Strokovni kirurški posegi za zdravljenje obolenj in lajšanje bolečin.",
    fullDescription: "Veterinarska kirurgija je ključna veja veterinarske medicine, ki omogoča zdravljenje številnih obolenj, odpravljanje nepravilnosti ter lajšanje bolečin pri hišnih ljubljenčkih. Zajema tako načrtovane posege (kot je sterilizacija oziroma kastracija) kot tudi kurativne, rekonstruktivne in nujne kirurške posege.",
    reasons: [
      "Elektivni posegi (sterilizacija/kastracija)",
      "Operacije mehkega tkiva",
      "Stomatološki posegi",
      "Nujni kirurški posegi"
    ],
    faqs: [
      {
        question: "Kaj je veterinarska kirurgija?",
        answer: "Veterinarska kirurgija obsega vse posege, ki se izvajajo v anesteziji za zdravljenje zdravstvenih, travmatskih ali prirojenih obolenj. Lahko je preventivna, kurativna ali diagnostična."
      },
      {
        question: "V katerih primerih se odločim za kirurški poseg?",
        answer: "Kirurški poseg je lahko priporočljiv v več primerih: Načrtovani posegi (sterilizacija, kastracija), kurativni posegi (odstranjevanje tumorjev, oskrba zlomov, zasuk želodca), nujni posegi (globoke rane, zapora črevesja, carski rez) in diagnostični posegi (odvzem vzorcev, biopsije). Veterinar vam bo pred vsakim posegom vedno pojasnil indikacije, morebitna tveganja in razpoložljive alternativne možnosti zdravljenja."
      },
      {
        question: "Kako poteka kirurški poseg?",
        answer: "Pred operacijo se opravi predanestezijski pregled, s katerim ocenimo splošno zdravstveno stanje vašega ljubljenčka. Poseg poteka v sterilnih pogojih in v ustrezni anesteziji, ki je ves čas skrbno nadzorovana. Po operaciji je žival nameščena v nadzorovanem prostoru za okrevanje, kjer po potrebi zagotovimo pooperativno oskrbo (lajšanje bolečin, antibiotike, zaščitni ovratnik, povoje ipd.)."
      },
      {
        question: "Kako pripravim svojega ljubljenčka na operacijo in kako ga spremljati po posegu?",
        answer: "Pred operacijo je običajno potrebno obdobje posta (približno 12 ur). Po operaciji je pomembno spremljati celjenje kirurške rane, splošno stanje (apetit, vedenje, znake bolečine) in dosledno upoštevanje predpisanega zdravljenja. Kontrolni pregled je pogosto načrtovan nekaj dni po operaciji. Če opazite kakršnekoli nepravilnosti, se nemudoma obrnite na veterinarsko ambulanto."
      }
    ]
  },
  {
    id: "laboratorij",
    icon: "Microscope",
    title: "Laboratorijske preiskave",
    description: "Hitra in natančna diagnostika s pomočjo sodobne laboratorijske opreme.",
    fullDescription: "V naši veterinarski ambulanti nudimo različne laboratorijske storitve, zasnovane za hitro, zanesljivo in natančno diagnostiko. S pomočjo napredne opreme lahko številne preiskave opravimo neposredno na lokaciji.\n\nNaše laboratorijske storitve vključujejo:\n- Krvne preiskave (hematologija in biokemija)\n- Analize urina in blata\n- Presejalne teste za nalezljive bolezni\n- Citološke preiskave (analiza celic)\n- Dermatološke preiskave (kožni ostružki, brisi ipd.)",
    reasons: [
      "Hitra diagnoza za učinkovito obravnavo",
      "Takojšnje ukrepanje v nujnih stanjih",
      "Spremljanje kroničnih bolezni"
    ],
    faqs: [
      {
        question: "Katere laboratorijske preiskave opravljamo na naši kliniki?",
        answer: "Večino rutinskih preiskav opravimo neposredno v ambulanti: hematološke preiskave, biokemijo krvi, analize urina, preiskave blata, presejalne teste ter citološke preiskave."
      },
      {
        question: "Kako hitro so na voljo rezultati preiskav?",
        answer: "Za večino preiskav, ki jih opravimo neposredno v ambulanti, so rezultati na voljo v roku ene ure. To omogoča hitro obravnavo, še posebej v nujnih primerih. Pri preiskavah, ki jih pošiljamo v zunanje laboratorije, je čas obdelave od 1 do 5 delovnih dni, odvisno od vrste analize (za nekatere mikrobiološke preiskave lahko rezultate izvemo šele v par tednih)."
      },
      {
        question: "Ali mora biti žival tešča pred odvzemom krvi ali pred drugimi preiskavami?",
        answer: "Da, v večini primerov je priporočljivo, da je vaš ljubljenček pred odvzemom krvi tešč približno 8 do 12 ur. To omogoča bolj zanesljive rezultate, zlasti pri biokemičnih preiskavah (kot so merjenje krvnega sladkorja, maščob v krvi ali delovanja jeter). V tem času je pitje vode dovoljeno. Če je vaš ljubljenček mlad, starejši ali bolan, se posvetujte z veterinarsko ekipo, saj je v nekaterih primerih potrebno post prilagoditi ali pa je celo odsvetovan."
      },
      {
        question: "Ali so preiskave za mojega ljubljenčka tvegane ali boleče?",
        answer: "Večina odvzemov vzorcev (kri, urin, blato) je minimalno invazivnih in praviloma ne povzročajo večjih bolečin. Naši veterinarji in veterinarski tehniki uporabljajo nežne in ustrezne postopke, s katerimi zmanjšamo stres in nelagodje vašega ljubljenčka."
      }
    ]
  },
  {
    id: "diagnostika",
    icon: "Camera",
    title: "Slikovna diagnostika",
    description: "Natančen vpogled v notranjost telesa z RTG in ultrazvočnimi preiskavami.",
    fullDescription: "Veterinarska slikovna diagnostika je ključna veja veterinarske medicine, ki nam omogoča vpogled v notranjost telesa živali brez kirurškega posega ter s tem postavitev natančne diagnoze. S pomočjo sodobnih in neinvazivnih tehnik lahko opazujemo organe, kosti, mehka tkiva ter morebitne nepravilnosti, ki jih s kliničnim pregledom ni mogoče zaznati.\n\nNa veterinarski postaji Trebnje uporabljamo slikovno diagnostiko (rentgensko slikanje in ultrazvok) za podporo diagnostiki, spremljanje zdravljenja in načrtovanje kirurških posegov. Poleg tega sodelujemo s specialisti, da lahko zagotovimo visokokakovostne slikovne preiskave.",
    reasons: [
      "Odkrivanje tumorjev, okužb ali vnetij",
      "Potrditev suma na določeno obolenje",
      "Vodenje kirurškega posega ali punkcije",
      "Spremljanje poteka zdravljenja",
      "Hitro ukrepanje v nujnih primerih"
    ],
    faqs: [
      {
        question: "Kaj je slikovna diagnostika?",
        answer: "Slikovna diagnostika vključuje različne tehnike, ki omogočajo pregled notranjosti živali brez kirurškega posega. Pomoč pri tem omogoča natančno diagnozo številnih bolezni. Najpogostejši preiskovalni postopki so rentgen, ultrazvok, CT in včasih MRI. V naši veterinarski ambulanti CT in MRI preiskav ne izvajamo."
      },
      {
        question: "Kdaj se pri živalih uporablja slikovna diagnostika?",
        answer: "Slikanje pomaga veterinarju postaviti natančno diagnozo in izbrati najboljši način zdravljenja. Uporablja se v različnih situacijah: nepojasnjena bolečina, šepanje, zlom ali poškodba, motnje prebavil, dihal ali sečil, sum na tumor ali tvorbo, spremljanje nosečnosti (ultrazvok) ter predoperativna ocena ali iskanje tujkov."
      },
      {
        question: "Kako poteka slikanje pri živalih?",
        answer: "Potek preiskave je odvisen od uporabljene tehnike: Rentgensko slikanje je hitro in pogosto ne zahteva anestezije, razen če mora žival popolnoma mirovati. Ultrazvok se izvaja s sondo, ki se položi na trebuh ali prsni koš in je običajno dobro prenašan. CT / MRI zahtevata splošno anestezijo, saj mora žival med preiskavo popolnoma mirovati."
      }
    ]
  },
  {
    id: "hospitalizacija",
    icon: "Bed",
    title: "Hospitalizacija",
    description: "Strokovna oskrba in stalni nadzor za živali, ki potrebujejo bolnišnično zdravljenje.",
    fullDescription: "Za živali, ki potrebujejo intenzivno nego, stalni nadzor ali okrevajo po zahtevnih posegih, nudimo možnost hospitalizacije. Vaši ljubljenčki ostanejo v naši skrbni oskrbi pod budnim očesom strokovnega osebja.",
    reasons: [
      "Pooperativno okrevanje",
      "Intenzivna terapija",
      "Stalni veterinarski nadzor"
    ],
    faqs: [
      {
        question: "Kaj je hospitalizacija?",
        answer: "Hospitalizacija je stacionarna oskrba živali na kliniki, kjer žival prejme potrebno terapijo in je pod stalnim strokovnim nadzorom."
      }
    ]
  },
  {
    id: "urgenca",
    icon: "AlertCircle",
    title: "Urgenca",
    description: "Nujna veterinarska pomoč, ko šteje vsaka sekunda.",
    fullDescription: "Na veterinarski postaji Trebnje smo organizirani za hitro in učinkovito obravnavo nujnih veterinarskih primerov, pri čemer zagotovimo takojšen odziv na kritične situacije, ki ogrožajo zdravje ali življenje vaše živali. Med delovnim časom naša klinika nujne primere obravnava brez odlašanja.\nIzven delovnega časa smo na voljo na urgentni številki: 07 348 21 20.\n\nZagotavljamo:\n- Hitro in prednostno obravnavo kritičnih primerov\n- Takojšnjo oskrbo: stabilizacijo, urgentne preiskave, infuzije, kisikovo terapijo …\n- Jasno komunikacijo z lastniki o opravljenih posegih in naslednjih korakih",
    reasons: [
      "Težave z dihanjem, dihalna stiska",
      "Poškodbe (udarci, padci, ugrizi, zlomi)",
      "Huda krvavitev",
      "Nenadna paraliza, epileptični napadi",
      "Močno in ponavljajoče bruhanje ali driska",
      "Zaužitje strupenih snovi ali tujkov",
      "Zasuk želodca (življenjsko nevarna situacija)",
      "Težek ali podaljšan porod",
      "Žival, ki je apatična, omamljena ali brez zavesti"
    ],
    faqs: [
      {
        question: "Kaj je veterinarska urgenca?",
        answer: "Veterinarska urgentna situacija nastane, ko je življenje vašega ljubljenčka ogroženo ali ko se pojavi resen simptom, ki zahteva takojšnjo oskrbo. To lahko vključuje: nesrečo, padec, ugriz, težave z dihanjem, hudo krvavitev, nenadno paralizo, ponavljajoče bruhanje ali driska, težave z uriniranjem ter nenadno nenavadno vedenje (apatičnost, napadi ipd.)."
      },
      {
        question: "Kako naj ukrepam v primeru nujne situacije?",
        answer: "Takoj pokličite našo dežurno službo na 07 348 21 20. Svetovali vam bomo, ali je potrebna takojšnja oskrba, in vam povedali prve korake, ki jih morate storiti. Nikoli ne dajajte ljubljenčku zdravil za ljudi brez veterinarskega nasveta, saj so nekatera lahko strupena."
      },
      {
        question: "Ali je nujna služba na voljo 24/7?",
        answer: "Da, naša veterinarska nujna služba je na voljo 24 ur na dan, 7 dni v tednu."
      },
      {
        question: "Kako izgleda urgentni pregled?",
        answer: "Ekipa hitro oceni stanje vašega ljubljenčka (triažna ocena), nato sledi ustrezna oskrba: zdravljenje, dodatne preiskave in po potrebi hospitalizacija. O vsem vas sproti obveščamo, vključno z opravljenimi posegi in morebitnimi stroški."
      }
    ]
  }
];
