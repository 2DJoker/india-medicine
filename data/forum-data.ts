export type Participant = {
  country: string;
  delegate: string;
  role: string;
  photo: string;
};

export type CommitteeMember = {
  name: string;
  role: string;
  photo: string;
};

export type Pillar = {
  title: string;
  description: string;
};

export type BricsCountry = {
  name: string;
  code: string;
};

export type Sponsor = {
  name: string;
  logo: string;
  website: string;
};

export type Venue = {
  name: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
};

export const forumInfo = {
  title: "BRICS Leaders Forum India 2026",
  eventStartIso: "2026-10-14T09:00:00+05:30",
  subtitle:
    "Official summit platform for policy coordination, investment dialogue, and multi-country implementation partnerships.",
  date: "14-16 October 2026",
  location: "Bharat Mandapam, New Delhi, Republic of India",
  hostedBy: "Government of India",
  theme: "Building for Resilience and Innovation, Cooperation and Sustainability",
  description:
    "This website follows the official BRICS 2026 narrative and presents a unified experience for delegates, institutions, media, and strategic partners.",
  mission:
    "To advance actionable, people-centric agreements across finance, infrastructure, innovation, trade, health, and climate resilience.",
  article:
    "From 14 to 16 October 2026, delegations from BRICS member states and partner institutions will gather in New Delhi for the BRICS Leaders Forum India 2026. The program will unite parliamentarians, business leaders, researchers, civil society organizations, and policy experts to shape joint responses to common global priorities.",
  article2:
    "The forum follows the theme “Building for Resilience and Innovation, Cooperation and Sustainability” and focuses on practical, implementation-oriented outcomes. Sessions will include high-level plenaries, thematic panels, expert roundtables, and bilateral meetings designed to strengthen long-term cooperation among BRICS countries.",
  logoUrl:
    "https://www.brics2026.gov.in/wp-content/uploads/2025/12/brics-logo-2026-01-2.svg",
  officialWebsite: "https://www.brics2026.gov.in/"
};

export const pillars: Pillar[] = [
  {
    title: "Resilience",
    description:
      "Strengthening trusted supply chains, disaster response frameworks, and food-energy-water security coordination."
  },
  {
    title: "Innovation",
    description:
      "Scaling collaboration on digital public infrastructure, AI governance, deep-tech, and inclusive innovation ecosystems."
  },
  {
    title: "Cooperation",
    description:
      "Expanding institutional mechanisms between member states, partner nations, and global multilateral platforms."
  },
  {
    title: "Sustainability",
    description:
      "Accelerating climate financing, just energy transition projects, and measurable implementation of green growth initiatives."
  }
];

export const goals = [
  "Deliver implementable intergovernmental outcomes with measurable progress indicators.",
  "Support regional industrial partnerships and cross-border investment facilitation.",
  "Improve health resilience and strategic preparedness through coordinated R&D programs.",
  "Advance financial inclusion through interoperable digital payment infrastructure.",
  "Promote balanced growth with innovation, sustainability, and social equity outcomes."
];

export const keyTopics = [
  "Trade, Investment and Financial Architecture",
  "Digital Public Infrastructure and AI Governance",
  "Energy Security, Climate Transition and Green Finance",
  "Public Health and Biopharma Collaboration",
  "Manufacturing Corridors and Logistics Connectivity",
  "Urban Resilience, Smart Mobility and Clean Infrastructure"
];

export const bricsCountries: BricsCountry[] = [
  { name: "Brazil", code: "br" },
  { name: "Russia", code: "ru" },
  { name: "India", code: "in" },
  { name: "China", code: "cn" },
  { name: "South Africa", code: "za" },
  { name: "Egypt", code: "eg" },
  { name: "Ethiopia", code: "et" },
  { name: "Iran", code: "ir" },
  { name: "United Arab Emirates", code: "ae" },
  { name: "Saudi Arabia", code: "sa" },
  { name: "Indonesia", code: "id" }
];

