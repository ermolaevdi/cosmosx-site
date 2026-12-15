export interface SourceLink {
  label: string | { ru: string; en: string };
  url: string;
}

export interface HumanoidItem {
  name: string;
  company: string;
  handsOn: boolean;
  whatIsIt: { ru: string; en: string };
  specs: { ru: string; en: string };
  basis: { ru: string; en: string };
  takeaway: { ru: string; en: string };
  sources: SourceLink[];
}

export interface ToolItem {
  name: { ru: string; en: string };
  category: { ru: string; en: string };
  verdict: 'adopt' | 'watch' | 'hype';
  whatIsIt: { ru: string; en: string };
  whenHelps: { ru: string; en: string };
  risk: { ru: string; en: string };
  basis: { ru: string; en: string };
  sources: SourceLink[];
}

export interface EconomicsItem {
  scenario: { ru: string; en: string };
  verdict: 'adopt' | 'watch' | 'hype';
  whatIsIt: { ru: string; en: string };
  costDriver: { ru: string; en: string };
  paybackSignal: { ru: string; en: string };
  basis: { ru: string; en: string };
  sources: SourceLink[];
}

export const indexMeta = {
  updatedAt: {
    ru: 'декабрь 2026',
    en: 'December 2026'
  }
};

export const sectionIntros = {
  humanoids: {
    ru: 'Гуманоидные роботы – это двуногие машины, которые учатся ходить, видеть камерой и работать в обычной среде человека. В таблице ниже собраны главные платформы 2025–2026 годов: для каждой указано, что это за робот простыми словами, открыта ли его программная часть для разработчиков, откуда взят мой вывод (личный опыт с железом или анализ официальных материалов) и ссылки на первоисточники.',
    en: 'Humanoid robots are bipedal machines learning to walk, see, and act in human spaces. Below are the key platforms of 2025–2026 – each entry explains what the robot is in plain terms, how open its developer stack is, whether the notes come from hands-on work or public docs, and links straight to official sources.'
  },
  tools: {
    ru: 'Здесь собраны рабочие ИИ-инструменты, с которыми сегодня сталкиваются студенты, разработчики и исследователи. Вместо общих рекламных обещаний – объяснение, что именно делает инструмент, где он реально экономит время, в чём главный риск при обучении и официальная документация.',
    en: 'Practical AI tools used daily by students, developers, and ML engineers. Rather than marketing hype, each row explains what the tool actually does, where it saves real time, where it can hurt learning or reliability, and links to official documentation.'
  },
  economics: {
    ru: 'Главная проблема внедрения ИИ в бизнесе – не выбрать нейросеть, а посчитать, окупится ли она. Ниже разобраны четыре типовых сценария: что именно внедряют, на что на самом деле уходят деньги, как проверяется окупаемость и на какие исследования (Stanford HAI AI Index, McKinsey State of AI) и мои личные кейсы опираются выводы.',
    en: 'The hardest part of applied AI in business is not picking a model – it is proving payback. Four common deployment patterns are broken down below with plain explanations, real cost drivers, validation criteria, and primary references (Stanford HAI AI Index, McKinsey State of AI, plus my own case studies).'
  }
};

