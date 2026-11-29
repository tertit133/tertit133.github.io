// Все тексты и контакты сайта — здесь. Меняйте смело, вёрстку трогать не нужно.

export const profile = {
  name: 'Адем-Тахир Алтун',
  initials: 'АА',
  photo: '/me.png',
  role: 'Low-level Windows Engineer / Reverse Engineering / Debugger Development',
  location: 'Пермь, Россия',
  tagline:
    'Строю low-level инструменты под Windows: отладчики, сканеры памяти, PE-анализаторы, DLL-инжекторы, декомпиляторы .NET. Стек: C++20 (ImGui/DX11, Zydis, DbgHelp), C#/.NET 8 (Avalonia/WPF, ICSharpCode.Decompiler, dnlib, Roslyn), Python (asyncio). Открыт к контрактной работе: античит, геймдев инструменты, реверс, защита софта. Remote / relocation.',
  about: [
    'Low-level Windows Engineer / Reverse Engineering. Разрабатываю инструменты для работы с памятью, отладки, анализа бинарников и защиты ПО. Основной стек: C++20 (Dear ImGui + DirectX 11, Zydis, DbgHelp, Lua/sol2, CMake), C#/.NET 8 (Avalonia 11, WPF, ICSharpCode.Decompiler, dnlib, Roslyn Scripting), Python (asyncio, aiogram).',
    'Открытые проекты с релизами на GitHub: MiniDbg (x64 отладчик с HW BP, PDB, Lua), CheatOS (сканер памяти в духе CE, pointer scanner), PEctor (PE32/PE32+ парсер, патчер, детектор упаковщиков), InjectorStudio (3 метода инжекта, ManualMap, детектор API-хуков), DotPeekLite (декомпилятор .NET, side-by-side C#/IL, diff, деобфускация), AutoMate (автоматизация Windows, C# скриптинг, cron). Все проекты собираются в CI (GitHub Actions, windows-2022).',
    'Учусь в Пермском политехническом колледже (техник по компьютерным системам, выпуск 2027). Параллельно работаю техником игровых автоматов — компонентный ремонт плат, диагностика электроники. Ищу контрактную работу: anti-cheat, game tools, malware analysis, software protection. Remote / relocation possible. English B2.',
  ],
  telegram: 'https://t.me/tertit133',
  telegramHandle: '@tertit133',
  phone: '+7 982 493-22-12',
  phoneHref: 'tel:+79824932212',
  email: 'tertit133@gmail.com',
  github: 'https://github.com/tertit133',
  githubHandle: 'tertit133',
  // Готовые PDF лежат в public/: замените файл — обновится и ссылка на сайте.
  resume: {
    ru: '/resume.pdf',
    en: '/resume-en.pdf',
  },
};

// Языки программирования: карточки в разделе «Навыки» и плашки на первом экране
export const stack = [
  {
    name: 'C++',
    note: 'C++20, системное программирование под Windows, UI на Dear ImGui + DirectX 11, сборка через CMake с FetchContent',
  },
  {
    name: 'C#',
    note: '.NET 8, desktop-приложения на Avalonia 11 и WPF, MVVM через ReactiveUI и CommunityToolkit.Mvvm, Roslyn Scripting',
  },
  {
    name: 'Python',
    note: 'Асинхронные сервисы на asyncio и aiohttp, Telegram-боты на aiogram 3, автоматизация, развёртывание на Linux VPS',
  },
  {
    name: 'JavaScript',
    note: 'React 19 + Vite, вёрстка, тёмная/светлая тема, SEO-разметка, деплой через GitHub Pages workflow',
  },
];

// Инструменты и практические навыки помимо языков программирования
export const skills = [
  {
    name: 'Windows API и системное программирование',
    note: 'Debug API (WaitForDebugEventEx, программные и аппаратные точки останова), Process/Thread/Memory API, DbgHelp (SymFromAddr, StackWalk64), SendInput, SetWindowsHookEx, RegisterHotKey, CreateRemoteThread, VirtualAllocEx, Toolhelp32, P/Invoke, unsafe-блоки в C#',
  },
  {
    name: 'Реверс-инжиниринг и анализ бинарей',
    note: 'Дизассемблирование x64 через Zydis, парсинг PE32/PE32+ (заголовки, секции, импорты, экспорты, релокации), IDA-style pattern scanning с масками, Manual Mapping DLL с собственным x64-шеллкод-трамплином, детектор API-хуков, pointer scanning, формат CheatEngine .CT',
  },
  {
    name: 'Внутренности .NET',
    note: 'Декомпиляция сборок через ICSharpCode.Decompiler (движок ILSpy), работа с IL и metadata tokens через dnlib, исполнение C#-скриптов через Roslyn CSharpScript, эвристическая деобфускация',
  },
  {
    name: 'Нативные GUI',
    note: 'Dear ImGui (docking branch) с рендером на DirectX 11, Avalonia 11 для кроссплатформенных desktop-приложений, WPF с кастомными тёмными темами, React 19 + Vite для веба',
  },
  {
    name: 'Многопоточность и асинхронность',
    note: 'std::thread, std::mutex, condition_variable, std::atomic; паттерн worker-thread + command-queue для отделения UI-потока; async/await C# с CancellationToken; параллельные проверки через Python asyncio',
  },
  {
    name: 'Сборка и инструменты разработки',
    note: 'CMake с FetchContent (автоматическое подтягивание зависимостей, кроссплатформенные скрипты), .NET 8 SDK + NuGet, MSBuild, Vite + npm, Visual Studio 2022, MSVC, Git и GitHub',
  },
  {
    name: 'CI/CD и развёртывание',
    note: 'GitHub Actions на windows-2022 раннерах: автосборка каждого коммита, кеширование зависимостей, публикация готовых артефактов; GitHub Pages через workflow; systemd для фоновых сервисов на Linux VPS',
  },
  {
    name: 'Электроника',
    note: 'Диагностика электронных компонентов, ремонт плат на компонентном уровне, пайка и замена отдельных элементов — опыт поддержки парка из 140+ игровых автоматов',
  },
  {
    name: 'Работа с клиентами',
    note: 'Сбор требований, подготовка ТЗ, оценка сроков, сдача результата, доработки и сопровождение заказов; общение с иностранными клиентами на английском без переводчика',
  },
];