export const participants: Participant[] = [
  {
    country: "Brazil",
    delegate: "Gabriela Lima",
    role: "National Coordinator, Economic Diplomacy",
    photo: "/img/IMG-20250916-WA0034.jpg"
  },
  {
    country: "Russia",
    delegate: "Sergey Antonov",
    role: "Deputy Special Representative, Development Partnerships",
    photo: "/img/IMG-20250916-WA0102.jpg.webp"
  },
  {
    country: "India",
    delegate: "Ananya Rao",
    role: "Forum Secretariat Lead, BRICS India 2026",
    photo: "/img/IMG-20250916-WA0037.jpg"
  },
  {
    country: "China",
    delegate: "Zhang Wei",
    role: "Director, International Economic Affairs",
    photo: "/img/IMG-20250916-WA0078.jpg"
  },
  {
    country: "South Africa",
    delegate: "Naledi Mokoena",
    role: "Chief Advisor, Trade and Industrial Cooperation",
    photo: "/img/IMG-20250916-WA0090.jpg"
  },
  {
    country: "Egypt",
    delegate: "Karim El-Sayed",
    role: "Senior Delegate, Infrastructure Finance",
    photo: "/img/IMG-20250916-WA0104.jpg"
  },
  {
    country: "Ethiopia",
    delegate: "Meron Bekele",
    role: "Commissioner, Innovation and Industry",
    photo: "/img/IMG-20250916-WA0107.jpg"
  },
  {
    country: "Iran",
    delegate: "Amir Hosseini",
    role: "Special Envoy, Energy and Transit Corridors",
    photo: "/img/IMG-20250916-WA0035.jpg"
  },
  {
    country: "United Arab Emirates",
    delegate: "Noora Al Mansoori",
    role: "Deputy Undersecretary, Future Economy",
    photo: "/img/IMG-20250916-WA0039.jpg"
  },
  {
    country: "Saudi Arabia",
    delegate: "Faisal Al Harbi",
    role: "Advisor, Energy and Industrial Transition",
    photo: "/img/IMG-20250916-WA0079.jpg"
  },
  {
    country: "Indonesia",
    delegate: "Raka Pradana",
    role: "Head Delegate, Strategic Partnerships",
    photo: "/img/IMG-20250916-WA0186.jpg"
  }
];

export const news = [
  {
    date: "24 March 2026",
    title: "Kerala Session Framework Approved for BRICS Preventive Medicine Conference",
    image: "/img/IMG-20250916-WA0184.jpg",
    summary:
      "Organizing teams confirmed the plenary format and interregional tracks for the November 2026 conference in Kumarakom."
  },
  {
    date: "20 March 2026",
    title: "Secretariat Confirms Ministerial Program for Finance and Trade Tracks",
    image: "/img/IMG-20250916-WA0034.jpg",
    summary:
      "Delegations approved a coordinated agenda focused on investment facilitation and resilient growth instruments."
  },
  {
    date: "15 March 2026",
    title: "Expert Dialogue Expanded Practical Tracks in Traditional Medicine",
    image: "/img/IMG-20250916-WA0089.jpg",
    summary:
      "Speakers aligned on standards, education, and clinical exchange formats for BRICS preventive medicine cooperation."
  },
  {
    date: "11 March 2026",
    title: "Draft Charter Presented for BRICS Network of Medical Centers",
    image: "/img/IMG-20250916-WA0102.jpg.webp",
    summary:
      "Working groups presented governance principles for cross-border collaboration among clinics and research institutions."
  },
  {
    date: "08 March 2026",
    title: "Joint Brief Released on Climate Transition and Energy Security Cooperation",
    image: "/img/IMG-20250916-WA0029.jpg",
    summary:
      "Member teams aligned initial priorities on grid resilience, transition financing, and clean technology adoption."
  }
];

export const sponsors: Sponsor[] = [
  {
    name: "Reuters",
    logo: "/sponsors/reuters.svg",
    website: "https://www.reuters.com"
  },
  {
    name: "BBC News",
    logo: "/sponsors/bbc.svg",
    website: "https://www.bbc.com/news"
  },
  {
    name: "Bloomberg",
    logo: "/sponsors/bloomberg.svg",
    website: "https://www.bloomberg.com"
  },
  {
    name: "CNBC",
    logo: "/sponsors/cnbc.svg",
    website: "https://www.cnbc.com"
  },
  {
    name: "Al Jazeera",
    logo: "/sponsors/aljazeera.svg",
    website: "https://www.aljazeera.com"
  },
  {
    name: "NDTV",
    logo: "/sponsors/ndtv.svg",
    website: "https://www.ndtv.com"
  }
];