export const humanoidsIndex: HumanoidItem[] = [
  {
    name: 'Booster K1',
    company: 'Booster Robotics',
    handsOn: true,
    whatIsIt: {
      ru: 'Компактный двуногий робот-гуманоид, созданный специально для университетов, исследований и соревнований по автономному робофутболу RoboCup.',
      en: 'Compact bipedal humanoid built for university research and autonomous RoboCup humanoid soccer.'
    },
    specs: {
      ru: 'Стек ROS 2 Humble, Docker, совместимость со стеком B-Human; симуляторы NVIDIA Isaac Sim / MuJoCo.',
      en: 'ROS 2 Humble, Docker, B-Human stack compatibility; NVIDIA Isaac Sim / MuJoCo simulation.'
    },
    basis: {
      ru: 'Личный опыт: в составе сборной Центрального университета × STARKIT (МФТИ) на RoboCup Asia-Pacific в Макао (3-е место, ноябрь 2026) лично отвечал за аудит данных и дообучение бортового детектора YOLOX под камеру Booster K1.',
      en: 'Hands-on experience: with Central University × STARKIT (MIPT) at RCAP Macao (3rd place, November 2026), personally owned dataset auditing and onboard YOLOX fine-tuning for the Booster K1 camera.'
    },
    takeaway: {
      ru: 'Удобная платформа для быстрой отладки кода в ROS 2 и безопасных испытаний на площадке. Главное ограничение на практике – бортовое зрение при тряске камеры и сложном освещении, поэтому качество датасета и детектора критично.',
      en: 'Fast to iterate on with ROS 2 and practical for tournament fields. Main bottleneck in practice is onboard camera perception under motion blur and glare, making dataset quality critical.'
    },
    sources: [
      { label: 'Booster Robotics', url: 'https://www.booster.tech/' },
      { label: 'B-Human (GitHub)', url: 'https://github.com/bhuman/BHumanCodeRelease' },
      { label: 'ROS 2 Humble Docs', url: 'https://docs.ros.org/en/humble/' }
    ]
  },
  {
    name: 'Unitree G1',
    company: 'Unitree Robotics',
    handsOn: false,
    whatIsIt: {
      ru: 'Серийный исследовательский гуманоид ростом около 1,3 м, ставший самой массовой «входной» платформой для университетских лабораторий и стартапов (базовая цена от ~$16 000).',
      en: 'Mass-produced ~1.3 m research humanoid that became the standard entry platform for university labs and startups (starting around $16K).'
    },
    specs: {
      ru: 'Открытый Unitree SDK2, поддержка ROS 2, готовые открытые примеры обучения ходьбе в NVIDIA Isaac Lab и MuJoCo.',
      en: 'Open Unitree SDK2, ROS 2 support, and public reinforcement-learning locomotion pipelines in NVIDIA Isaac Lab and MuJoCo.'
    },
    basis: {
      ru: 'Анализ официальной документации Unitree, открытого репозитория unitree_sdk2 и публикаций университетских лабораторий.',
      en: 'Review of official Unitree specs, the open unitree_sdk2 repository, and university lab releases.'
    },
    takeaway: {
      ru: 'Лучший ориентир, если нужно изучать обучение ходьбе с переносом из симулятора на реального робота (sim-to-real): вокруг G1 сейчас самое большое открытое сообщество разработчиков.',
      en: 'Strongest baseline for studying sim-to-real locomotion today thanks to the largest open community and reproducible RL repos.'
    },
    sources: [
      { label: 'Unitree G1', url: 'https://www.unitree.com/g1/' },
      { label: 'unitree_sdk2 (GitHub)', url: 'https://github.com/unitreerobotics/unitree_sdk2' },
      { label: 'NVIDIA Isaac Lab', url: 'https://github.com/isaac-sim/IsaacLab' }
    ]
  },
  {
    name: 'Unitree H1 / H1-2',
    company: 'Unitree Robotics',
    handsOn: false,
    whatIsIt: {
      ru: 'Полноразмерный (около 1,8 м) универсальный гуманоид для серьёзных лабораторий по динамической ходьбе и манипуляции.',
      en: 'Full-size (~1.8 m) humanoid targeted at heavy locomotion and manipulation research.'
    },
    specs: {
      ru: 'Unitree SDK2, ROS 2, бортовые вычисления на базе NVIDIA Jetson; ориентир цены ~$90 000.',
      en: 'Unitree SDK2, ROS 2, onboard NVIDIA Jetson compute; commercial price around $90K.'
    },
    basis: {
      ru: 'Официальные спецификации Unitree и открытые инженерные обзоры команд, использующих H1.',
      en: 'Official Unitree documentation and public technical reports from labs deploying H1.'
    },
    takeaway: {
      ru: 'Мощная механика и высокая скорость шага, но для небольших и студенческих команд он слишком дорог в ремонте и требует отдельной зоны безопасности при тестировании.',
      en: 'Impressive walking dynamics, yet expensive to repair and heavy on safety infrastructure for smaller teams.'
    },
    sources: [
      { label: 'Unitree H1', url: 'https://www.unitree.com/h1/' },
      { label: 'MuJoCo Simulator', url: 'https://mujoco.org/' }
    ]
  },
  {
    name: 'Figure 02',
    company: 'Figure AI',
    handsOn: false,
    whatIsIt: {
      ru: 'Промышленный полноразмерный гуманоид с ловкими пятипалыми руками, создаваемый для работы на сборочных линиях и складах.',
      en: 'Full-size industrial humanoid with dexterous five-finger hands built for factory and warehouse pilots.'
    },
    specs: {
      ru: 'Закрытая проприетарная платформа, собственная VLA-модель управления Helix; продаётся только крупным B2B-партнёрам.',
      en: 'Closed proprietary platform powered by Figure’s Helix VLA control stack; enterprise B2B partners only.'
    },
    basis: {
      ru: 'Публичные технические анонсы и официальные материалы Figure AI.',
      en: 'Official technical announcements and engineering updates published by Figure AI.'
    },
    takeaway: {
      ru: 'Сильный ориентир по качеству промышленной сборки и манипуляции руками, но из-за закрытого кода сторонний инженер не может независимо проверить стабильность его автономной работы на длинной смене.',
      en: 'High bar for hardware integration and dexterous manipulation, though the closed stack prevents independent verification of long-shift reliability.'
    },
    sources: [
      { label: 'Figure AI', url: 'https://www.figure.ai/' }
    ]
  },
  {
    name: '1X NEO',
    company: '1X Technologies',
    handsOn: false,
    whatIsIt: {
      ru: 'Облегчённый домашний гуманоид с мягким корпусом и «сухожильными» приводами (tendon-drive), рассчитанный на безопасную работу рядом с людьми.',
      en: 'Lightweight home humanoid using compliant tendon-driven mechanics designed to operate safely around people.'
    },
    specs: {
      ru: 'Закрытый программный стек, обучение на данных с телеоперации и внутренних моделях мира (world models).',
      en: 'Closed software stack trained with teleoperation data and internal world models.'
    },
    basis: {
      ru: 'Официальные публикации и обзоры архитектуры 1X Technologies.',
      en: 'Official publications and technical overviews from 1X Technologies.'
    },
    takeaway: {
      ru: 'Интересный инженерный подход к безопасности механики, но реальная экономика домашних роботов пока упирается в то, какая доля задач всё ещё требует живого удалённого оператора.',
      en: 'Smart safety-first mechanical design; real household economics still hinge on how much remote human teleoperation remains behind the scenes.'
    },
    sources: [
      { label: '1X Technologies', url: 'https://www.1x.tech/' }
    ]
  },
  {
    name: 'Agility Digit',
    company: 'Agility Robotics',
    handsOn: false,
    whatIsIt: {
      ru: 'Коммерческий двуногий робот для складов, созданный под одну понятную задачу – перенос пластиковых коробов между конвейерами и стеллажами.',
      en: 'Commercial warehouse humanoid built around a single concrete job: moving totes between conveyors and shelves.'
    },
    specs: {
      ru: 'Управление парком роботов через облачную платформу Agility Arc; поставляется по модели RaaS (робот как сервис).',
      en: 'Fleet orchestration via Agility Arc cloud platform; deployed under Robotics-as-a-Service (RaaS) contracts.'
    },
    basis: {
      ru: 'Официальные кейсы развёртывания Agility Robotics в логистике.',
      en: 'Official logistics deployment reports published by Agility Robotics.'
    },
    takeaway: {
      ru: 'Показательный пример здравой инженерии: вместо вирусных трюков компания сразу привязала робота к измеримой бизнес-метрике – стоимости переноса одного короба за смену.',
      en: 'Refreshingly pragmatic engineering: anchored to a measurable business metric (cost per tote moved per shift) rather than viral stunts.'
    },
    sources: [
      { label: 'Agility Robotics', url: 'https://www.agilityrobotics.com/' }
    ]
  }
];