export const qualities = [
  'Аналитическое мышление',
  'Техническая любознательность',
  'Самостоятельность',
  'Ответственность за результат',
  'Внимательность к деталям',
  'Поиск и устранение причин неисправностей',
  'Ориентация на качество и сроки',
];

export const experience = [
  {
    role: 'Разработчик программного обеспечения (фриланс)',
    org: 'Частные коммерческие проекты',
    period: 'январь 2026 — сейчас',
    points: [
      'Выполняю индивидуальные коммерческие заказы в самых разных предметных областях; есть повторные заказчики.',
      'Выясняю потребности клиента, уточняю требования, согласовываю техническое задание, функциональность и сроки. Получаю внятное ТЗ даже от заказчиков, которые составляют его впервые.',
      'Разрабатываю программные решения на C++, C#, Python и JavaScript.',
      'Веду заказ от первого обсуждения до передачи результата: принимаю обратную связь и выполняю согласованные доработки.',
      'С иностранными клиентами общаюсь на английском без переводчика.',
    ],
  },
  {
    role: 'Технический специалист по обслуживанию и ремонту',
    org: 'PlayDay, зал игровых автоматов',
    period: 'июль 2026 — сейчас',
    points: [
      'Обслуживаю парк из 140+ игровых автоматов и поддерживаю оборудование в рабочем состоянии.',
      'Диагностирую электронные узлы и платы, нахожу неисправные компоненты и заменяю их.',
      'Восстанавливаю платы на компонентном уровне — пайкой и заменой отдельных элементов вместо замены узлов целиком.',
      'За счёт компонентного ремонта помогаю сокращать затраты на запчасти и время простоя оборудования.',
      'Оперативно устраняю неисправности и проверяю работу оборудования после ремонта.',
    ],
  },
  {
    role: 'Курьер',
    org: 'Яндекс Еда',
    period: '2023 — 2024',
    points: [
      'Ежедневно доставлял заказы при высокой нагрузке и укладывался в установленные сроки.',
      'Выполнял еженедельные и ежемесячные цели по количеству заказов и получал бонусы за результаты.',
      'Планировал маршруты, расставлял приоритеты, взаимодействовал с клиентами и ресторанами-партнёрами.',
      'Развил пунктуальность, самостоятельность, ответственность и умение работать в условиях ограниченного времени.',
    ],
  },
];

export const education = {
  place: 'Пермский политехнический колледж имени Н. Г. Славянова',
  city: 'Пермь',
  graduation: 'выпуск 2027',
  qualification: 'Техник по компьютерным системам',
  specialty: 'Специальность 09.02.01 «Компьютерные системы и комплексы»',
  photo: '/education/college.webp',
  photoAlt: 'Здание Пермского политехнического колледжа имени Н. Г. Славянова на улице Уральской',
  // Фото со свободной лицензией CC BY-SA 4.0: по её условиям автор и лицензия указываются рядом с фото.
  // Если замените фото на своё — удалите весь блок photoCredit.
  photoCredit: {
    author: 'Toshishiro',
    source:
      'https://commons.wikimedia.org/wiki/File:%D0%97%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5_%D0%BC%D0%B5%D1%85%D0%B0%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D1%83%D0%BC%D0%B0_(%D0%9F%D0%B5%D1%80%D0%BC%D1%8C).jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.ru',
  },
};

export const languages = [
  {
    name: 'Английский',
    level: 'B2',
    levelName: 'Upper-Intermediate',
    note: 'Читаю техническую документацию, обсуждаю задачи и требования с иностранными заказчиками, общаюсь без переводчика.',
  },
];

export const offers = [
  {
    title: 'Работа в команде',
    text: 'Рассматриваю позиции Junior Developer / Junior Software Engineer: полная занятость, офис в Перми или удалённо — по договорённости. Готов к тестовому заданию и собеседованию, к работе в команде и дальнейшему обучению.',
    links: [
      { label: 'Резюме на русском (PDF)', href: profile.resume.ru },
      { label: 'Resume in English (PDF)', href: profile.resume.en, lang: 'en' },
    ],
  },
  {
    title: 'Частные заказы',
    text: 'Разработка под вашу задачу: от скриптов и автоматизации до веб-приложений. Опишите задачу — отвечу, как её решить и сколько это займёт. Работаю и с иностранными заказчиками — на английском.',
    links: [{ label: 'Обсудить в Telegram', href: profile.telegram }],
  },
];