export const venues: Venue[] = [
  {
    name: "Leaders' Summit",
    city: "New Delhi",
    address: "Bharat Mandapam Convention Centre, Pragati Maidan, New Delhi 110001",
    lat: 28.6169,
    lng: 77.2453
  },
  {
    name: "Finance Track",
    city: "Mumbai",
    address: "Jio World Convention Centre, Bandra Kurla Complex, Mumbai 400051",
    lat: 19.0608,
    lng: 72.8626
  },
  {
    name: "Innovation Pavilion",
    city: "Bengaluru",
    address: "Bangalore International Exhibition Centre, Tumkur Road, Bengaluru 562123",
    lat: 13.0438,
    lng: 77.5032
  },
  {
    name: "Cultural & Diplomatic Program",
    city: "Goa",
    address: "Dr. Shyama Prasad Mukherjee Indoor Stadium, Taleigao, Goa 403002",
    lat: 15.4909,
    lng: 73.8278
  }
];

export const forumInfoRu = {
  title: "Форум лидеров БРИКС Индия 2026",
  eventStartIso: "2026-10-14T09:00:00+05:30",
  subtitle:
    "Официальная площадка саммита для координации политики, инвестиционного диалога и многосторонних партнерств.",
  date: "14-16 октября 2026",
  location: "Bharat Mandapam, Нью-Дели, Республика Индия",
  hostedBy: "Международный оргкомитет по превентивной медицине",
  theme: "Строим устойчивость и инновации, сотрудничество и устойчивое развитие",
  description:
    "Сайт следует официальной повестке BRICS 2026 и объединяет делегации, институты, СМИ и стратегических партнеров в едином информационном пространстве.",
  mission:
    "Продвигать практические договоренности в сфере финансов, инфраструктуры, инноваций, торговли, здравоохранения и климатической устойчивости.",
  article:
    "С 14 по 16 октября 2026 года делегации стран БРИКС и партнерских институтов соберутся в Нью-Дели на Форум лидеров БРИКС Индия 2026. Программа объединит парламентариев, бизнес, исследовательские центры, общественные организации и экспертов для выработки совместных решений по ключевым глобальным вопросам.",
  article2:
    "Форум проходит под темой «Строим устойчивость и инновации, сотрудничество и устойчивое развитие» и нацелен на практические результаты. В программу входят пленарные сессии высокого уровня, тематические панели, экспертные круглые столы и двусторонние встречи.",
  logoUrl:
    "https://www.brics2026.gov.in/wp-content/uploads/2025/12/brics-logo-2026-01-2.svg",
  officialWebsite: "https://www.brics2026.gov.in/"
};

export const pillarsRu: Pillar[] = [
  {
    title: "Устойчивость",
    description:
      "Укрепление надежных цепочек поставок, механизмов реагирования и координации по продовольственной, энергетической и водной безопасности."
  },
  {
    title: "Инновации",
    description:
      "Развитие сотрудничества по цифровой инфраструктуре, регулированию ИИ, deep-tech и инклюзивным инновационным экосистемам."
  },
  {
    title: "Сотрудничество",
    description:
      "Расширение институциональных механизмов между странами-участницами, партнерами и международными площадками."
  },
  {
    title: "Устойчивое развитие",
    description:
      "Ускорение климатического финансирования, проектов энергетического перехода и внедрения зеленого роста."
  }
];

export const goalsRu = [
  "Достигать межгосударственных договоренностей с измеримыми показателями реализации.",
  "Поддерживать региональные промышленные партнерства и трансграничные инвестиции.",
  "Повышать устойчивость систем здравоохранения и координировать R&D программы.",
  "Развивать финансовую доступность через совместимую цифровую платежную инфраструктуру.",
  "Обеспечивать сбалансированный рост на основе инноваций, устойчивого развития и социальной справедливости."
];

export const keyTopicsRu = [
  "Торговля, инвестиции и финансовая архитектура",
  "Цифровая публичная инфраструктура и регулирование ИИ",
  "Энергетическая безопасность, климатический переход и зеленые финансы",
  "Здравоохранение и биофармацевтическое сотрудничество",
  "Промышленные коридоры и логистическая связность",
  "Городская устойчивость, умная мобильность и чистая инфраструктура"
];