export const aiToolsIndex: ToolItem[] = [
  {
    name: {
      ru: 'Агентные IDE (Cursor, Claude Code, Antigravity)',
      en: 'Agentic IDEs (Cursor, Claude Code, Antigravity)'
    },
    category: { ru: 'Код и инженерия', en: 'Coding & Engineering' },
    verdict: 'adopt',
    whatIsIt: {
      ru: 'Редакторы кода и CLI-агенты, которые читают весь проект целиком, сами редактируют несколько файлов, запускают терминал и проверяют ошибки сборки.',
      en: 'Code editors and CLI agents that read your full repository, edit multiple files, run terminal commands, and verify build errors.'
    },
    whenHelps: {
      ru: 'В 3–5 раз ускоряют рутину: настройку Docker, скрипты обработки данных, написание тестов, сборку прототипов сайтов и рефакторинг.',
      en: '3–5× speedup on boilerplate: Dockerfiles, data-cleaning scripts, tests, website prototypes, and refactoring.'
    },
    risk: {
      ru: 'Если принимать изменения не читая, быстро теряется понимание собственной архитектуры, а в ML-коде легко пропустить тихую утечку данных.',
      en: 'Blindly accepting diffs erodes architectural understanding and lets silent data-leakage bugs slip into ML pipelines.'
    },
    basis: {
      ru: 'Личный ежедневный опыт в учёбе в Центральном университете, при разработке CosmosX и подготовке пайплайнов PyTorch + официальная документация.',
      en: 'Daily personal use at Central University, building CosmosX, and PyTorch workflows + official documentation.'
    },
    sources: [
      { label: 'Cursor Docs', url: 'https://cursor.com/' },
      { label: 'Claude Code', url: 'https://code.claude.com/' },
      { label: 'claude-code (GitHub)', url: 'https://github.com/anthropics/claude-code' }
    ]
  },
  {
    name: {
      ru: 'Локальные LLM (Ollama + llama.cpp)',
      en: 'Local LLMs (Ollama + llama.cpp)'
    },
    category: { ru: 'Локальный запуск и приватность', en: 'Local Inference & Privacy' },
    verdict: 'adopt',
    whatIsIt: {
      ru: 'Бесплатные открытые программы, позволяющие запускать современные языковые модели прямо на своём ноутбуке или сервере – без интернета и оплаты за токены.',
      en: 'Free open-source runtimes that run modern open-weight language models directly on your laptop or server with zero API bills.'
    },
    whenHelps: {
      ru: 'Отлично подходят для разбора приватных файлов, классификации текстов и экспериментов с промптами без отправки данных в облако.',
      en: 'Ideal for private local documents, batch text classification, and offline prototyping without sending data to third-party clouds.'
    },
    risk: {
      ru: 'Требуют заметного объёма видеопамяти (VRAM), а на сложных многошаговых рассуждениях заметно уступают крупным облачным моделям.',
      en: 'Bounded by local VRAM; noticeably weaker than frontier cloud models on hard multi-step reasoning.'
    },
    basis: {
      ru: 'Официальные репозитории Ollama и llama.cpp + практические тесты квантованных моделей на локальном железе.',
      en: 'Official Ollama and llama.cpp repositories + local tests with quantized open models.'
    },
    sources: [
      { label: 'Ollama', url: 'https://ollama.com/' },
      { label: 'llama.cpp (GitHub)', url: 'https://github.com/ggml-org/llama.cpp' }
    ]
  },
  {
    name: {
      ru: 'NotebookLM (работа с PDF и конспектами)',
      en: 'NotebookLM (PDF & study notes workspace)'
    },
    category: { ru: 'Учёба и исследование литературы', en: 'Study & Literature Review' },
    verdict: 'adopt',
    whatIsIt: {
      ru: 'Инструмент Google, в который загружаешь свои лекции, учебники и статьи PDF, после чего задаёшь вопросы строго по этим документам со ссылками на конкретные абзацы.',
      en: 'Google’s source-grounded workspace: upload lecture slides, textbooks, and papers, then query them with direct inline citations.'
    },
    whenHelps: {
      ru: 'Экономит часы при подготовке к экзаменам и разборе объёмных технических PDF: быстро находит нужные теоремы и связывает лекции с семинарами.',
      en: 'Saves hours during exam prep and dense PDF reading by pinpointing definitions and cross-referencing lecture notes.'
    },
    risk: {
      ru: 'Создаёт иллюзию знания: прочитать красивую выжимку ≠ уметь самому доказать теорему или решить задачу на контрольной.',
      en: 'Creates an illusion of mastery – reading a crisp summary does not replace solving math and ML problems yourself.'
    },
    basis: {
      ru: 'Личный опыт подготовки к курсам первого семестра Центрального университета (математический анализ, статистика, дискретная математика) + официальный портал Google.',
      en: 'Personal first-semester study workflow at Central University (calculus, statistics, discrete mathematics) + official Google portal.'
    },
    sources: [
      { label: 'Google NotebookLM', url: 'https://notebook.google/' }
    ]
  },
  {
    name: {
      ru: 'Авторазметка для CV (Meta SAM 2 + GroundingDINO)',
      en: 'CV Auto-Labeling (Meta SAM 2 + GroundingDINO)'
    },
    category: { ru: 'Компьютерное зрение и датасеты', en: 'Computer Vision & Labeling' },
    verdict: 'watch',
    whatIsIt: {
      ru: 'Открытые нейросети, которые умеют автоматически обводить и выделять нужные объекты на фотографиях и видео по текстовому запросу – ускоряя подготовку обучающих датасетов.',
      en: 'Open vision models that automatically detect and segment objects across images and video from text prompts, speeding up dataset creation.'
    },
    whenHelps: {
      ru: 'Сильно сокращают время на первичную разметку сотен кадров, если после этого инженер обязательно проверяет сложные кадры руками.',
      en: 'Dramatically cuts first-pass labeling time across hundreds of frames when followed by human review of edge cases.'
    },
    risk: {
      ru: 'Если слепо доверять авторазметке без ручного аудита, новая модель просто выучит чужие ошибки – на RoboCup удаление 7 битых полнокадровых рамок в 811 кадрах заметно подняло качество.',
      en: 'Blindly trusting auto-labels teaches your detector systematic errors – on RoboCup, removing 7 corrupted full-frame boxes across 811 frames measurably mattered.'
    },
    basis: {
      ru: 'Официальные репозитории Meta AI и IDEA Research + личный опыт аудита датасетов компьютерного зрения.',
      en: 'Official Meta AI and IDEA Research repos + personal CV dataset auditing experience.'
    },
    sources: [
      { label: 'Meta SAM 2 (GitHub)', url: 'https://github.com/facebookresearch/sam2' },
      { label: 'GroundingDINO (GitHub)', url: 'https://github.com/IDEA-Research/GroundingDINO' }
    ]
  },
  {
    name: {
      ru: '«Полностью автономные агенты» без контроля человека',
      en: '“Fully autonomous agents” without human oversight'
    },
    category: { ru: 'Бизнес-автоматизация', en: 'Autonomous Business Ops' },
    verdict: 'hype',
    whatIsIt: {
      ru: 'Системы, которым обещают отдать длинную цепочку решений (общение с клиентами, возвраты, закупки) вообще без участия сотрудника.',
      en: 'Systems marketed to execute long multi-step business workflows (refunds, customer disputes, ops) with zero human oversight.'
    },
    whenHelps: {
      ru: 'Работают стабильно только в узких сценариях со строгой проверкой формата ответов и правом человека подтвердить критичное действие.',
      en: 'Reliable only inside narrow, schema-validated steps where a human approves high-stakes actions.'
    },
    risk: {
      ru: 'Вероятность ошибки накапливается с каждым шагом (если на одном шаге надёжность 90%, то на цепочке из 10 шагов она падает до ~35%), а зацикливание агента быстро сжигает бюджет на API.',
      en: 'Errors compound across steps (90% per-step accuracy drops to ~35% over a 10-step chain), while retry loops quietly run up API bills.'
    },
    basis: {
      ru: 'Элементарная теория вероятностей + практические выводы из кейса ВкусВилл и отчёта McKinsey State of AI о рисках галлюцинаций.',
      en: 'Basic probability + findings from the VkusVill service-recovery case and McKinsey State of AI risk analyses.'
    },
    sources: [
      { label: 'McKinsey State of AI', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai' },
      { label: 'Stanford HAI AI Index', url: 'https://hai.stanford.edu/ai-index' }
    ]
  }
];

export const economicsIndex: EconomicsItem[] = [
  {
    scenario: {
      ru: 'ИИ-подсказки оператору поддержки (Human-in-the-loop)',
      en: 'AI assist card for human support agents (Human-in-the-loop)'
    },
    verdict: 'adopt',
    whatIsIt: {
      ru: 'Нейросеть не спорит с клиентом сама, а за секунду собирает для оператора историю заказа, прошлые сбои и рекомендованный вариант решения (подход RAG по базе компании).',
      en: 'Instead of arguing with upset customers, an AI assistant pulls order history, past incidents, and recommended resolutions for the human agent via RAG.'
    },
    costDriver: {
      ru: 'Стоимость токенов на одно обращение минимальна; главная инвестиция – аккуратная интеграция в рабочее окно оператора и обучение сотрудников.',
      en: 'Per-ticket token spend is tiny; the real investment is clean CRM integration and operator workflow design.'
    },
    paybackSignal: {
      ru: 'Снижение времени обработки обращения и рост удержания клиентов (Retention) после сбоев. В кейсе ВкусВилл моя 3-сценарная финансовая модель для пакета механик показала 3-летний NPV +40,3 млн рублей и ROI 210% (с проверкой через A/B-пилот).',
      en: 'Faster handling time plus higher post-incident retention. In the VkusVill case, my 3-scenario financial model for the recovery bundle yielded +40.3M RUB 3-year NPV and 210% ROI (validated via A/B pilot).'
    },
    basis: {
      ru: 'Личный расчёт 3-сценарной финансовой модели (24-месячный FCF, матрица чувствительности 5×5) и stop/go-метрик A/B-пилота в командном кейсе с ВкусВилл + данные McKinsey State of AI.',
      en: 'My personal 3-scenario financial model (24-month FCF, 5×5 sensitivity matrix) and A/B pilot stop/go metrics in the joint VkusVill case + McKinsey State of AI findings.'
    },
    sources: [
      { label: { ru: 'Кейс ВкусВилл (мой разбор)', en: 'VkusVill case (my write-up)' }, url: '/lab/vkusvill-service-recovery/' },
      { label: 'McKinsey State of AI', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai' }
    ]
  },
  {
    scenario: {
      ru: 'Компьютерное зрение на борту устройства (Edge-инференс)',
      en: 'Onboard Computer Vision on device (Edge inference)'
    },
    verdict: 'adopt',
    whatIsIt: {
      ru: 'Запуск компактной нейросети (например, YOLOX) прямо на роботе, камере или Raspberry Pi через ONNX Runtime без отправки видеопотока в облако.',
      en: 'Running a compact detector (such as YOLOX) locally on a robot, smart camera, or Raspberry Pi via ONNX Runtime without cloud streaming.'
    },
    costDriver: {
      ru: 'Нулевые переменные расходы на API и трафик. Основные затраты – разовый сбор чистого датасета, обучение и оптимизация под скорость (FPS).',
      en: 'Zero ongoing API or bandwidth bills. Upfront effort goes into clean dataset curation, training, and FPS optimization.'
    },
    paybackSignal: {
      ru: 'Стабильная работа в реальном времени без зависимости от интернета и фиксированная себестоимость железа.',
      en: 'Deterministic real-time latency with no internet dependency and fixed hardware cost.'
    },
    basis: {
      ru: 'Личный опыт дообучения и переноса YOLOX в ONNX для Booster K1 на RoboCup Macao + официальная документация ONNX Runtime и YOLOX.',
      en: 'First-hand YOLOX → ONNX deployment on Booster K1 at RoboCup Macao + official ONNX Runtime and YOLOX documentation.'
    },
    sources: [
      { label: { ru: 'Кейс RoboCup (мой разбор)', en: 'RoboCup case (my write-up)' }, url: '/lab/robocup-macao-booster-k1/' },
      { label: 'ONNX Runtime', url: 'https://onnxruntime.ai/' },
      { label: 'YOLOX (GitHub)', url: 'https://github.com/Megvii-BaseDetection/YOLOX' }
    ]
  },
  {
    scenario: {
      ru: 'Полная замена первой линии поддержки на чат-бота',
      en: 'Replacing L1 customer support entirely with a chatbot'
    },
    verdict: 'watch',
    whatIsIt: {
      ru: 'Попытка закрыть все обращения клиентов силами LLM-бота ради прямой экономии на зарплатах операторов.',
      en: 'Routing all customer support tickets through an autonomous LLM bot to cut payroll costs.'
    },
    costDriver: {
      ru: 'Скрытая цена ошибки: если бот нагрубит или ошибётся с возвратом недовольному клиенту, потеря его будущих покупок (LTV) перекрывает экономию на минутах оператора.',
      en: 'Hidden churn cost: one frustrating bot reply on a damaged order costs far more in lost customer lifetime value than a few minutes of human support.'
    },
    paybackSignal: {
      ru: 'Окупается только на простых справочных запросах («где курьер?», «график работы»), но на конфликтных ситуациях нужен быстрый перевод на человека.',
      en: 'Pays off on routine lookup queries (“where is my order?”), but emotional or refund cases require fast human escalation.'
    },
    basis: {
      ru: 'Личный разбор 3 449 отзывов клиентов и 1 337 жалоб на возвраты среди 113 326 отзывов Яндекс Карт в кейсе ВкусВилл + отраслевые данные Stanford AI Index.',
      en: 'My personal audit of 3,449 customer reviews and 1,337 return complaints across 113,326 Yandex Maps reviews in the VkusVill case + Stanford AI Index reports.'
    },
    sources: [
      { label: 'Stanford HAI AI Index', url: 'https://hai.stanford.edu/ai-index' },
      { label: { ru: 'Кейс ВкусВилл (мой разбор)', en: 'VkusVill case (my write-up)' }, url: '/lab/vkusvill-service-recovery/' }
    ]
  },
  {
    scenario: {
      ru: 'Обучение своей большой LLM (70B+) под средний бизнес',
      en: 'Training or fine-tuning a custom 70B+ LLM for a mid-size company'
    },
    verdict: 'hype',
    whatIsIt: {
      ru: 'Закупка собственного кластера дорогих видеокарт и найм отдельной MLOps-команды, чтобы дообучить гигантскую языковую модель под внутренние задачи компании.',
      en: 'Buying a dedicated GPU cluster and MLOps team to train or heavily fine-tune a giant 70B+ LLM for internal business tasks.'
    },
    costDriver: {
      ru: 'Высокие капитальные и операционные расходы на GPU и инженеров при том, что открытые и облачные базовые модели обновляются и дешевеют каждые 4–6 месяцев (по данным Stanford AI Index, стоимость инференса уровня GPT-3.5/4 падает на порядки за пару лет).',
      en: 'Heavy GPU CAPEX and MLOps payroll while frontier and open models get dramatically cheaper every 4–6 months (Stanford AI Index documents order-of-magnitude drops in inference cost).'
    },
    paybackSignal: {
      ru: 'В 9 из 10 случаев проигрывает по экономике простой связке «сильный API или компактная 7B–14B модель + чистый поиск по базе знаний (RAG) + регулярная оценка качества».',
      en: 'Almost always loses on total cost of ownership to a clean API or compact 7B–14B model paired with well-built RAG and evaluations.'
    },
    basis: {
      ru: 'Динамика стоимости инференса и обучения из ежегодного отчёта Stanford HAI AI Index и McKinsey State of AI.',
      en: 'Inference and training cost curves documented in Stanford HAI AI Index and McKinsey State of AI.'
    },
    sources: [
      { label: 'Stanford AI Index', url: 'https://aiindex.stanford.edu/' },
      { label: 'McKinsey State of AI', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai' }
    ]
  }
];
