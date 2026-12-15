export interface CvBulletItem {
  text: string;
  github?: string;
}

export interface CvEducationItem {
  org: string;
  place: string;
  title: string;
  period: string;
  bullets: CvBulletItem[];
}

export interface CvExperienceItem {
  org: string;
  place: string;
  title: string;
  period: string;
  link?: string;
  github?: string;
  bullets: string[];
}

export interface CvSkillItem {
  label: string;
  value: string;
}

export interface CvLocaleData {
  fullName: string;
  roleLine: string;
  location: string;
  email: string;
  telegram: string;
  telegramUrl: string;
  github: string;
  githubUrl: string;
  updatedLabel: string;
  story: string[];
  education: CvEducationItem[];
  experience: CvExperienceItem[];
  topAchievements: string[];
  moreAchievements: string[];
  skills: CvSkillItem[];
}

export const cvData: Record<'ru' | 'en', CvLocaleData> = {
  ru: {
    fullName: 'Дмитрий Ермолаев',
    roleLine: 'Прикладной ИИ, Центральный университет (Москва) · ML Engineer, Data Scientist, AI Researcher · Компьютерное зрение и робототехника · Продуктовая аналитика',
    location: 'Москва',
    email: 'ermolaevdi08@gmail.com',
    telegram: '@ermolaevdi',
    telegramUrl: 'https://t.me/ermolaevdi',
    github: 'github.com/ermolaevdi',
    githubUrl: 'https://github.com/ermolaevdi',
    updatedLabel: 'Обновлено · декабрь 2026',
    story: [
      'В инженерию я пришёл в 2020 году в Краснодаре: начинал с электроники на Arduino, собственного GNSS-трекера с разбором бинарного протокола UBX, мобильных роботов и первых алгоритмических игр на Python и C++. В 2021 году запустил первую версию CosmosX, чтобы фиксировать свои схемы, прошивки и эксперименты.',
      'В 2026 году окончил Лицей №64 с отличием (287 баллов на ЕГЭ) и поступил в Центральный университет в Москве на программу «Математика и компьютерные науки» (профиль «Прикладной ИИ», ТОП-ИТ). В первом семестре прошёл отбор в сборную Центрального университета по робофутболу и вместе с командой МФТИ STARKIT занял 3-е место на международном турнире RoboCup Asia-Pacific в Макао на гуманоидных роботах Booster K1, где лично отвечал за аудит датасета и дообучение бортового детектора YOLOX.',
      'Моя цель – развиваться как исследователь в области машинного обучения, ML Engineer, Data Scientist и AI Researcher на стыке компьютерного зрения, робототехники и прикладного анализа данных. Мне близки задачи, где математика, честная валидация без утечек и собственные эксперименты с моделями проверяются на живых данных и дают измеримый прирост качества.'
    ],
    education: [
      {
        org: 'АНО ВО «Центральный университет»',
        place: 'Москва',
        title: 'Бакалавриат «Математика и компьютерные науки», профиль «Прикладной ИИ» (ТОП-ИТ)',
        period: '2026–2030',
        bullets: [
          {
            text: 'Курсы 1 семестра: математический анализ, линейная алгебра и геометрия, дискретная математика, введение в статистику, Python, основы бизнес-аналитики, бизнес-студия.'
          }
        ]
      },
      {
        org: 'МАОУ Лицей №64 им. Вадима Миронова',
        place: 'Краснодар',
        title: 'Аттестат о среднем общем образовании с отличием, медаль «За особые успехи в учении»',
        period: 'Выпуск 2026',
        bullets: [
          {
            text: 'ЕГЭ: 287 баллов (профильная математика – 97, русский язык – 97, информатика – 93).'
          }
        ]
      },
      {
        org: 'Дополнительное образование и прикладные результаты',
        place: '2021–2026',
        title: 'Профильные программы по ML, компьютерному зрению, Python, C++ и аналитике',
        period: '2021–2026',
        bullets: [
          {
            text: 'Яндекс Лицей (промышленный Python, диплом с отличием, 2023–2024): освоил ООП, модульную архитектуру, PyQt5, Pygame и Telegram API; самостоятельно написал 3 приложения (15-Puzzle, японские кроссворды на 23 модуля, Telegram-бот на 3 режима), выиграл Открытый конкурс Яндекс Лицея (2025) и применил инженерный Python в пайплайнах PyTorch и парсинге данных.',
            github: 'https://github.com/ermolaevdi/yandex-lyceum-python-projects'
          },
          {
            text: 'АНО «Школа 21» (Сбер, «Основы компьютерного зрения», 2024): изучил OpenCV, CNN и GAN в TensorFlow/Keras; самостоятельно обучил классификатор 33 русских букв (точность 89,9% за 10 эпох) и свёрточный БокуGAN (2 000 паттернов 224×224 за 100 эпох), что стало основой для CV-детектора RoboCup.',
            github: 'https://github.com/ermolaevdi/cv-neural-networks-bokugan'
          },
          {
            text: 'Сириус.Курсы (все курсы с отличием: Python, искусственный интеллект, машинное обучение, глубокое обучение): освоил градиентную оптимизацию, функции потерь, регуляризацию и метрики ML; применил при дообучении YOLOX (SimOTA, CIoU/BCE, EMA, дистилляция: Val mAP@0.50 +0.258) и на отборах олимпиады DANO (победитель второго этапа, 2023–2024).'
          },
          {
            text: 'Вечерняя школа CU Junior BA при Центральном университете (2026): изучил Python для анализа данных (Pandas, комбинаторика, теория вероятностей), финансовое моделирование (NPV, FCF, анализ чувствительности) и разбор кейсов; самостоятельно собрал 3-сценарную финансовую модель для ВкусВилл (3-летний NPV +40,3 млн рублей, ROI 210%, окупаемость 18,5 месяца).'
          },
          {
            text: 'IT-Cube (C++ и Qt 5, с отличием, 2021–2022): освоил C++, ООП, работу с указателями и событийную модель Qt; самостоятельно написал игру Arkanoid и более 25 программ с графическим интерфейсом, затем перенёс навыки системного C++ в более чем 40 прошивок роботов на Arduino UNO и ESP32 и разбор GNSS-протокола UBX.',
            github: 'https://github.com/ermolaevdi/it-cube-cpp-qt5-projects'
          },
          {
            text: 'ЗФТШ при МФТИ: заочное обучение по математике, информатике и физике (8–9 классы).'
          }
        ]
      }
    ],
    experience: [
      {
        org: 'RoboCup Asia-Pacific (RCAP) Macao Invitational – детектор мяча и роботов',
        place: 'Макао, Китай',
        title: 'Сборная Центрального университета × STARKIT (МФТИ), 3-е место (гуманоидные роботы Booster K1, CV/ML)',
        period: 'Ноябрь 2026',
        link: '/lab/robocup-macao-booster-k1/',
        github: 'https://github.com/ermolaevdi/robocup-booster-k1-yolox',
        bullets: [
          'Прошёл отбор Центрального университета в сборную и в составе команды занял 3-е место в Макао (ROS 2 Humble, Docker, стек B-Human); лично отвечал за аудит данных и дообучение бортового CV-детектора мяча для камеры Booster K1 (544×448).',
          'Самостоятельно провёл аудит 811 реальных кадров (удалил 7 битых полнокадровых рамок, разбил выборку 30-кадровыми блоками 600 / 91 / 120 без утечки соседних кадров) и восстановил обучаемый PyTorch YOLOX (889 тысяч параметров, 113 слоёв Conv2d) напрямую из ONNX-графа со средним численным расхождением 6.3 × 10⁻⁷.',
          'Реализовал двухэтапное дообучение (5 эпох голова + 8 эпох вся сеть, AdamW, CosineAnnealing, SimOTA, CIoU + BCE, дистилляция на классе роботов от замороженного учителя, EMA 0.992, камерные аугментации) и обратную упаковку в ONNX: поднял Val mAP@0.50 с 0.680 до 0.938 (mAP@0.50:0.95 с 0.395 до 0.692), Val Recall с 0.375 до 0.819; на тесте (порог уверенности 0.60) получил mAP@0.50 = 0.996 (против 0.963 у базовой модели), F1 = 0.976 и 2.7% ложных срабатываний на пустых кадрах.'
        ]
      },
      {
        org: 'Продуктовый кейс ВкусВилл: аналитика возвратов и финансовая модель',
        place: 'Москва',
        title: 'Команда Центрального университета (5 человек) совместно с ВкусВилл: «Восстановление сервиса в онлайн-доставке» – моя роль: Data Analyst',
        period: 'Октябрь – декабрь 2026',
        link: '/lab/vkusvill-service-recovery/',
        github: 'https://github.com/ermolaevdi/vkusvill-service-recovery-analytics',
        bullets: [
          'Лично отвечал за аналитику данных и экономику: очистил и разметил 3 449 отзывов клиентов (дополнительно разобрал 1 337 жалоб на возвраты среди 113 326 отзывов Яндекс Карт), подготовил паспорт инициативы по точечному отзыву бракованной партии через отдел качества и задал stop/go-метрики A/B-пилота (retention 30/60/90 дней, CSAT, маржа, отмены).',
          'Самостоятельно разработал 3-сценарную финансовую модель в Excel (24-месячный FCF, матрица чувствительности 5×5, точка безубыточности на 147,5 млн онлайн-заказов в год) с 16-недельным пилотом на 2 магазинах: обосновал +22,3 млн рублей операционной прибыли в первый год (+46,4 млн рублей в год далее), 3-летний NPV +40,3 млн рублей, ROI 210% и окупаемость 18,5 месяца.'
        ]
      },
      {
        org: 'Автономные роботы, встраиваемая робототехника и GNSS',
        place: 'C++, Python, JavaScript, Arduino, ESP32, Raspberry Pi 4/5',
        title: 'Личные проекты по автономному управлению, телеметрии и бортовому зрению',
        period: '2020–2026',
        link: '/lab/autonomous-robots-embedded-gnss/',
        github: 'https://github.com/ermolaevdi/autonomous-robots-embedded-gnss',
        bullets: [
          'Самостоятельно собрал и запрограммировал линейку мобильных роботов (балансирующий, телеприсутствие, движение по линии, кегельринг, обход препятствий, лабиринт, удержание курса по IMU и компасу): написал более 40 скетчей на C++ (Arduino UNO, ESP32 Wi-Fi/Bluetooth), портировал алгоритмы управления в 25 модулей на JavaScript (Iskra JS) и реализовал 18 модулей автополива с гистерезисом и RTC-таймерами.',
          'Реализовал GPS-трекер, спидометр и одометр на Arduino UNO с приёмником U-blox NEO-M8N (лично настроил профиль в U-Center и парсинг телеметрии UBX); на Raspberry Pi 4 (Robo Pi) запускал алгоритмы OpenCV и детекцию SSDLite MobileNet v2, а на Raspberry Pi 5 развернул локальный Linux/Python веб-сервер для систем «Умный дом» и «Автополив».'
        ]
      },
      {
        org: 'Компьютерное зрение и генеративные модели (CNN, БокуGAN)',
        place: 'TensorFlow/Keras, OpenCV, NumPy',
        title: 'Самостоятельные исследования архитектур классификации и генерации изображений',
        period: '2024–2026',
        link: '/lab/neural-networks-bokugan-cv/',
        github: 'https://github.com/ermolaevdi/cv-neural-networks-bokugan',
        bullets: [
          'Самостоятельно собрал и обучил свёрточную нейросеть для классификации 33 рукописных русских букв (Conv2D, MaxPooling, BatchNormalization, Dropout, нормализация пикселей), доведя точность до 89,9% за 10 эпох, а также провёл сравнение базовой и настроенной CNN-архитектур на MNIST.',
          'Самостоятельно спроектировал и обучил свёрточный GAN (БокуGAN: 5-блочный генератор UpSampling2D/Conv2D из 100-мерного латентного вектора в 224×224×3 и дискриминатор с LeakyReLU и Dropout, оптимизатор Adam), сгенерировав 2 000 паттернов за 100 эпох и экспериментально устранив расходимость обучения через настройку нормализации входов.'
        ]
      },
      {
        org: 'Инженерный журнал CosmosX и пайплайн ML-дайджестов',
        place: 'cosmosx.ru · Python, Astro 7, TypeScript, MDX',
        title: 'Двуязычный журнал по ML/робототехнике и автоматический сборщик научных публикаций',
        period: '2021–2026',
        link: '/lab/cosmosx-ml-digest/',
        github: 'https://github.com/ermolaevdi/cosmosx-site',
        bullets: [
          'Написал автоматический Python-сборщик RSS/Atom-дайджестов (radar_collector.py), который собирает и ранжирует по 27 доменным ключевым словам публикации из 5 источников (arXiv cs.RO, arXiv cs.CV, Hugging Face, ROS Discourse, Simon Willison) в ежедневные Markdown-сводки.',
          'Лично перенёс и поддерживаю двуязычный (RU/EN) журнал с WordPress на статический стек Astro 7 + TypeScript + MDX: разборы ML-экспериментов, таблицы гуманоидных роботов с первоисточниками, автоматический аудит сборки и архив GNSS и электроники 2021–2024 годов.'
        ]
      }
    ],
    topAchievements: [
      'Всероссийская олимпиада школьников (ВсОШ), обществознание – победитель регионального этапа (2025), призёр регионального этапа (2024, 2026), Краснодар.',
      'Открытый конкурс Яндекс Лицея, программирование на Python – победитель, Москва (2025).',
      'Олимпиада Бизнес-смены ЦУ × T-Private, бизнес-кейсы – победитель заключительного этапа, Москва (2025).',
      'Международный форум «Шаг в будущее», секция «Информатика, вычислительная техника, телекоммуникации» – лауреат II степени, специальный диплом РТУ МИРЭА, Москва (2023).',
      'Всероссийский конкурс «Спутник» (Самарский университет), секция «ИТ» – победитель, Самара (2023).'
    ],
    moreAchievements: [
      'XXII Всероссийская конференция «Шаги в науку», секция «Информатика и программирование» – лауреат I степени, Обнинск (2022).',
      'Конференция «Краснодарская научная весна», секция «Математика. ИТ» – лауреат I степени, Краснодар (2022).',
      'Краевой конкурс проектов «Эврика», секция «Информационные технологии» – лауреат I степени, Краснодар (2022).',
      'Олимпиада «Росатом» (РСОШ, II уровень), математика – призёр заключительного этапа, лауреат II степени (2022).',
      'Олимпиада им. Дж. Кл. Максвелла, физика – призёр регионального этапа, Краснодар (2022).',
      'Национальная олимпиада DANO (НИУ ВШЭ × Т-Банк), анализ данных – победитель второго отборочного этапа (2023, 2024).',
      'Всероссийский конкурс «Большая перемена» – полуфиналист, ВДЦ «Смена» (2023).',
      'Турнир по дебатам «Кубок Кубанского научного фонда» – победитель, Краснодар (2024).'
    ],
    skills: [
      { label: 'ML, CV и Data Science', value: 'PyTorch, TensorFlow/Keras, ONNX, YOLOX, OpenCV, NumPy, Pandas, Scikit-learn, аугментации, дистилляция, оценка mAP и F1' },
      { label: 'Языки программирования', value: 'Python, C++ (Qt 5, Arduino/ESP32), SQL, JavaScript, TypeScript, HTML/CSS' },
      { label: 'Робототехника и инфраструктура', value: 'ROS 2 Humble, Docker, Linux (Raspberry Pi 5), Astro, GitHub, Arduino UNO, ESP32, U-blox U-Center (GNSS/UBX)' },
      { label: 'Аналитика', value: 'дизайн A/B-пилотов, финансовое моделирование (NPV, FCF, анализ чувствительности), статистика' },
      { label: 'Языки', value: 'русский – родной, английский – B1' }
    ]
  },
  en: {
    fullName: 'Dmitriy Ermolaev',
    roleLine: 'Applied AI, Central University (Moscow) · ML Engineer, Data Scientist, AI Researcher · Computer Vision & Robotics · Product Analytics',
    location: 'Moscow, Russia',
    email: 'ermolaevdi08@gmail.com',
    telegram: '@ermolaevdi',
    telegramUrl: 'https://t.me/ermolaevdi',
    github: 'github.com/ermolaevdi',
    githubUrl: 'https://github.com/ermolaevdi',
    updatedLabel: 'Updated · December 2026',
    story: [
      'My engineering path started in 2020 in Krasnodar with Arduino electronics, a custom U-blox GNSS tracker with binary UBX protocol parsing, autonomous mobile robots, and early Python/C++ algorithmic apps. In 2021 I launched the first version of CosmosX to document hardware builds, firmware, and experiments.',
      'In 2026 I graduated from Lyceum No. 64 with honors (287/300 Unified State Exam) and joined Central University in Moscow (B.Sc. in Mathematics and Computer Science, Applied AI Track). In my first semester I passed selection into the university humanoid soccer robotics team and placed 3rd at RoboCup Asia-Pacific in Macao alongside MIPT STARKIT on Booster K1 humanoids, where I personally owned dataset auditing and onboard YOLOX detector fine-tuning.',
      'I am focused on Machine Learning, Data Science, AI Research, Computer Vision, and Robotics roles – work where strong math, leakage-free validation, and hands-on model experiments are tested directly on real data and judged by measurable gains.'
    ],
    education: [
      {
        org: 'Central University',
        place: 'Moscow, Russia',
        title: 'B.Sc. in Mathematics and Computer Science, Applied AI Track (TOP-IT)',
        period: '2026–2030',
        bullets: [
          {
            text: 'First-semester coursework: Calculus, Linear Algebra and Geometry, Discrete Mathematics, Introduction to Statistics, Python, Business Analytics, Business Studio.'
          }
        ]
      },
      {
        org: 'Lyceum No. 64',
        place: 'Krasnodar, Russia',
        title: 'High School Diploma with Honors, Medal for Academic Excellence',
        period: 'Graduated 2026',
        bullets: [
          {
            text: 'Unified State Exam (EGE): 287 / 300 (Mathematics – 97, Russian – 97, Computer Science – 93).'
          }
        ]
      },
      {
        org: 'Additional Programs & Applied Outcomes',
        place: '2021–2026',
        title: 'Selective tracks in ML, computer vision, Python, C++, and analytics',
        period: '2021–2026',
        bullets: [
          {
            text: 'Yandex Lyceum (Industrial Python, Honors Diploma, 2023–2024): learned OOP, modular Python, PyQt5, Pygame, and Telegram API; independently built 3 applications (15-Puzzle, 23-module Nonograms engine, 3-mode Telegram quiz bot), won Yandex Lyceum Open Competition (2025), and applied production Python in PyTorch training and data collection pipelines.',
            github: 'https://github.com/ermolaevdi/yandex-lyceum-python-projects'
          },
          {
            text: 'Sber School 21 (Fundamentals of Computer Vision, 2024): studied OpenCV, CNNs, and GANs in TensorFlow/Keras; independently trained a 33-class Cyrillic letter CNN (89.9% accuracy in 10 epochs) and BokuGAN (2,000 generated 224×224 images over 100 epochs), forming the foundation for RoboCup vision.',
            github: 'https://github.com/ermolaevdi/cv-neural-networks-bokugan'
          },
          {
            text: 'Sirius.Courses (all with honors: Python, AI, Machine Learning, Deep Learning): studied gradient optimization, loss functions, regularization, and ML metrics; applied directly to YOLOX fine-tuning (SimOTA, CIoU/BCE, EMA, distillation: Val mAP@0.50 +0.258) and 2× DANO Data Analysis Stage 2 wins (2023–2024).'
          },
          {
            text: 'CU Junior BA Evening School (2026): learned Python data analysis (Pandas, combinatorics, probability), financial modeling (NPV, FCF, sensitivity analysis), and case structuring; independently built the 3-scenario VkusVill model (3-year NPV +40.3M RUB, ROI 210%, 18.5-month payback).'
          },
          {
            text: 'IT-Cube (C++ with Qt 5, honors, 2021–2022): learned C++, OOP, pointers, and Qt Signals/Slots; independently built an Arkanoid game and 25+ GUI programs, then transferred C++ skills into 40+ Arduino UNO/ESP32 robot sketches and UBX GNSS protocol parsing.',
            github: 'https://github.com/ermolaevdi/it-cube-cpp-qt5-projects'
          },
          {
            text: 'MIPT Correspondence School ZFTSh: Mathematics, Computer Science, and Physics (grades 8–9).'
          }
        ]
      }
    ],
    experience: [
      {
        org: 'RoboCup Asia-Pacific (RCAP) Macao Invitational – Ball & Robot Vision',
        place: 'Macao, China',
        title: 'Central University × STARKIT (MIPT), 3rd Place (Booster K1 Humanoid Robots, CV/ML)',
        period: 'November 2026',
        link: '/en/lab/robocup-macao-booster-k1/',
        github: 'https://github.com/ermolaevdi/robocup-booster-k1-yolox',
        bullets: [
          'Passed Central University selection into the joint soccer robotics team and placed 3rd in Macao (ROS 2 Humble, Docker, B-Human stack); personally owned dataset auditing and onboard ball-detector fine-tuning for the Booster K1 camera (544×448).',
          'Independently audited 811 real robot frames (removed 7 corrupted full-frame boxes, built a leakage-free 30-frame block split 600 / 91 / 120) and reconstructed a trainable PyTorch YOLOX model (889K parameters, 113 Conv2d layers) directly from the ONNX graph with 6.3 × 10⁻⁷ mean numerical parity.',
          'Implemented two-stage fine-tuning (5 epochs head warmup + 8 epochs full unfreeze, AdamW, CosineAnnealing, SimOTA, CIoU + BCE, frozen-teacher distillation on the robot class, EMA 0.992, camera augmentations) and repacked weights into ONNX: boosted Val mAP@0.50 from 0.680 to 0.938 (mAP@0.50:0.95 from 0.395 to 0.692), Val Recall from 0.375 to 0.819; achieved test (confidence threshold 0.60) mAP@0.50 = 0.996 (vs. 0.963 baseline), F1 = 0.976, and 2.7% false positives on empty frames.'
        ]
      },
      {
        org: 'VkusVill Product Case: Return Analytics & Financial Model',
        place: 'Moscow, Russia',
        title: '5-Person Central University Team with VkusVill: Service Recovery in Online Delivery – My Role: Data Analyst',
        period: 'October – December 2026',
        link: '/en/lab/vkusvill-service-recovery/',
        github: 'https://github.com/ermolaevdi/vkusvill-service-recovery-analytics',
        bullets: [
          'Personally owned data analysis and unit economics: cleaned and categorized 3,449 customer reviews (plus audited 1,337 return complaints across 113,326 Yandex Maps reviews), authored the QA-verified defective-batch recall initiative passport, and defined A/B pilot stop/go metrics (30/60/90-day retention, CSAT, margin, cancellations).',
          'Independently built a 3-scenario Excel financial model (24-month FCF, 5×5 sensitivity matrix, breakeven calibrated on 147.5M annual online orders) with a 16-week 2-store pilot: quantified +22.3M RUB Year-1 operating profit (+46.4M RUB/year steady-state), 3-year NPV +40.3M RUB, ROI 210%, and 18.5-month payback.'
        ]
      },
      {
        org: 'Autonomous Robots, Embedded Robotics & GNSS',
        place: 'C++, Python, JavaScript, Arduino, ESP32, Raspberry Pi 4/5',
        title: 'Independent Control Systems, Telemetry & Edge Vision Prototypes',
        period: '2020–2026',
        link: '/en/lab/autonomous-robots-embedded-gnss/',
        github: 'https://github.com/ermolaevdi/autonomous-robots-embedded-gnss',
        bullets: [
          'Independently assembled and programmed mobile robots (self-balancing, telepresence, line-following, kegelring, obstacle avoidance, maze solving, IMU/compass heading hold): authored 40+ C++ sketches (Arduino UNO, ESP32 Wi-Fi/Bluetooth), ported control loops to 25 JavaScript modules on Iskra JS, and wrote 18 hysteresis/RTC automated-irrigation scripts.',
          'Built a GPS tracker, speedometer, and odometer on Arduino UNO with U-blox NEO-M8N (personally configuring U-Center profiles and UBX telemetry parsing); ran OpenCV and SSDLite MobileNet v2 object detection on Raspberry Pi 4 (Robo Pi), and deployed a local Linux/Python web server on Raspberry Pi 5 for Smart Home and automated irrigation.'
        ]
      },
      {
        org: 'Computer Vision & Generative Models (CNN, BokuGAN)',
        place: 'TensorFlow/Keras, OpenCV, NumPy',
        title: 'Independent Neural Architecture & Training Stability Experiments',
        period: '2024–2026',
        link: '/en/lab/neural-networks-bokugan-cv/',
        github: 'https://github.com/ermolaevdi/cv-neural-networks-bokugan',
        bullets: [
          'Independently built and trained a CNN classifier for 33 handwritten Cyrillic letters (Conv2D, MaxPooling, BatchNormalization, Dropout, pixel normalization), reaching 89.9% accuracy in 10 epochs, and benchmarked baseline vs. tuned CNN architectures on MNIST.',
          'Independently designed and trained a convolutional GAN (BokuGAN: 5-block UpSampling2D/Conv2D generator mapping a 100-dimensional latent vector to 224×224×3 and LeakyReLU/Dropout discriminator, Adam), producing 2,000 samples over 100 epochs while resolving training divergence through input normalization tuning.'
        ]
      },
      {
        org: 'CosmosX Engineering Journal & ML Digest Pipeline',
        place: 'cosmosx.ru · Python, Astro 7, TypeScript, MDX',
        title: 'Bilingual ML/Robotics Journal & Automated Research Feed Collector',
        period: '2021–2026',
        link: '/en/lab/cosmosx-ml-digest/',
        github: 'https://github.com/ermolaevdi/cosmosx-site',
        bullets: [
          'Wrote an automated Python RSS/Atom collector (radar_collector.py) that ingests and ranks updates across 5 feeds (arXiv cs.RO, arXiv cs.CV, Hugging Face, ROS Discourse, Simon Willison) against 27 robotics/CV/ML keywords into daily Markdown digests.',
          'Independently migrated and maintain the bilingual (RU/EN) journal from WordPress to static Astro 7 + TypeScript + MDX featuring ML experiment write-ups, source-backed humanoid robot tables, automated build audits, and a 2021–2024 GNSS/hardware archive.'
        ]
      }
    ],
    topAchievements: [
      'All-Russian School Olympiad (VSOSh), Social Studies – Regional Winner (2025), 2× Regional Prizewinner (2024, 2026), Krasnodar.',
      'Yandex Lyceum Open Competition, Python Programming – Winner, Moscow (2025).',
      'Central University × T-Private Business Camp Olympiad, Business Cases – Finals Winner, Moscow (2025).',
      'Step into the Future International Youth Forum, CS & Telecom Section – 2nd Degree Laureate, MIREA Special Diploma, Moscow (2023).',
      'Sputnik All-Russian Engineering Contest (Samara University), IT Section – Winner, Samara (2023).'
    ],
    moreAchievements: [
      'XXII Steps to Science National Conference, CS & Programming Section – 1st Degree Laureate, Obninsk (2022).',
      'Krasnodar Science Spring Conference, Math & IT Section – 1st Degree Laureate, Krasnodar (2022).',
      'Eureka Regional Research Contest, IT Section – 1st Degree Laureate, Krasnodar (2022).',
      'Rosatom Physics & Math Olympiad (Level 2), Mathematics – Finals Prizewinner, 2nd Degree Laureate (2022).',
      'Maxwell All-Russian Physics Olympiad, Physics – Regional Prizewinner, Krasnodar (2022).',
      'DANO National Data Analysis Olympiad (HSE × T-Bank), Data Analysis – Second Qualification Stage Winner (2023, 2024).',
      'Big Change All-Russian Contest – Semifinalist, VDC Smena (2023).',
      'Kuban Science Foundation Debate Cup – Tournament Winner, Krasnodar (2024).'
    ],
    skills: [
      { label: 'ML, CV & Data Science', value: 'PyTorch, TensorFlow/Keras, ONNX, YOLOX, OpenCV, NumPy, Pandas, Scikit-learn, Augmentations, Distillation, mAP/F1 Evaluation' },
      { label: 'Programming Languages', value: 'Python, C++ (Qt 5, Arduino/ESP32), SQL, JavaScript, TypeScript, HTML/CSS' },
      { label: 'Robotics & Infrastructure', value: 'ROS 2 Humble, Docker, Linux (Raspberry Pi 5), Astro, GitHub, Arduino UNO, ESP32, U-blox U-Center (GNSS/UBX)' },
      { label: 'Analytics', value: 'A/B Pilot Design, Financial Modeling (NPV, FCF, Sensitivity Analysis), Statistics' },
      { label: 'Languages', value: 'Russian – Native, English – B1' }
    ]
  }
};