export const bricsCountriesRu: BricsCountry[] = [
  { name: "Бразилия", code: "br" },
  { name: "Россия", code: "ru" },
  { name: "Индия", code: "in" },
  { name: "Китай", code: "cn" },
  { name: "Южная Африка", code: "za" },
  { name: "Египет", code: "eg" },
  { name: "Эфиопия", code: "et" },
  { name: "Иран", code: "ir" },
  { name: "ОАЭ", code: "ae" },
  { name: "Саудовская Аравия", code: "sa" },
  { name: "Индонезия", code: "id" }
];

export const participantsRu: Participant[] = [
  {
    country: "Бразилия",
    delegate: "Gabriela Lima",
    role: "Национальный координатор по экономической дипломатии",
    photo: "/img/IMG-20250916-WA0034.jpg"
  },
  {
    country: "Россия",
    delegate: "Sergey Antonov",
    role: "Заместитель спецпредставителя по партнерствам развития",
    photo: "/img/IMG-20250916-WA0102.jpg.webp"
  },
  {
    country: "Индия",
    delegate: "Ananya Rao",
    role: "Руководитель секретариата BRICS India 2026",
    photo: "/img/IMG-20250916-WA0037.jpg"
  },
  {
    country: "Китай",
    delegate: "Zhang Wei",
    role: "Директор по международным экономическим вопросам",
    photo: "/img/IMG-20250916-WA0078.jpg"
  },
  {
    country: "Южная Африка",
    delegate: "Naledi Mokoena",
    role: "Главный советник по торговому и промышленному сотрудничеству",
    photo: "/img/IMG-20250916-WA0090.jpg"
  },
  {
    country: "Египет",
    delegate: "Karim El-Sayed",
    role: "Старший делегат по инфраструктурному финансированию",
    photo: "/img/IMG-20250916-WA0104.jpg"
  },
  {
    country: "Эфиопия",
    delegate: "Meron Bekele",
    role: "Комиссар по инновациям и промышленности",
    photo: "/img/IMG-20250916-WA0107.jpg"
  },
  {
    country: "Иран",
    delegate: "Amir Hosseini",
    role: "Спецпредставитель по энергетике и транспортным коридорам",
    photo: "/img/IMG-20250916-WA0035.jpg"
  },
  {
    country: "ОАЭ",
    delegate: "Noora Al Mansoori",
    role: "Заместитель министра по экономике будущего",
    photo: "/img/IMG-20250916-WA0039.jpg"
  },
  {
    country: "Саудовская Аравия",
    delegate: "Faisal Al Harbi",
    role: "Советник по энергетическому и промышленному переходу",
    photo: "/img/IMG-20250916-WA0079.jpg"
  },
  {
    country: "Индонезия",
    delegate: "Raka Pradana",
    role: "Глава делегации по стратегическим партнерствам",
    photo: "/img/IMG-20250916-WA0186.jpg"
  }
];

export const newsRu = [
  {
    date: "24 марта 2026",
    title: "Утверждена рамка сессий в Керале для конференции по превентивной медицине",
    image: "/img/IMG-20250916-WA0184.jpg",
    summary:
      "Оргкомитет согласовал структуру пленарных и межрегиональных треков конференции в Кумаракоме в ноябре 2026 года."
  },
  {
    date: "20 марта 2026",
    title: "Секретариат утвердил министерскую программу по финансам и торговле",
    image: "/img/IMG-20250916-WA0034.jpg",
    summary:
      "Делегации согласовали повестку, ориентированную на инвестиционное взаимодействие и устойчивый экономический рост."
  },
  {
    date: "15 марта 2026",
    title: "Экспертный диалог расширил практические треки по традиционной медицине",
    image: "/img/IMG-20250916-WA0089.jpg",
    summary:
      "Участники согласовали подходы по стандартам, образованию и клиническому обмену в рамках кооперации стран БРИКС."
  },
  {
    date: "11 марта 2026",
    title: "Представлен проект устава Сети центров медицины стран БРИКС",
    image: "/img/IMG-20250916-WA0102.jpg.webp",
    summary:
      "Рабочие группы представили принципы управления для сотрудничества клиник и исследовательских институтов."
  },
  {
    date: "08 марта 2026",
    title: "Опубликован совместный бриф по климату и энергобезопасности",
    image: "/img/IMG-20250916-WA0029.jpg",
    summary:
      "Страны-участницы согласовали приоритеты по устойчивости энергосистем и финансированию перехода к чистым технологиям."
  }
];

