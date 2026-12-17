// Общие данные и интерактивная модель БизФит (МФЦ для бизнеса)
// Используется всеми тремя вариантами прототипа для честного сравнения UX и визуального языка.

window.BIZFIT_DATA = {
  company: {
    name: "ООО «Вектор Логистика»",
    inn: "7724418920",
    ogrn: "1187746519204",
    segment: "Малый бизнес · 28 сотрудников",
    revenue: "142 млн ₽ / год",
    owner: "Алексей Громов",
    curator: "Марина Соколова",
    curatorRole: "Трекер-куратор БизФит",
    planId: "club",
    activeGoalId: "goal-tenders",
    memberSince: "12 октября 2026",
    nextCharge: "12 января 2027",
    coworkingLeft: 5,
    coworkingTotal: 8,
    slotsLeft: 2,
    slotsTotal: 4
  },

  goalTracks: [
    {
      id: "goal-tenders",
      title: "Выйти на тендеры и взять первые контракты",
      horizon: "60 дней",
      targetMetric: "Первые 2–3 контракта по 44-ФЗ / 223-ФЗ на сумму от 5 млн ₽",
      summary: "Пошаговый маршрут от проверки компании и настройки ЕИС до подачи заявок и подписания контрактов.",
      departments: ["Закупки и тендеры", "Право и юрбезопасность", "Финансы", "Бухгалтерия"],
      steps: [
        { id: "t1", title: "Пройти «Бизнес-InBody» и проверить компанию на допуск к торгам", dept: "Закупки и тендеры", deptId: "tenders", format: "Входит в подписку", done: true },
        { id: "t2", title: "Проверить налоговую чистоту и отсутствие блокировок по 1С", dept: "Бухгалтерия", deptId: "accounting", format: "Входит в подписку", done: true },
        { id: "t3", title: "Получить ЭЦП, пройти регистрацию в ЕИС и на 8 федеральных ЭТП", dept: "Закупки и тендеры", deptId: "tenders", format: "Проект · 18 000 ₽", done: false },
        { id: "t4", title: "Рассчитать маржинальность лотов и лимит на банковские гарантии", dept: "Финансы", deptId: "finance", format: "Слот с экспертом", done: false },
        { id: "t5", title: "Проверить проекты контрактов на скрытые штрафы и риски РНП", dept: "Право и юрбезопасность", deptId: "legal", format: "Входит в подписку", done: false },
        { id: "t6", title: "Подать первые 5–8 заявок в сопровождении тендерного специалиста", dept: "Закупки и тендеры", deptId: "tenders", format: "Сопровождение · 40 500 ₽/мес", done: false }
      ]
    },
    {
      id: "goal-profit",
      title: "Навести порядок в деньгах и вырасти в прибыли",
      horizon: "45 дней",
      targetMetric: "Убрать кассовые разрывы и увеличить чистую прибыль на 15–25%",
      summary: "Связка управленческого учёта, налоговой оптимизации и контроля маржинальности по сделкам.",
      departments: ["Финансы", "Бухгалтерия", "Маркетинг и продажи", "IT, интеграции и ИИ"],
      steps: [
        { id: "p1", title: "Собрать ДДС и платёжный календарь на 30 дней вперёд", dept: "Финансы", deptId: "finance", format: "Слот с экспертом", done: true },
        { id: "p2", title: "Поставить отчёт ОПиУ и найти убыточные направления", dept: "Финансы", deptId: "finance", format: "Проект · 35 000 ₽", done: false },
        { id: "p3", title: "Провести сверку налоговой нагрузки и законных льгот", dept: "Бухгалтерия", deptId: "accounting", format: "Входит в подписку", done: false },
        { id: "p4", title: "Пересчитать юнит-экономику и стоимость привлечения клиента", dept: "Маркетинг и продажи", deptId: "marketing", format: "Слот с экспертом", done: false },
        { id: "p5", title: "Автоматизировать выгрузку банков и 1С в управленческий дашборд", dept: "IT, интеграции и ИИ", deptId: "it", format: "Проект · 45 000 ₽", done: false }
      ]
    },
    {
      id: "goal-sales",
      title: "Увеличить продажи и выстроить системный маркетинг",
      horizon: "60 дней",
      targetMetric: "Прогнозируемый поток лидов и рост выручки от +30%",
      summary: "От упаковки оффера и CRM до стабильного трафика и управляемого отдела продаж.",
      departments: ["Маркетинг и продажи", "IT, интеграции и ИИ", "HR и команда", "Финансы"],
      steps: [
        { id: "s1", title: "Разобрать текущую воронку продаж и точки потери лидов", dept: "Маркетинг и продажи", deptId: "marketing", format: "Входит в подписку", done: true },
        { id: "s2", title: "Связать сайт, телефонию и заявки в единую CRM", dept: "IT, интеграции и ИИ", deptId: "it", format: "Проект · 45 000 ₽", done: false },
        { id: "s3", title: "Упаковать коммерческое предложение и запустить 2 канала трафика", dept: "Маркетинг и продажи", deptId: "marketing", format: "Сопровождение · 75 000 ₽/мес", done: false },
        { id: "s4", title: "Подобрать 2 сильных менеджеров и утвердить систему KPI", dept: "HR и команда", deptId: "hr", format: "Проект · 40 000 ₽", done: false },
        { id: "s5", title: "Подключить ИИ-ассистента для первичной квалификации заявок 24/7", dept: "IT, интеграции и ИИ", deptId: "it", format: "Проект · 55 000 ₽", done: false }
      ]
    },
    {
      id: "goal-safety",
      title: "Защитить бизнес от рисков, штрафов и проверок",
      horizon: "30 дней",
      targetMetric: "Закрыть критические юридические, налоговые и кадровые уязвимости",
      summary: "Комплексная диспансеризация договоров, базы 1С, персональных данных и кадров.",
      departments: ["Право и юрбезопасность", "Бухгалтерия", "HR и команда"],
      steps: [
        { id: "r1", title: "Проверить ключевые договоры с клиентами и поставщиками", dept: "Право и юрбезопасность", deptId: "legal", format: "Входит в подписку", done: true },
        { id: "r2", title: "Аудит базы 1С и рисков по требованиям ФНС / 115-ФЗ", dept: "Бухгалтерия", deptId: "accounting", format: "Разово · 15 000 ₽", done: false },
        { id: "r3", title: "Привести сайт и обработку данных в соответствие с 152-ФЗ", dept: "Право и юрбезопасность", deptId: "legal", format: "Проект · 25 000 ₽", done: false },
        { id: "r4", title: "Провести кадровый аудит и закрыть риски по ГПХ / самозанятым", dept: "HR и команда", deptId: "hr", format: "Слот с экспертом", done: false }
      ]
    },
    {
      id: "goal-scale",
      title: "Собрать команду и выйти из операционки",
      horizon: "90 дней",
      targetMetric: "Освободить 15+ часов в неделю собственнику и передать рутину системе",
      summary: "Оргструктура, найм ключевых руководителей, автоматизация процессов и контроль по цифрам.",
      departments: ["HR и команда", "IT, интеграции и ИИ", "Финансы"],
      steps: [
        { id: "c1", title: "Зафиксировать оргструктуру и узкие места собственника", dept: "HR и команда", deptId: "hr", format: "Слот с экспертом", done: true },
        { id: "c2", title: "Найти и адаптировать операционного руководителя / РОПа", dept: "HR и команда", deptId: "hr", format: "Проект · 40 000 ₽", done: false },
        { id: "c3", title: "Автоматизировать рутинные отчёты, счета и согласования", dept: "IT, интеграции и ИИ", deptId: "it", format: "Проект · 45 000 ₽", done: false },
        { id: "c4", title: "Настроить еженедельную панель ключевых метрик для владельца", dept: "Финансы", deptId: "finance", format: "Сопровождение · 60 000 ₽/мес", done: false }
      ]
    }
  ],

  plans: [
    {
      id: "start",
      name: "Старт",
      price: 3000,
      period: "в месяц",
      summary: "Онлайн-кабинет и базовая диагностика",
      features: [
        "Личный кабинет и профиль компании по ИНН",
        "Диагностика «Бизнес-InBody» раз в полгода",
        "1 экспресс-разбор с экспертом в месяц",
        "База шаблонов и ИИ-ассистент (базовый лимит)",
        "Скидка 5% на услуги 7 направлений"
      ]
    },
    {
      id: "club",
      name: "Клуб",
      price: 5000,
      period: "в месяц",
      summary: "Оптимальный формат: онлайн + коворкинг",
      features: [
        "Квартальная диагностика и дорожная карта",
        "4 экспресс-разбора по любым направлениям в месяц",
        "8 визитов в коворкинг-зону в месяц по QR-пропуску",
        "Расширенный ИИ-ассистент с учётом профиля компании",
        "Скидка 10% на сопровождение по всем направлениям"
      ]
    },
    {
      id: "business",
      name: "Бизнес",
      price: 7000,
      period: "в месяц",
      summary: "Безлимитный коворкинг и выделенный трекер",
      features: [
        "Личный трекер и квартальный разбор с руководством",
        "До 7 слотов к экспертам в месяц с приоритетом",
        "Безлимитный коворкинг + 6 часов переговорной",
        "Безлимитный ИИ-ассистент и мониторинг рисков/тендеров",
        "Скидка 15% на сопровождение и приоритетный SLA"
      ]
    }
  ],

  directions: [
    {
      id: "tenders",
      name: "Закупки и тендеры",
      short: "Тендеры",
      score: 42,
      status: "critical",
      statusLabel: "Точка роста",
      lead: "Дмитрий Карпов",
      clubIncluded: "Подбор 5 релевантных тендеров и разбор документации",
      summary: "Выход на 44-ФЗ, 223-ФЗ и коммерческие торги под ключ",
      packages: [
        { name: "Тендерный аудит и настройка ЭЦП/ЕИС", price: "18 000 ₽", type: "Разово" },
        { name: "Тендерное сопровождение (до 8 заявок)", price: "45 000 ₽/мес", type: "Сопровождение" }
      ],
      question: "Участвует ли компания системно в тендерах по 44-ФЗ / 223-ФЗ?",
      options: [
        { label: "Не участвуем, нет понимания с чего начать", score: 30 },
        { label: "Пробовали разово, но проигрываем или бросаем", score: 55 },
        { label: "Выстроен системный отдел и план побед", score: 90 }
      ]
    },
    {
      id: "finance",
      name: "Финансы",
      short: "Финансы",
      score: 58,
      status: "warning",
      statusLabel: "Нужен порядок",
      lead: "Елена Воронова",
      clubIncluded: "Экспресс-разбор ДДС и кассовых разрывов (30 мин)",
      summary: "Управленческий учёт, платёжный календарь, привлечение финансирования",
      packages: [
        { name: "Постановка ДДС и ОПиУ за 14 дней", price: "35 000 ₽", type: "Проект" },
        { name: "Финансовый директор на аутсорсе", price: "60 000 ₽/мес", type: "Сопровождение" }
      ],
      question: "Есть ли у вас актуальные ОПиУ, ДДС и платёжный календарь?",
      options: [
        { label: "Смотрим только остаток на расчётном счёте", score: 35 },
        { label: "Ведём таблицы вручную, но данные запаздывают", score: 60 },
        { label: "Автоматизированный учёт и план-факт каждый месяц", score: 92 }
      ]
    },
    {
      id: "legal",
      name: "Право и юрбезопасность",
      short: "Право",
      score: 64,
      status: "warning",
      statusLabel: "Есть риски",
      lead: "Сергей Морозов",
      clubIncluded: "Проверка 2 договоров и экспресс-оценка рисков в месяц",
      summary: "Договорная база, защита активов, претензии, проверки и 152-ФЗ",
      packages: [
        { name: "Аудит договоров и корпоративных рисков", price: "25 000 ₽", type: "Проект" },
        { name: "Абонентский юрист для бизнеса", price: "30 000 ₽/мес", type: "Сопровождение" }
      ],
      question: "Насколько защищены договоры с клиентами, поставщиками и партнёрами?",
      options: [
        { label: "Используем шаблоны из интернета", score: 40 },
        { label: "Базовые договоры есть, но давно не обновлялись", score: 65 },
        { label: "Юрист проверяет сделки, риски закрыты", score: 90 }
      ]
    },
    {
      id: "accounting",
      name: "Бухгалтерия",
      short: "Бухучёт",
      score: 86,
      status: "good",
      statusLabel: "В норме",
      lead: "Ольга Белова",
      clubIncluded: "Сверка налоговой нагрузки и календарь отчётности",
      summary: "Ведение учёта, оптимизация налогов в рамках закона, ответы на требования ФНС",
      packages: [
        { name: "Экспресс-аудит базы 1С и налоговых рисков", price: "15 000 ₽", type: "Разово" },
        { name: "Полное бухгалтерское сопровождение", price: "28 000 ₽/мес", type: "Сопровождение" }
      ],
      question: "Как сейчас устроен бухгалтерский и налоговый учёт?",
      options: [
        { label: "Бывают просрочки, штрафы и блокировки счетов", score: 35 },
        { label: "Отчётность сдаётся, но налоги не оптимизированы", score: 70 },
        { label: "Всё в срок, прозрачный расчёт налоговой нагрузки", score: 90 }
      ]
    },
    {
      id: "marketing",
      name: "Маркетинг и продажи",
      short: "Маркетинг",
      score: 52,
      status: "warning",
      statusLabel: "Нестабильно",
      lead: "Артём Лисицын",
      clubIncluded: "Разбор воронки продаж и аудит рекламных каналов",
      summary: "Лидогенерация, упаковка оффера, построение отдела продаж и CRM",
      packages: [
        { name: "Аудит воронки и план роста продаж на 90 дней", price: "29 000 ₽", type: "Проект" },
        { name: "Системный маркетинг и трафик под ключ", price: "75 000 ₽/мес", type: "Сопровождение" }
      ],
      question: "Насколько предсказуемо поступают новые заявки и сделки?",
      options: [
        { label: "В основном сарафанное радио, поток нестабильный", score: 40 },
        { label: "Реклама работает, но нет сквозной аналитики", score: 65 },
        { label: "Прогнозируемый поток лидов и понятная цена клиента", score: 90 }
      ]
    },
    {
      id: "hr",
      name: "HR и команда",
      short: "HR",
      score: 71,
      status: "good",
      statusLabel: "Стабильно",
      lead: "Наталья Жукова",
      clubIncluded: "Разбор 1 сложной вакансии и профиля кандидата",
      summary: "Подбор ключевых сотрудников, система мотивации, кадровый учёт",
      packages: [
        { name: "Точечный подбор специалиста / руководителя", price: "40 000 ₽", type: "Проект" },
        { name: "HR-сопровождение и кадровое делопроизводство", price: "32 000 ₽/мес", type: "Сопровождение" }
      ],
      question: "Как решается найм, адаптация и удержание сотрудников?",
      options: [
        { label: "Вакансии закрываются месяцами, высокая текучка", score: 40 },
        { label: "Нанимаем сами, системы мотивации и KPI нет", score: 70 },
        { label: "Воронка найма, адаптация и понятные KPI работают", score: 90 }
      ]
    },
    {
      id: "it",
      name: "IT, интеграции и ИИ",
      short: "IT и ИИ",
      score: 48,
      status: "critical",
      statusLabel: "Ручной труд",
      lead: "Игорь Савельев",
      clubIncluded: "Аудит рутинных процессов и карта автоматизации",
      summary: "Внедрение CRM, интеграции 1С/сайта/телефонии, ИИ-агенты для рутины",
      packages: [
        { name: "Интеграция CRM + телефония + заявки с сайта", price: "45 000 ₽", type: "Проект" },
        { name: "Внедрение ИИ-ассистента для продаж и поддержки", price: "55 000 ₽", type: "Проект" }
      ],
      question: "Насколько автоматизированы заявки, документы и рутинные операции?",
      options: [
        { label: "Почти всё вручную в чатах и таблицах", score: 35 },
        { label: "Есть отдельные сервисы, но они не связаны", score: 60 },
        { label: "Единая CRM, автодокументы и ИИ-инструменты", score: 92 }
      ]
    }
  ],

  requests: [
    {
      id: "BF-1042",
      direction: "Закупки и тендеры",
      title: "Подбор тендеров по логистике на Q1 2027 и проверка требований",
      owner: "Дмитрий Карпов",
      status: "КП на согласовании",
      stage: "offer",
      updated: "Сегодня, 11:20",
      offerAmount: "40 500 ₽/мес",
      offerDiscount: "с учётом клубной скидки 10%"
    },
    {
      id: "BF-1038",
      direction: "Право и юрбезопасность",
      title: "Проверка договора поставки с федеральной сетью",
      owner: "Сергей Морозов",
      status: "В работе",
      stage: "active",
      updated: "Вчера, 17:45",
      offerAmount: "Входит в подписку «Клуб»",
      offerDiscount: ""
    },
    {
      id: "BF-1029",
      direction: "IT, интеграции и ИИ",
      title: "Связать заявки с сайта и 1С с уведомлениями в Telegram",
      owner: "Игорь Савельев",
      status: "Назначен разбор",
      stage: "scheduled",
      updated: "15 дек, 14:10",
      offerAmount: "Слот 19 дек, 15:00",
      offerDiscount: ""
    }
  ],

  coworkingSlots: [
    { id: "desk-open", name: "Рабочее место в открытой зоне", meta: "Доступно 14 мест · Wi-Fi, кофе, принтер", cost: "1 визит из квоты" },
    { id: "room-a", name: "Переговорная «Север» (до 6 чел.)", meta: "Экран 65\", доска, ВКС · 2 часа", cost: "Включено в тариф «Бизнес» или 1 500 ₽" },
    { id: "room-b", name: "Кабинет для разбора с экспертом", meta: "Приватная комната · 1 час", cost: "Бесплатно при записи к эксперту" }
  ],

  // Данные для режима «Панель управления (Руководитель ДВК)»
  admin: {
    metrics: [
      { label: "Активных резидентов", value: "148", delta: "+24 за месяц" },
      { label: "Подписки (MRR)", value: "742 000 ₽", delta: "+18% к ноябрю" },
      { label: "Выручка с сопровождения", value: "3 480 000 ₽", delta: "Конверсия 34%" },
      { label: "Отток (Churn)", value: "4,1%", delta: "−1,2 п.п. к ноябрю" }
    ],
    funnelByDirection: [
      { name: "Закупки и тендеры", slots: 46, offers: 28, deals: 16, revenue: "820 000 ₽", share: 88 },
      { name: "Бухгалтерия", slots: 38, offers: 24, deals: 15, revenue: "640 000 ₽", share: 72 },
      { name: "IT, интеграции и ИИ", slots: 34, offers: 19, deals: 11, revenue: "610 000 ₽", share: 68 },
      { name: "Право и юрбезопасность", slots: 41, offers: 21, deals: 12, revenue: "490 000 ₽", share: 56 },
      { name: "Финансы", slots: 29, offers: 17, deals: 9, revenue: "450 000 ₽", share: 52 },
      { name: "Маркетинг и продажи", slots: 25, offers: 14, deals: 6, revenue: "310 000 ₽", share: 38 },
      { name: "HR и команда", slots: 18, offers: 9, deals: 4, revenue: "160 000 ₽", share: 22 }
    ],
    residents: [
      { company: "ООО «Вектор Логистика»", inn: "7724418920", plan: "Клуб · 5 000 ₽", index: 60, goal: "Выйти на тендеры · 33%", activeServices: "Право (в работе), Тендеры (КП)", curator: "М. Соколова" },
      { company: "ИП Садыков Р.М.", inn: "054201984412", plan: "Бизнес · 7 000 ₽", index: 74, goal: "Увеличить продажи · 60%", activeServices: "Бухучёт, Маркетинг", curator: "М. Соколова" },
      { company: "ООО «СтройКомплект-Юг»", inn: "2310194821", plan: "Бизнес · 7 000 ₽", index: 49, goal: "Порядок в деньгах · 40%", activeServices: "Тендеры, Финансы, IT", curator: "А. Беляев" },
      { company: "ООО «МедТех Сервис»", inn: "7709841205", plan: "Клуб · 5 000 ₽", index: 68, goal: "Защита от рисков · 75%", activeServices: "Право, HR", curator: "А. Беляев" },
      { company: "ИП Ковалёва Е.С.", inn: "773390128450", plan: "Старт · 3 000 ₽", index: 55, goal: "Собрать команду · 25%", activeServices: "Пройдена диагностика", curator: "М. Соколова" }
    ]
  },

  // SVG иконки (единый набор 18px, stroke 1.5, без эмодзи)
  icons: {
    dashboard: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    target: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    diagnostic: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    directions: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M3 12h18"/></svg>',
    requests: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>',
    coworking: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M19 19h2v2h-2z"/><path d="M14 19h2"/><path d="M19 14h2"/></svg>',
    billing: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
    assistant: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    admin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    calendar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>',
    phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/></svg>'
  },

  // Вспомогательная функция: чистый SVG радар по 7 осям (главный визуальный момент)
  buildRadarSVG(directions, opts = {}) {
    const size = opts.size || 280;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = size * 0.34;
    const accent = opts.accent || "#0F5C4A";
    const gridColor = opts.gridColor || "rgba(20,21,24,0.10)";
    const labelColor = opts.labelColor || "#5A5E66";
    const fillOpacity = opts.fillOpacity || 0.14;
    const n = directions.length;

    const point = (idx, pct) => {
      const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
      const r = (pct / 100) * maxR;
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    };

    const rings = [25, 50, 75, 100].map(pct => {
      const pts = directions.map((_, i) => point(i, pct).map(v => v.toFixed(1)).join(",")).join(" ");
      return `<polygon points="${pts}" fill="none" stroke="${gridColor}" stroke-width="1"/>`;
    }).join("");

    const axes = directions.map((_, i) => {
      const [x, y] = point(i, 100);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${gridColor}" stroke-width="1"/>`;
    }).join("");

    const dataPts = directions.map((d, i) => point(i, d.score).map(v => v.toFixed(1)).join(",")).join(" ");

    const dots = directions.map((d, i) => {
      const [x, y] = point(i, d.score);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="${accent}"/>`;
    }).join("");

    const labels = directions.map((d, i) => {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      const lr = maxR + 24;
      const x = cx + lr * Math.cos(angle);
      const y = cy + lr * Math.sin(angle);
      let anchor = "middle";
      if (Math.cos(angle) > 0.25) anchor = "start";
      if (Math.cos(angle) < -0.25) anchor = "end";
      return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" fill="${labelColor}" font-size="11" font-weight="500">${d.short}</text>`;
    }).join("");

    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="max-width:100%;height:auto;display:block;margin:0 auto;">
      ${rings}
      ${axes}
      <polygon points="${dataPts}" fill="${accent}" fill-opacity="${fillOpacity}" stroke="${accent}" stroke-width="2" stroke-linejoin="round"/>
      ${dots}
      ${labels}
    </svg>`;
  },

  // Детерминированный аккуратный QR-код (визуально реальный пропуск)
  buildQRSVG(codeText = "BF-7724418920", fg = "#141518", bg = "#FFFFFF") {
    const cells = 21;
    const cellSize = 6;
    const size = cells * cellSize;
    let rects = `<rect width="${size}" height="${size}" fill="${bg}"/>`;
    const isFinder = (r, c) =>
      (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7);

    const drawFinder = (sr, sc) => {
      let out = "";
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          if (border || inner) {
            out += `<rect x="${(sc + c) * cellSize}" y="${(sr + r) * cellSize}" width="${cellSize}" height="${cellSize}" fill="${fg}"/>`;
          }
        }
      }
      return out;
    };

    rects += drawFinder(0, 0) + drawFinder(0, cells - 7) + drawFinder(cells - 7, 0);

    let hash = 2166136261;
    for (let i = 0; i < codeText.length; i++) {
      hash ^= codeText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        if (isFinder(r, c)) continue;
        const bit = ((hash ^ (r * 37 + c * 17)) * 2654435761) >>> 28;
        if (bit % 2 === 0 && !((r === 7 && c < 8) || (c === 7 && r < 8))) {
          rects += `<rect x="${c * cellSize}" y="${r * cellSize}" width="${cellSize}" height="${cellSize}" fill="${fg}"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" shape-rendering="crispEdges">${rects}</svg>`;
  },

  // Ответ ИИ-ассистента по контексту компании
  getAssistantReply(prompt, state) {
    const q = prompt.toLowerCase();
    if (q.includes("тендер") || q.includes("закуп")) {
      return "По результатам вашей диагностики направление «Закупки и тендеры» сейчас на 42 из 100 — это главная точка роста. Для ООО «Вектор Логистика» (ОКВЭД грузоперевозки и логистика) Дмитрий Карпов уже подготовил КП на сопровождение за 40 500 ₽/мес с клубной скидкой 10%. Могу сразу перевести вас в раздел заявок для согласования или записать на 30-минутный разбор.";
    }
    if (q.includes("договор") || q.includes("юрист") || q.includes("прав")) {
      return "В тариф «Клуб» входит проверка 2 договоров в месяц. Сейчас в работе у Сергея Морозова заявка BF-1038 (договор поставки с федеральной сетью). Если нужно проверить ещё один договор — откройте раздел «7 направлений → Право» и загрузите файл.";
    }
    if (q.includes("коворк") || q.includes("офис") || q.includes("qr")) {
      return "У вас осталось 5 из 8 визитов в коворкинг в этом месяце. Забронируйте рабочее место в разделе «Коворкинг» — на входе достаточно показать личный QR-пропуск администратору.";
    }
    if (q.includes("индекс") || q.includes("диагност") || q.includes("начать")) {
      const avg = Math.round(state.directions.reduce((s, d) => s + d.score, 0) / state.directions.length);
      const sorted = [...state.directions].sort((a, b) => a.score - b.score);
      return `Текущий Индекс БизФит компании — ${avg} из 100. Два главных приоритета на ближайший месяц: «${sorted[0].name}» (${sorted[0].score}/100) и «${sorted[1].name}» (${sorted[1].score}/100). Рекомендую сначала закрыть 2 бесплатных разбора из вашей квоты тарифа «Клуб».`;
    }
    return "Принято. Учитывая профиль ООО «Вектор Логистика» (малый бизнес, 28 сотрудников), я могу помочь с разбором по любому из 7 направлений: тендеры, финансы, право, бухгалтерия, маркетинг, HR или IT. Напишите, какую задачу хотите закрыть в первую очередь, или выберите нужный отдел в меню.";
  }
};