export const venuesRu: Venue[] = [
  {
    name: "Саммит лидеров",
    city: "Нью-Дели",
    address: "Bharat Mandapam Convention Centre, Pragati Maidan, Нью-Дели 110001",
    lat: 28.6169,
    lng: 77.2453
  },
  {
    name: "Финансовый трек",
    city: "Мумбаи",
    address: "Jio World Convention Centre, Bandra Kurla Complex, Mumbai 400051",
    lat: 19.0608,
    lng: 72.8626
  },
  {
    name: "Инновационный павильон",
    city: "Бенгалуру",
    address: "Bangalore International Exhibition Centre, Tumkur Road, Bengaluru 562123",
    lat: 13.0438,
    lng: 77.5032
  },
  {
    name: "Культурно-дипломатическая программа",
    city: "Гоа",
    address: "Dr. Shyama Prasad Mukherjee Indoor Stadium, Taleigao, Goa 403002",
    lat: 15.4909,
    lng: 73.8278
  }
];

export type ConferenceData = {
  title: string;
  subtitle: string;
  when: string;
  where: string;
  format: string;
  invite: string;
  about: string[];
  goals: string[];
  program: string[];
  opportunities: string[];
  organizers: string[];
};

export const conferenceRu: ConferenceData = {
  title: "Настоящее и будущее превентивной медицины",
  subtitle: "Международная конференция стран БРИКС",
  when: "ноябрь 2026 года",
  where:
    "Кумараком, Коттаям, штат Керала (Индия)",
  format: "Очный формат + онлайн-трансляция ключевых сессий",
  invite:
    "Приглашаем к диалогу лидеров бизнеса, дипломатов, экспертов по международным отношениям и организаторов событий.",
  about: [
    "В ноябре 2026 года в Коттаяме (штат Керала, Индия) состоится международная конференция «Настоящее и будущее превентивной медицины / The Present and Future of Preventive Medicine». Мероприятие пройдет в очном формате на площадке парламента штата с онлайн-трансляцией ключевых сессий и выездными визитами в ведущие аюрведические центры Кералы.",
    "Конференция станет первым практическим шагом по запуску Сети центров традиционной и превентивной медицины БРИКС и развитию концепции «оздоровительных хабов» - центров интегративной медицины, объединяющих традиционные практики и современные технологии. Особое внимание будет уделено проекту «Оздоровительный хаб БРИКС» в Республике Адыгея и межрегиональному сотрудничеству Адыгеи, штата Керала (Индия) и провинции Фуцзянь (КНР)."
  ],
  goals: [
    "Учреждение Сети центров традиционной и превентивной медицины стран БРИКС (клиники, санатории, исследовательские и образовательные учреждения).",
    "Заключение межрегиональных соглашений, включая треки Адыгея-Керала и трехстороннее партнерство с провинцией Фуцзянь (КНР).",
    "Разработка дорожной карты интеграции адыгских, аюрведических, сиддха и китайских практик в санаторно-курортную систему.",
    "Привлечение инвестиций в оздоровительные хабы и центры интегративной медицины.",
    "Создание B2B-платформы между производителями натуральной продукции, поставщиками сырья, туроператорами и клиниками.",
    "Укрепление устойчивости систем здравоохранения стран-участниц через развитие традиционной и превентивной медицины."
  ],
  program: [
    "Пленарная сессия «Традиционная медицина стран БРИКС: вызовы и перспективы интеграции» с участием высоких гостей и представителей министерств.",
    "Сессии по региональным кластерам традиционной медицины, включая презентацию концепции «Оздоровительного хаба БРИКС» в Адыгее.",
    "Сессии по стандартизации и качеству традиционных практик, инвестициям в wellness-инфраструктуру, образованию и науке для интегративной медицины.",
    "Круглый стол «Сеть центров традиционной медицины БРИКС — от идеи к реализации» с обсуждением устава сети и подписанием меморандумов.",
    "Выездные сессии в ведущие аюрведические резорты и исследовательские центры Кералы для обмена опытом."
  ],
  opportunities: [
    "Участие в пленарном заседании.",
    "Организация тематических side-events.",
    "Networking в Клубе предпринимателей БРИКС.",
    "Презентация проектных инициатив по гуманитарному и культурному обмену."
  ],
  organizers: [
    "Совет БРИКС по традиционной и превентивной медицине (создан в сентябре 2025 года).",
    "Международный союз отцов (соорганизатор, платформа по семейным ценностям и здоровью)."
  ]
};

export const organizingCommittee: CommitteeMember[] = [
  {
    name: "Dmitry Kuznetsov",
    role: "Chair of the Organizing Committee",
    photo: "/img/IMG-20250916-WA0104.jpg"
  },
  {
    name: "Chandy Oommen",
    role: "Organizing Committee Member",
    photo: "/img/IMAGE%202026-03-29%2003:37:26.jpg"
  },
  {
    name: "Maria Maryasova",
    role: "Communications and Public Relations Coordinator",
    photo: "/img/1753788699mir08391.jpg"
  },
  {
    name: "Vladimir Zuev Greisman",
    role: "Coordinator for International Programs",
    photo: "/img/IMG-20250916-WA0187.jpg"
  }
];

export const organizingCommitteeRu: CommitteeMember[] = [
  {
    name: "Дмитрий Кузнецов",
    role: "Председатель оргкомитета",
    photo: "/img/IMG-20250916-WA0104.jpg"
  },
  {
    name: "Чанди Ооммен",
    role: "Член оргкомитета",
    photo: "/img/IMAGE%202026-03-29%2003:37:26.jpg"
  },
  {
    name: "Мария Марьясова",
    role: "Координатор по коммуникациям и связям с общественностью",
    photo: "/img/1753788699mir08391.jpg"
  },
  {
    name: "Зуев Владимир Грейсман",
    role: "Координатор международных программ",
    photo: "/img/IMG-20250916-WA0187.jpg"
  }
];

export const conferenceEn: ConferenceData = {
  title:
    "International Conference: The Present and Future of Preventive Medicine",
  subtitle: "Under India's BRICS 2026 Chairmanship",
  when: "November 2026",
  where:
    "Kumarakom, Kottayam, Kerala (India); main venue — Kerala State Parliament, with field sessions in leading Ayurveda centers",
  format: "In-person format with online broadcasting of key sessions",
  invite:
    "We invite business leaders, diplomats, international relations experts, and event organizers to join the dialogue.",
  about: [
    "The conference is positioned as the first practical step to implement decisions of the II BRICS Forum " +
      "Traditional Values" +
      " (Brasilia, September 2025), including the launch of the BRICS Council on Preventive and Traditional Medicine.",
    "Kerala was selected as a global hub of Ayurveda and Siddha medicine. Participation of the Republic of Adygea (Russia) highlights knowledge exchange in longevity, phytotherapy, apitherapy, and balneology.",
    "The event follows the BRICS 2026 slogan " +
      "Building for Resilience, Innovation, Cooperation and Sustainability" +
      " and the principle " +
      "Humanity First" +
      "."
  ],
  goals: [
    "Establish a BRICS Network of Traditional and Preventive Medicine Centers across clinics, sanatoriums, research and education institutions.",
    "Conclude interregional cooperation agreements, including Adygea-Kerala and a trilateral track with Fujian Province (PRC).",
    "Develop a roadmap to integrate Adyghe, Ayurvedic, Siddha, and Chinese practices into health resort infrastructure.",
    "Attract investments into wellness hubs and integrative medicine centers.",
    "Create a B2B platform connecting natural product manufacturers, suppliers, tour operators, and clinics.",
    "Increase resilience of national healthcare systems through preventive and traditional medicine cooperation."
  ],
  program: [
    "Plenary session on BRICS traditional medicine: integration challenges and opportunities.",
    "Sessions on regional clusters, including the BRICS Wellness Hub concept in Adygea.",
    "Sessions on standardization and quality, investments in wellness centers, and science and education for integrative medicine.",
    "Roundtable on the BRICS Network of Traditional Medicine Centers: charter discussion and memorandum signing.",
    "Field sessions in leading Kerala Ayurveda resorts and research centers."
  ],
  opportunities: [
    "Participation in the plenary session.",
    "Organization of thematic side-events.",
    "Networking in the BRICS Entrepreneurs Club.",
    "Presentation of project initiatives in humanitarian and cultural exchange."
  ],
  organizers: [
    "BRICS Council on Traditional and Preventive Medicine (established September 2025).",
    "International Union of Fathers (co-organizer, family values and health platform)."
  ]
};
