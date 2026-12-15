/**
 * Single source of truth for technical, ML, robotics, hardware, and analytics tooltips
 * across CosmosX (used by both Astro view helpers and Markdown rehype auto-annotation).
 *
 * Ordering matters: longer / more specific patterns come before shorter substrings
 * (e.g., `ROS 2 Humble` before `ROS 2`, `AdamW` before `Adam`, `ONNX Runtime` before `ONNX`).
 */

const L = '(?<![А-Яа-яЁёA-Za-z0-9_])';
const R = '(?![А-Яа-яЁёA-Za-z0-9_])';

const rx = (body, flags = '') => new RegExp(`${L}(?:${body})${R}`, flags);

export const GLOSSARY = [
  // === Robotics & Simulation ===
  {
    id: 'physical-ai',
    pattern: rx('Physical AI'),
    term: { ru: 'Physical AI (Физический ИИ)', en: 'Physical AI' },
    tip: {
      ru: 'Системы искусственного интеллекта, которые работают не только в тексте или браузере, а управляют физическими роботами и машинами в реальном мире.',
      en: 'AI systems embodied in physical robots and machines that perceive and act in the real world rather than purely in software.'
    }
  },
  {
    id: 'starkit',
    pattern: rx('STARKIT'),
    term: { ru: 'STARKIT (МФТИ)', en: 'STARKIT (MIPT)' },
    tip: {
      ru: 'Спортивная и исследовательская лаборатория робототехники МФТИ, многократный участник и призёр международных соревнований автономного робофутбола RoboCup.',
      en: 'MIPT’s humanoid robotics lab and RoboCup team, collaborating with Central University on Booster K1 autonomous soccer.'
    }
  },
  {
    id: 'agility-arc',
    pattern: rx('Agility Arc'),
    term: { ru: 'Agility Arc', en: 'Agility Arc' },
    tip: {
      ru: 'Облачная платформа компании Agility Robotics для централизованного управления парком складских роботов Digit: раздача заданий, мониторинг батареи и аналитика смен.',
      en: 'Agility Robotics’ cloud fleet-management platform for orchestrating warehouse Digit robots, assigning workflows, and monitoring shift uptime.'
    }
  },
  {
    id: 'helix-vla',
    pattern: rx('Helix'),
    term: { ru: 'Helix (VLA-модель Figure AI)', en: 'Helix (Figure AI VLA)' },
    tip: {
      ru: 'Закрытая нейросеть Vision-Language-Action компании Figure AI, которая переводит видео с камер и текстовую команду напрямую в скоординированные движения рук и корпуса гуманоида.',
      en: 'Figure AI’s proprietary Vision-Language-Action model translating camera streams and natural-language instructions directly into upper-body humanoid control.'
    }
  },
  {
    id: 'locomotion',
    pattern: rx('локомоц(?:ия|ии|ию|ией)|locomotion', 'i'),
    term: { ru: 'Локомоция', en: 'Locomotion' },
    tip: {
      ru: 'Алгоритмы устойчивой ходьбы, удержания равновесия и перемещения шагающего робота по реальному покрытию.',
      en: 'Control policies enabling a legged robot to walk, balance, turn, and recover on real surfaces.'
    }
  },
  {
    id: 'localization',
    pattern: rx('локализац(?:ия|ии|ию|ией)|localization', 'i'),
    term: { ru: 'Локализация', en: 'Localization' },
    tip: {
      ru: 'Определение точных координат и ориентации робота на поле (или точных координат объекта в кадре камеры).',
      en: 'Estimating a robot’s exact position and heading on the field (or an object’s exact box coordinates in an image).'
    }
  },
  {
    id: 'ros-discourse',
    pattern: rx('ROS Discourse'),
    term: { ru: 'ROS Discourse', en: 'ROS Discourse' },
    tip: {
      ru: 'Официальный инженерный форум сообщества разработчиков ROS, где публикуют релизы, разборы багов и новости робототехники.',
      en: 'Official community engineering forum for ROS developers covering releases, bug reports, and robotics updates.'
    }
  },
  {
    id: 'ros2',
    pattern: rx('ROS 2 Humble|ROS 2'),
    term: { ru: 'ROS 2 (Robot Operating System 2)', en: 'ROS 2 (Robot Operating System 2)' },
    tip: {
      ru: 'Стандартная программная среда для роботов, через которую обмениваются данными камеры, нейросети, планировщик и приводы. Humble – её стабильный релиз с долгосрочной поддержкой.',
      en: 'Standard robotics middleware connecting cameras, neural nets, planning, and actuators. Humble is its widely used long-term support release.'
    }
  },
  {
    id: 'robocup',
    pattern: rx('RoboCup Asia-Pacific(?: \\(RCAP\\))?|RoboCup'),
    term: { ru: 'RoboCup', en: 'RoboCup' },
    tip: {
      ru: 'Международный чемпионат по автономной робототехнике: роботы играют в футбол полностью самостоятельно, без джойстиков и ручного управления во время матча.',
      en: 'International autonomous robotics competition where robots play soccer completely on their own without remote human control.'
    }
  },
  {
    id: 'booster-k1',
    pattern: rx('Booster K1'),
    term: { ru: 'Booster K1', en: 'Booster K1' },
    tip: {
      ru: 'Компактный серийный гуманоидный робот компании Booster Robotics, созданный для университетских исследований и соревнований RoboCup.',
      en: 'Compact production humanoid robot by Booster Robotics built for university research and RoboCup soccer.'
    }
  },
  {
    id: 'unitree-g1',
    pattern: rx('Unitree G1'),
    term: { ru: 'Unitree G1', en: 'Unitree G1' },
    tip: {
      ru: 'Серийный исследовательский робот-гуманоид (рост ~1,3 м, Unitree Robotics) с открытым SDK и большим сообществом по обучению ходьбе.',
      en: 'Mass-produced ~1.3 m research humanoid by Unitree Robotics with an open SDK and active locomotion community.'
    }
  },
  {
    id: 'b-human',
    pattern: rx('B-Human'),
    term: { ru: 'B-Human', en: 'B-Human' },
    tip: {
      ru: 'Известный открытый программный стек для автономного робофутбола RoboCup: поведение игроков, локализация на поле и компьютерное зрение.',
      en: 'Well-known open-source RoboCup humanoid soccer software stack covering team behavior, localization, and vision.'
    }
  },
  {
    id: 'nvidia-isaac',
    pattern: rx('NVIDIA Isaac Sim|NVIDIA Isaac Lab'),
    term: { ru: 'NVIDIA Isaac Sim / Isaac Lab', en: 'NVIDIA Isaac Sim / Isaac Lab' },
    tip: {
      ru: 'Физический симулятор и среда обучения роботов от NVIDIA на видеокартах: позволяет прогонять тысячи виртуальных роботов параллельно до запуска на реальном железе.',
      en: 'GPU-accelerated physics simulator and robot-learning framework by NVIDIA for training thousands of virtual robots in parallel before hardware deployment.'
    }
  },
  {
    id: 'mujoco',
    pattern: rx('MuJoCo'),
    term: { ru: 'MuJoCo', en: 'MuJoCo' },
    tip: {
      ru: 'Быстрый открытый физический движок (Multi-Joint dynamics with Contact), ставший стандартом для симуляции шагающих роботов и обучения управлению.',
      en: 'Fast open-source physics engine (Multi-Joint dynamics with Contact) widely used to simulate legged robots and train locomotion policies.'
    }
  },
  {
    id: 'nvidia-jetson',
    pattern: rx('NVIDIA Jetson|Jetson'),
    term: { ru: 'NVIDIA Jetson', en: 'NVIDIA Jetson' },
    tip: {
      ru: 'Компактный одноплатный компьютер со встроенной графикой NVIDIA, который устанавливают прямо внутрь робота для запуска нейросетей на борту.',
      en: 'Compact embedded computer with an NVIDIA GPU mounted inside robots to run neural networks onboard.'
    }
  },
  {
    id: 'unitree-sdk2',
    pattern: rx('Unitree SDK2|unitree_sdk2|SDK'),
    term: { ru: 'SDK (Software Development Kit)', en: 'SDK (Software Development Kit)' },
    tip: {
      ru: 'Официальный набор библиотек, интерфейсов и примеров кода от производителя, позволяющий управлять роботом или платформой из своих программ.',
      en: 'Official libraries, interfaces, and code examples from a vendor for programming a robot or platform.'
    }
  },
  {
    id: 'sim-to-real',
    pattern: rx('sim-to-real', 'i'),
    term: { ru: 'sim-to-real', en: 'sim-to-real' },
    tip: {
      ru: 'Перенос навыков из компьютерного симулятора на физического робота: сначала алгоритм миллионы раз тренируется в виртуальной физике, а затем запускается на реальном железе.',
      en: 'Transferring policies trained in a physics simulator onto a real physical robot.'
    }
  },
  {
    id: 'rl',
    pattern: rx('reinforcement[- ]learning|RL'),
    term: { ru: 'RL (Обучение с подкреплением)', en: 'RL (Reinforcement Learning)' },
    tip: {
      ru: 'Подход к обучению, при котором робот пробует действия в среде и получает числовую награду или штраф (например, за устойчивый шаг), постепенно находя оптимальную стратегию.',
      en: 'Machine learning paradigm where a robot learns by trial and error, maximizing a reward signal (such as stable walking) in simulation or the real world.'
    }
  },
  {
    id: 'vla',
    pattern: rx('VLA-модел[а-яё]+|VLA'),
    term: { ru: 'VLA (Vision-Language-Action)', en: 'VLA (Vision-Language-Action)' },
    tip: {
      ru: 'Нейросеть «зрение – язык – действие»: получает картинку с камер и текстовую задачу, а на выходе сразу выдаёт команды для моторов робота.',
      en: 'Vision-Language-Action model that takes camera images and text instructions and outputs robot motor actions directly.'
    }
  },
  {
    id: 'teleoperation',
    pattern: rx('телеоперац[а-яё]+|teleoperation', 'i'),
    term: { ru: 'Телеоперация', en: 'Teleoperation' },
    tip: {
      ru: 'Дистанционное управление роботом живым оператором (обычно через VR-шлем и контроллеры). Так собирают обучающие примеры движений и страхуют робота в сложных задачах.',
      en: 'Remote human control of a robot (often via VR headset and controllers) used to collect training demonstrations or handle tricky tasks.'
    }
  },
  {
    id: 'world-models',
    pattern: rx('world models', 'i'),
    term: { ru: 'World models (модели мира)', en: 'World models' },
    tip: {
      ru: 'Нейросети, которые учатся предсказывать, как изменится окружающая среда после конкретного действия робота, чтобы планировать движения заранее.',
      en: 'Neural networks that predict how the physical world will evolve after an action, enabling internal simulation and planning.'
    }
  },
  {
    id: 'tendon-drive',
    pattern: rx('tendon-driven?', 'i'),
    term: { ru: 'Тросовый привод (tendon-drive)', en: 'Tendon-drive' },
    tip: {
      ru: 'Механизм, в котором моторы тянут гибкие тросы, как сухожилия в руке человека. Это делает движения робота мягче и безопаснее при случайном столкновении с людьми.',
      en: 'Actuation mechanism where motors pull flexible cables like biological tendons, making limbs lighter and safer around humans.'
    }
  },
  {
    id: 'raas',
    pattern: rx('RaaS'),
    term: { ru: 'RaaS (Robot-as-a-Service)', en: 'RaaS (Robotics-as-a-Service)' },
    tip: {
      ru: 'Модель аренды роботов по подписке: компания не покупает машину целиком, а платит регулярный взнос за её работу, обслуживание и обновления.',
      en: 'Renting robots via subscription with maintenance, fleet software, and updates included.'
    }
  },
  {
    id: 'kegelring',
    pattern: rx('кегельринг[а-яё]*|kegelring', 'i'),
    term: { ru: 'Кегельринг', en: 'Kegelring' },
    tip: {
      ru: 'Классическое соревнование автономных мобильных роботов: нужно самостоятельно найти и вытолкнуть банки-кегли за пределы чёрного круга, не выехав за линию.',
      en: 'Classic autonomous mobile-robotics contest: locate and push cans out of a black boundary ring without crossing the line.'
    }
  },

  // === Deep Learning, Computer Vision & Training Pipelines ===
  {
    id: 'onnx-runtime',
    pattern: rx('ONNX Runtime'),
    term: { ru: 'ONNX Runtime', en: 'ONNX Runtime' },
    tip: {
      ru: 'Высокопроизводительный движок запуска готовых нейросетей в формате ONNX на обычных процессорах, видеокартах и бортовых компьютерах роботов.',
      en: 'High-performance inference engine for running ONNX models efficiently on CPUs, GPUs, and edge robot hardware.'
    }
  },
  {
    id: 'onnx',
    pattern: rx('ONNX(?:-граф[а-яё]*|-модел[а-яё]+|-файл[а-яё]*)?'),
    term: { ru: 'ONNX', en: 'ONNX' },
    tip: {
      ru: 'Open Neural Network Exchange – открытый переносимый формат готовых нейросетей, позволяющий запускать модели из PyTorch на роботах и обычных процессорах без тяжёлых библиотек обучения.',
      en: 'Open Neural Network Exchange – portable model format for running trained neural networks fast on robots and edge CPUs without full training frameworks.'
    }
  },
  {
    id: 'tensorrt',
    pattern: rx('TensorRT'),
    term: { ru: 'TensorRT', en: 'TensorRT' },
    tip: {
      ru: 'Движок оптимизации и ускорения нейросетей от NVIDIA под видеокарты и бортовые модули Jetson.',
      en: 'NVIDIA’s high-speed inference optimizer and runtime for GPUs and embedded Jetson boards.'
    }
  },
  {
    id: 'pytorch',
    pattern: rx('PyTorch(?:-модел[а-яё]+)?'),
    term: { ru: 'PyTorch', en: 'PyTorch' },
    tip: {
      ru: 'Основной фреймворк на Python для создания, обучения и отладки нейросетей.',
      en: 'Leading Python deep-learning framework for building, training, and debugging neural networks.'
    }
  },
  {
    id: 'tensorflow',
    pattern: rx('TensorFlow'),
    term: { ru: 'TensorFlow', en: 'TensorFlow' },
    tip: {
      ru: 'Крупный открытый фреймворк машинного обучения от Google для построения, обучения и развёртывания нейросетей (поверх него работает Keras).',
      en: 'Google’s open-source machine-learning framework for building, training, and deploying neural networks (underlying Keras).'
    }
  },
  {
    id: 'keras',
    pattern: rx('Keras'),
    term: { ru: 'Keras', en: 'Keras' },
    tip: {
      ru: 'Высокоуровневая библиотека на Python (поверх TensorFlow), позволяющая быстро собирать и обучать нейросети из готовых слоёв.',
      en: 'High-level Python deep-learning library (running on TensorFlow) for composing and training neural networks layer by layer.'
    }
  },
  {
    id: 'opencv',
    pattern: rx('OpenCV'),
    term: { ru: 'OpenCV', en: 'OpenCV' },
    tip: {
      ru: 'Open Source Computer Vision Library – главная открытая библиотека для работы с камерами, обработки изображений и классического компьютерного зрения.',
      en: 'Open Source Computer Vision Library – the standard open-source toolkit for camera capture, image processing, and computer vision.'
    }
  },
  {
    id: 'yolox',
    pattern: rx('YOLOX'),
    term: { ru: 'YOLOX', en: 'YOLOX' },
    tip: {
      ru: 'Компактная и быстрая нейросеть-детектор, которая находит объекты на видеокадре в реальном времени прямо на бортовом компьютере.',
      en: 'Compact, fast real-time object detection neural network well suited for onboard robot cameras.'
    }
  },
  {
    id: 'sam2',
    pattern: rx('Meta SAM 2|SAM 2'),
    term: { ru: 'Meta SAM 2', en: 'Meta SAM 2' },
    tip: {
      ru: 'Segment Anything Model 2 – открытая модель компьютерного зрения от Meta, которая умеет автоматически выделять точные маски объектов на фото и видео.',
      en: 'Meta’s Segment Anything Model 2 – an open vision foundation model that segments and tracks objects across images and video.'
    }
  },
  {
    id: 'grounding-dino',
    pattern: rx('GroundingDINO'),
    term: { ru: 'GroundingDINO', en: 'GroundingDINO' },
    tip: {
      ru: 'Открытая модель компьютерного зрения, которая находит объекты на изображении по произвольному текстовому описанию без отдельного переобучения.',
      en: 'Open-set vision detector that locates objects in images from arbitrary text prompts without custom retraining.'
    }
  },
  {
    id: 'adamw',
    pattern: rx('AdamW'),
    term: { ru: 'AdamW', en: 'AdamW' },
    tip: {
      ru: 'Популярный алгоритм оптимизации весов нейросети во время обучения с корректным контролем переобучения (decoupled weight decay).',
      en: 'Widely used neural-network optimizer with decoupled weight decay to keep overfitting in check.'
    }
  },
  {
    id: 'adam',
    pattern: rx('Adam'),
    term: { ru: 'Adam', en: 'Adam' },
    tip: {
      ru: 'Адаптивный алгоритм оптимизации, который автоматически подбирает скорость обновления весов для каждого параметра нейросети отдельно.',
      en: 'Adaptive optimizer that tunes update step sizes independently for each neural-network parameter.'
    }
  },
  {
    id: 'cosine-annealing',
    pattern: rx('CosineAnnealing'),
    term: { ru: 'CosineAnnealing', en: 'CosineAnnealing' },
    tip: {
      ru: 'Расписание плавного снижения шага обучения по кривой косинуса: в начале сеть быстро находит общее решение, а к концу аккуратно доводит веса до максимума точности.',
      en: 'Smooth cosine learning-rate schedule that makes fast progress early and refines weights gently near the end of training.'
    }
  },
  {
    id: 'learning-rate',
    pattern: rx('learning rates?', 'i'),
    term: { ru: 'Learning rate (шаг обучения)', en: 'Learning rate' },
    tip: {
      ru: 'Размер шага, с которым нейросеть меняет свои веса после каждой ошибки. Слишком большой шаг ломает обучение, слишком маленький – делает его бесполезно медленным.',
      en: 'Step size controlling how much neural-network weights shift after each batch of errors.'
    }
  },
  {
    id: 'simota',
    pattern: rx('SimOTA'),
    term: { ru: 'SimOTA', en: 'SimOTA' },
    tip: {
      ru: 'Алгоритм динамического назначения целей из YOLOX: во время обучения он автоматически выбирает, какие ячейки сетки лучше всего отвечают за предсказание конкретного объекта.',
      en: 'YOLOX’s dynamic label assignment algorithm that matches ground-truth boxes to the best grid predictions during training.'
    }
  },
  {
    id: 'ciou',
    pattern: rx('CIoU'),
    term: { ru: 'CIoU (Complete IoU)', en: 'CIoU (Complete IoU)' },
    tip: {
      ru: 'Функция потерь для рамок объектов: оценивает не только площадь перекрытия предсказанной и реальной рамки, но и расстояние между их центрами и совпадение пропорций.',
      en: 'Bounding-box regression loss that scores overlap area, center distance, and aspect-ratio match against the ground-truth box.'
    }
  },
  {
    id: 'bce',
    pattern: rx('BCE'),
    term: { ru: 'BCE (Бинарная кросс-энтропия)', en: 'BCE (Binary Cross-Entropy)' },
    tip: {
      ru: 'Функция потерь, которая оценивает уверенность модели в бинарном ответе «да/нет» – например, есть ли объект внутри найденной рамки.',
      en: 'Binary Cross-Entropy loss measuring how well the model predicts yes/no confidence, such as whether an object is present.'
    }
  },
  {
    id: 'distillation',
    pattern: rx('дистилляц(?:ия|ии|ией|ию)|(?:frozen-teacher |teacher |knowledge )?distillation', 'i'),
    term: { ru: 'Дистилляция знаний', en: 'Knowledge distillation' },
    tip: {
      ru: 'Приём обучения, при котором исходная «замороженная» модель-учитель подсказывает новой сети свои ответы, чтобы новая модель сохранила прежние навыки и не забыла старые классы.',
      en: 'Training technique where a frozen teacher model guides the fine-tuned student network so it preserves prior skills without catastrophic forgetting.'
    }
  },
  {
    id: 'ema',
    pattern: rx('EMA(?: \\([^)]+\\))?'),
    term: { ru: 'EMA (Exponential Moving Average)', en: 'EMA (Exponential Moving Average)' },
    tip: {
      ru: 'Плавное скользящее среднее весов нейросети за последние шаги обучения – сглаживает случайные колебания и делает итоговые предсказания стабильнее.',
      en: 'Exponential Moving Average of model weights over recent training steps, smoothing noisy updates for steadier accuracy.'
    }
  },
  {
    id: 'augmentations',
    pattern: rx('аугментац(?:ия|ии|ий|иям|иями|иях|ию)|augmentations?', 'i'),
    term: { ru: 'Аугментации', en: 'Augmentations' },
    tip: {
      ru: 'Искусственные контролируемые искажения обучающих кадров (размытие, шум, смена освещения, сдвиги), которые учат нейросеть не ломаться в реальных условиях съёмки.',
      en: 'Controlled synthetic distortions (blur, noise, lighting shifts, crops) added during training so a vision model handles real-world camera conditions.'
    }
  },
  {
    id: 'hsv',
    pattern: rx('HSV(?: jitter)?'),
    term: { ru: 'HSV (Hue, Saturation, Value)', en: 'HSV (Hue, Saturation, Value)' },
    tip: {
      ru: 'Цветовая модель «оттенок – насыщенность – яркость». Небольшие случайные сдвиги в HSV во время обучения учат нейросеть не зависеть от тёплого или холодного освещения в зале.',
      en: 'Hue-Saturation-Value color space. Small random HSV shifts during training help detectors stay reliable under different lighting.'
    }
  },
  {
    id: 'motion-blur',
    pattern: rx('motion blur', 'i'),
    term: { ru: 'Motion blur (смазывание в движении)', en: 'Motion blur' },
    tip: {
      ru: 'Эффект направленного смазывания изображения при быстром движении объекта или резком повороте камеры робота.',
      en: 'Directional image smear caused by fast object movement or sudden camera rotation on a walking robot.'
    }
  },
  {
    id: 'gaussian-noise',
    pattern: rx('гауссов[а-яё]* шум[а-яё]*|Gaussian noise', 'i'),
    term: { ru: 'Гауссов шум', en: 'Gaussian noise' },
    tip: {
      ru: 'Случайная «зернистость» яркости пикселей (по нормальному распределению), имитирующая цифровой шум матрицы камеры при слабом освещении.',
      en: 'Random pixel-level grain following a normal distribution, simulating real camera sensor noise in dim light.'
    }
  },
  {
    id: 'cutout',
    pattern: rx('cutout', 'i'),
    term: { ru: 'Cutout', en: 'Cutout' },
    tip: {
      ru: 'Приём аугментации, при котором на обучающем кадре случайно закрывают небольшой прямоугольник – модель учится узнавать объект, даже если его частично перекрыли.',
      en: 'Augmentation that randomly masks small patches during training so the detector recognizes partially occluded objects.'
    }
  },
  {
    id: 'upsampling2d',
    pattern: rx('UpSampling2D'),
    term: { ru: 'UpSampling2D', en: 'UpSampling2D' },
    tip: {
      ru: 'Слой нейросети, который увеличивает пространственное разрешение карты признаков (обычно вдвое), позволяя генератору постепенно собирать картинку от грубой схемы к мелким деталям.',
      en: 'Neural-network layer that scales up feature-map resolution (typically 2×), letting a generator build images from coarse structure to fine detail.'
    }
  },
  {
    id: 'conv2d',
    pattern: rx('Conv2[dD]'),
    term: { ru: 'Conv2D (Двумерная свёртка)', en: 'Conv2D (2D Convolution)' },
    tip: {
      ru: 'Базовый строительный блок нейросетей компьютерного зрения: компактный фильтр скользит по изображению и выделяет границы, текстуры и формы объектов.',
      en: 'Core computer-vision layer where small learned filters slide across an image to extract edges, textures, and object shapes.'
    }
  },
  {
    id: 'maxpooling',
    pattern: rx('MaxPooling'),
    term: { ru: 'MaxPooling', en: 'MaxPooling' },
    tip: {
      ru: 'Слой сжатия карты признаков: оставляет самый сильный отклик в каждом небольшом окне, ускоряя сеть и делая её устойчивее к мелким сдвигам картинки.',
      en: 'Downsampling layer that keeps the strongest activation in each small window, speeding up inference and adding shift tolerance.'
    }
  },
  {
    id: 'batch-norm',
    pattern: rx('BatchNormalization'),
    term: { ru: 'BatchNormalization', en: 'BatchNormalization' },
    tip: {
      ru: 'Слой, который приводит промежуточные активации внутри нейросети к стабильному масштабу – благодаря этому модель учится быстрее и устойчивее.',
      en: 'Layer that keeps intermediate neural-network activations cleanly scaled during training, speeding up convergence and improving stability.'
    }
  },
  {
    id: 'leaky-relu',
    pattern: rx('LeakyReLU'),
    term: { ru: 'LeakyReLU', en: 'LeakyReLU' },
    tip: {
      ru: 'Нелинейная функция активации, которая пропускает слабый сигнал даже для отрицательных значений и помогает избежать «умирания» нейронов при обучении GAN.',
      en: 'Activation function that preserves a small slope for negative values, preventing dead neurons during GAN training.'
    }
  },
  {
    id: 'dropout',
    pattern: rx('Dropout'),
    term: { ru: 'Dropout', en: 'Dropout' },
    tip: {
      ru: 'Приём регуляризации: на каждом шаге обучения случайно «выключается» часть нейронов, чтобы сеть не зубрила обучающие примеры наизусть.',
      en: 'Regularization layer that randomly turns off neurons during training so the network cannot simply memorize training samples.'
    }
  },
  {
    id: 'mode-collapse',
    pattern: rx('mode collapse', 'i'),
    term: { ru: 'Mode collapse', en: 'Mode collapse' },
    tip: {
      ru: 'Типичная проблема обучения GAN: генератор находит один-два шаблона, которые обманывают дискриминатор, и начинает выдавать только их вместо разнообразия.',
      en: 'Common GAN failure where the generator discovers one or two outputs that fool the discriminator and repeats them instead of producing diverse images.'
    }
  },
  {
    id: 'gan',
    pattern: rx('GAN(?:-сет[а-яё]+)?'),
    term: { ru: 'GAN (Генеративно-состязательная сеть)', en: 'GAN (Generative Adversarial Network)' },
    tip: {
      ru: 'Пара соревнующихся нейросетей: Генератор учится рисовать правдоподобную картинку из случайного шума, а Дискриминатор – отличать её от настоящей.',
      en: 'Two competing neural nets where a Generator learns to synthesize realistic images from noise while a Discriminator learns to spot fakes.'
    }
  },
  {
    id: 'cnn',
    pattern: rx('CNN'),
    term: { ru: 'CNN (Свёрточная нейросеть)', en: 'CNN (Convolutional Neural Network)' },
    tip: {
      ru: 'Архитектура нейросети для изображений: маленькие обучаемые фильтры скользят по картинке и шаг за шагом выделяют линии, углы и формы объектов.',
      en: 'Image-focused neural architecture where sliding filters extract edges, textures, and higher-level shapes.'
    }
  },
  {
    id: 'mnist',
    pattern: rx('MNIST'),
    term: { ru: 'MNIST', en: 'MNIST' },
    tip: {
      ru: 'Классический открытый набор из 70 000 изображений рукописных цифр от 0 до 9 – стандартная учебная проверка для свёрточных нейросетей.',
      en: 'Classic benchmark dataset of 70,000 handwritten digits (0–9) used to test and verify convolutional neural networks.'
    }
  },
  {
    id: 'map50-95',
    pattern: rx('(?:Val |Test )?mAP@0\\.50:0\\.95'),
    term: { ru: 'mAP@0.50:0.95', en: 'mAP@0.50:0.95' },
    tip: {
      ru: 'Строгая метрика точности детектора (стандарт COCO): усредняет mAP по десяти порогам перекрытия рамки от 50% до 95% с шагом 5%. Высокое значение означает, что рамка сидит на объекте максимально плотно.',
      en: 'Strict COCO-style detector metric averaging mAP across 10 overlap thresholds from 50% to 95%, rewarding tightly aligned bounding boxes.'
    }
  },
  {
    id: 'map50',
    pattern: rx('(?:Val |Test )?mAP@0\\.50'),
    term: { ru: 'mAP@0.50', en: 'mAP@0.50' },
    tip: {
      ru: 'Mean Average Precision при пороге перекрытия 50% (от 0 до 1): главная метрика качества детектора, учитывающая одновременно долю найденных объектов и редкость ложных срабатываний.',
      en: 'Mean Average Precision at 50% box overlap (0 to 1) – standard detector score balancing how many targets are found against false alarms.'
    }
  },
  {
    id: 'conf-threshold',
    pattern: rx('conf\\s*=\\s*0\\.60'),
    term: { ru: 'conf = 0.60 (Порог уверенности)', en: 'conf = 0.60 (Confidence threshold)' },
    tip: {
      ru: 'Минимальная вероятность (60%), при которой детектор считает найденную рамку настоящим объектом. Подобран на валидации для баланса между пропусками и ложными тревогами.',
      en: 'Minimum 60% probability cutoff required to keep a predicted box, tuned on validation to balance missed targets against false alarms.'
    }
  },
  {
    id: 'float32',
    pattern: rx('float32'),
    term: { ru: 'float32 (32-битная точность)', en: 'float32 (32-bit floating point)' },
    tip: {
      ru: 'Стандартный формат представления дробных чисел в нейросетях (32 бита на число). Расхождение порядка 10⁻⁷ означает практическое совпадение вычислений до погрешности округления.',
      en: 'Standard 32-bit floating-point number format used in deep learning; differences around 10⁻⁷ equal numerical rounding parity.'
    }
  },
  {
    id: 'catastrophic-forgetting',
    pattern: rx('катастрофическ[а-яё]+ забыван[а-яё]+|catastrophic forgetting', 'i'),
    term: { ru: 'Катастрофическое забывание', en: 'Catastrophic forgetting' },
    tip: {
      ru: 'Эффект, при котором нейросеть, дообучаясь на новых примерах (например, на мячах), теряет способность узнавать старые классы (например, роботов).',
      en: 'Tendency of a neural network to lose accuracy on previously learned classes (like robots) when fine-tuned on new examples (like balls).'
    }
  },
  {
    id: 'latent-vector',
    pattern: rx('100-мерн[а-яё]+ латентн[а-яё]+ вектор[а-яё]*|латентн[а-яё]+ вектор[а-яё]*|100-dimensional latent(?: noise)? vector|latent(?: noise)? vector', 'i'),
    term: { ru: 'Латентный вектор', en: 'Latent vector' },
    tip: {
      ru: 'Компактный набор случайных чисел (в БокуGAN – вектор из 100 координат), из которого генератор GAN шаг за шагом «разворачивает» уникальное изображение.',
      en: 'Compact vector of random numbers (100 values in BokuGAN) that a GAN generator transforms step by step into a synthesized image.'
    }
  },
  {
    id: 'checkpoint',
    pattern: rx('чекпоинт(?:а|у|ом|е|ы|ов)?|checkpoints?', 'i'),
    term: { ru: 'Чекпоинт модели', en: 'Model checkpoint' },
    tip: {
      ru: 'Сохранённый снимок обученных весов нейросети и состояния оптимизатора на диске, с которого можно продолжить обучение или запустить проверку.',
      en: 'Saved snapshot of trained neural-network weights and optimizer state on disk used to resume training or evaluate a model.'
    }
  },
  {
    id: 'tensors',
    pattern: rx('тензор(?:ы|ов|а|у|ом|е)?|tensors?', 'i'),
    term: { ru: 'Тензор', en: 'Tensor' },
    tip: {
      ru: 'Многомерный числовой массив (обобщение вектора и матрицы), в котором хранятся изображения, промежуточные признаки и веса нейросети.',
      en: 'Multi-dimensional numeric array (generalizing vectors and matrices) storing images, feature maps, and neural-network weights.'
    }
  },
  {
    id: 'reverse-engineering',
    pattern: rx('реверс-инжиниринг[а-яё]*|reverse[- ]engineering', 'i'),
    term: { ru: 'Реверс-инжиниринг', en: 'Reverse engineering' },
    tip: {
      ru: 'Восстановление устройства готового бинарного файла или графа нейросети без доступа к его исходному коду.',
      en: 'Reconstructing the internal structure of a compiled artifact or model graph without access to its original source code.'
    }
  },
  {
    id: 'diff-lr',
    pattern: rx('дифференцированн[а-яё]+ шаг[а-яё]+ обучени[а-яё]+|differential learning rates', 'i'),
    term: { ru: 'Дифференцированные шаги обучения', en: 'Differential learning rates' },
    tip: {
      ru: 'Настройка разных скоростей обновления весов для разных частей нейросети: ранние слои меняются аккуратно, а верхние слои адаптируются быстрее.',
      en: 'Assigning smaller learning rates to early feature layers and larger ones to upper detection layers during fine-tuning.'
    }
  },
  {
    id: 'head-warmup',
    pattern: rx('прогрев(?:а|ом)?(?: только)? голов[а-яё]+|head warmup', 'i'),
    term: { ru: 'Прогрев головы (Head warmup)', en: 'Head warmup' },
    tip: {
      ru: 'Первый этап дообучения, когда основная часть сети заморожена и обновляются только выходные слои – это не даёт резким градиентам сломать базовые признаки.',
      en: 'Initial fine-tuning stage freezing the backbone while training only the output head so large early gradients do not corrupt pretrained features.'
    }
  },
  {
    id: 'precision-metric',
    pattern: rx('Precision'),
    term: { ru: 'Precision (Точность)', en: 'Precision' },
    tip: {
      ru: 'Доля правильных срабатываний среди всех объектов, которые выделил детектор. Высокий Precision означает минимум ложных тревог на фоне.',
      en: 'Share of predicted detections that are actually true targets – high precision means very few false alarms.'
    }
  },
  {
    id: 'ablation',
    pattern: rx('абляц(?:ия|ии|ией)|ablation', 'i'),
    term: { ru: 'Абляция (Ablation study)', en: 'Ablation study' },
    tip: {
      ru: 'Контролируемый эксперимент, в котором по одному меняют или отключают элементы модели, чтобы честно измерить вклад каждого компонента.',
      en: 'Controlled experiment changing or removing one component at a time to measure its exact contribution to accuracy.'
    }
  },
  {
    id: 'ssdlite-mobilenet',
    pattern: rx('SSDLite MobileNet v2'),
    term: { ru: 'SSDLite MobileNet v2', en: 'SSDLite MobileNet v2' },
    tip: {
      ru: 'Облегчённая нейросеть для детекции объектов, специально спроектированная для быстрого запуска на слабых процессорах мобильных устройств и Raspberry Pi.',
      en: 'Lightweight real-time object detection architecture engineered to run efficiently on mobile and Raspberry Pi CPUs.'
    }
  },
  {
    id: 'recall',
    pattern: rx('(?:Val )?Recall'),
    term: { ru: 'Recall (полнота)', en: 'Recall' },
    tip: {
      ru: 'Доля реальных объектов, которые нейросеть сумела найти. Чем выше Recall (ближе к 1), тем меньше пропусков.',
      en: 'Share of real objects actually detected – higher recall (closer to 1) means fewer missed targets.'
    }
  },
  {
    id: 'f1-score',
    pattern: rx('F1(?:-мер[а-яё]+| score)?'),
    term: { ru: 'F1-мера', en: 'F1 score' },
    tip: {
      ru: 'Гармоническое среднее между точностью (Precision) и полнотой (Recall). Высокий F1 означает, что модель одновременно почти не пропускает объекты и редко ошибается на фоне.',
      en: 'Harmonic mean of Precision and Recall. A high F1 score means very few missed targets and very few false alarms.'
    }
  },
  {
    id: 'false-positives',
    pattern: rx('ложн(?:ые|ых|ым|ыми) срабатыван[а-яё]+|false positives?', 'i'),
    term: { ru: 'Ложные срабатывания (False Positives)', en: 'False Positives' },
    tip: {
      ru: 'Случаи, когда детектор ошибочно «увидел» объект там, где на самом деле только фон, блик или тень.',
      en: 'Cases where a detector mistakenly flags background clutter, glare, or shadows as a real target.'
    }
  },
  {
    id: 'edge-inference',
    pattern: rx('Edge-инференс[а-яё]*|Edge inference', 'i'),
    term: { ru: 'Edge-инференс', en: 'Edge inference' },
    tip: {
      ru: 'Запуск обученной нейросети прямо на конечном устройстве (роботе, камере, одноплатном компьютере), без передачи данных на удалённый сервер.',
      en: 'Running a trained neural network locally on the device itself (robot, camera, Raspberry Pi) instead of in the cloud.'
    }
  },
  {
    id: 'inference',
    pattern: rx('инференс[а-яё]*|inference', 'i'),
    term: { ru: 'Инференс', en: 'Inference' },
    tip: {
      ru: 'Запуск уже обученной нейросети в реальной работе – момент, когда модель получает новые данные (кадр или текст) и выдаёт готовый ответ.',
      en: 'Running an already trained neural network on new inputs to produce predictions or answers.'
    }
  },
  {
    id: 'fps',
    pattern: rx('FPS|frame rate'),
    term: { ru: 'FPS (кадров в секунду)', en: 'FPS (Frames Per Second)' },
    tip: {
      ru: 'Frames Per Second – количество видеокадров, которое нейросеть успевает обработать за одну секунду. Чем выше FPS, тем быстрее робот реагирует на движение.',
      en: 'How many video frames a vision model processes each second – higher FPS means faster robot reaction times.'
    }
  },
  {
    id: 'backbone-neck-head',
    pattern: rx('backbone, neck, and head', 'i'),
    term: { ru: 'Backbone / Neck / Head', en: 'Backbone, neck, and head' },
    tip: {
      ru: 'Классическая трёхчастная структура детектора: backbone извлекает признаки с кадра, neck объединяет их в разных масштабах, а head предсказывает рамки и классы объектов.',
      en: 'Standard three-part object detector structure: backbone extracts image features, neck fuses multi-scale features, and head predicts boxes and classes.'
    }
  },
  {
    id: 'ground-truth',
    pattern: rx('ground truth', 'i'),
    term: { ru: 'Ground truth (эталонная разметка)', en: 'Ground truth' },
    tip: {
      ru: 'Проверенные вручную истинные координаты объектов на кадре, с которыми сравнивают предсказания нейросети.',
      en: 'Human-verified true object boxes or labels used as the reference standard to score model predictions.'
    }
  },
  {
    id: 'train-val',
    pattern: rx('train и val|train and val', 'i'),
    term: { ru: 'Выборки train и val', en: 'Train / Val split' },
    tip: {
      ru: 'Train – данные, на которых нейросеть учится; val (валидация) – отложенная часть данных для честной проверки качества. Если похожие кадры попадут в обе части, метрика будет завышена.',
      en: 'Train data teaches the model; validation data checks genuine accuracy. If near-identical video frames leak into both, scores look artificially high.'
    }
  },
  {
    id: 'data-leakage',
    pattern: rx('утечк[а-яё]+ (?:соседних )?(?:кадров|данных)|data[- ]leakage|frame[- ]leakage', 'i'),
    term: { ru: 'Утечка данных / кадров', en: 'Data / frame leakage' },
    tip: {
      ru: 'Ошибка разбиения выборки, при которой почти одинаковые соседние кадры или подсказки из будущего попадают одновременно в обучение и проверку – модель показывает завышенную метрику, но ошибается в реальности.',
      en: 'Split bug where near-duplicate consecutive frames or target hints appear in both train and validation, inflating offline metrics while hiding real-world errors.'
    }
  },
  {
    id: 'confidence-threshold',
    pattern: rx('порог[а-яё]* уверенности|confidence threshold', 'i'),
    term: { ru: 'Порог уверенности', en: 'Confidence threshold' },
    tip: {
      ru: 'Минимальная оценка вероятности (от 0 до 1), при которой детектор оставляет найденную рамку. Выше порог – меньше ложных тревог, но выше риск пропустить объект.',
      en: 'Minimum probability score (0 to 1) required for a detector to keep a predicted box, trading off fewer false alarms against missed targets.'
    }
  },
  {
    id: 'fine-tuning',
    pattern: rx('дообучен(?:ие|ия|ию|ием|ии)|fine-tun(?:ing|ed|e)', 'i'),
    term: { ru: 'Дообучение (Fine-tuning)', en: 'Fine-tuning' },
    tip: {
      ru: 'Дополнительное обучение уже готовой нейросети на новом узком датасете (например, на кадрах с конкретной площадки), чтобы адаптировать её без обучения с нуля.',
      en: 'Adapting an already trained model on a smaller domain-specific dataset instead of training from scratch.'
    }
  },
  {
    id: 'dataset',
    pattern: rx('датасет(?:а|у|ом|е|ы|ов|ам|ами|ах)?|datasets?', 'i'),
    term: { ru: 'Датасет', en: 'Dataset' },
    tip: {
      ru: 'Собранный и размеченный набор примеров (кадров, таблиц или текстов), на котором обучают и проверяют модель машинного обучения.',
      en: 'Curated, labeled collection of examples (frames, tables, or texts) used to train and evaluate a machine-learning model.'
    }
  },
  {
    id: 'labeling',
    pattern: rx('(?:авто)?разметк(?:а|и|у|ой|е)|auto-labels|bounding boxes', 'i'),
    term: { ru: 'Разметка данных', en: 'Data labeling / Bounding boxes' },
    tip: {
      ru: 'Выделение объектов прямоугольными рамками и подписями классов на кадрах – именно по этим примерам нейросеть учится понимать, что нужно искать.',
      en: 'Drawing labeled rectangles (bounding boxes) around targets on images so the vision model learns what to detect.'
    }
  },
  {
    id: 'pipeline',
    pattern: rx('пайплайн(?:а|у|ом|е|ы|ов|ам|ами|ах)?|pipelines?', 'i'),
    term: { ru: 'Пайплайн (конвейер)', en: 'Pipeline' },
    tip: {
      ru: 'Выстроенная цепочка воспроизводимых шагов: подготовка данных, аугментации, обучение модели, проверка метрик и экспорт готовых весов.',
      en: 'End-to-end automated chain of stages: data preprocessing, augmentations, model training, evaluation, and export.'
    }
  },
  {
    id: 'gradients',
    pattern: rx('градиент(?:ы|ов|ам|ами|ах|а|у|ом|е)?|gradients?', 'i'),
    term: { ru: 'Градиенты', en: 'Gradients' },
    tip: {
      ru: 'Математические производные ошибки по весам нейросети: показывают, в какую сторону и насколько сильно нужно подправить каждый вес на текущем шаге обучения.',
      en: 'Derivatives of the loss with respect to each weight, showing which direction and how much to adjust parameters to reduce error.'
    }
  },
  {
    id: 'loss-function',
    pattern: rx('функци(?:я|и|й|ям|ями|ях|ю) потерь|loss diagnostics|loss balance', 'i'),
    term: { ru: 'Функция потерь (Loss)', en: 'Loss function' },
    tip: {
      ru: 'Математическая формула, измеряющая, насколько сильно предсказание нейросети отличается от правильного ответа. Обучение сводится к уменьшению этой величины.',
      en: 'Mathematical score measuring how far a model’s prediction is from the true answer; training iteratively minimizes this score.'
    }
  },
  {
    id: 'learning-curves',
    pattern: rx('крив(?:ые|ых|ым|ыми) обучения|learning curves?', 'i'),
    term: { ru: 'Кривые обучения', en: 'Learning curves' },
    tip: {
      ru: 'Графики изменения ошибки и точности на обучающей и проверочной выборках по шагам обучения – по ним сразу видно, учится ли модель или начала переобучаться.',
      en: 'Plots tracking train and validation loss or accuracy over time, revealing whether a model is converging cleanly or overfitting.'
    }
  },
  {
    id: 'activation-fn',
    pattern: rx('функци(?:я|и|ей|ю) активации|activation function', 'i'),
    term: { ru: 'Функция активации', en: 'Activation function' },
    tip: {
      ru: 'Нелинейное преобразование на выходе нейрона, благодаря которому нейросеть способна учить сложные формы и зависимости, а не только прямые линии.',
      en: 'Non-linear transformation inside each neuron allowing neural networks to learn complex patterns rather than simple linear equations.'
    }
  },
  {
    id: 'normalization',
    pattern: rx('нормализац(?:ия|ии|ией|ию)|(?:input )?normalization', 'i'),
    term: { ru: 'Нормализация данных', en: 'Normalization' },
    tip: {
      ru: 'Приведение входных значений (например, яркости пикселей от 0–255 к диапазону 0–1 или −1…1), чтобы градиенты не «взрывались» и сеть училась стабильно.',
      en: 'Scaling input values (such as pixel intensities) into a uniform numeric range so gradients stay well-behaved during training.'
    }
  },
  {
    id: 'overfitting',
    pattern: rx('переобучен(?:ие|ия|ию|ием|ии)|overfitting', 'i'),
    term: { ru: 'Переобучение (Overfitting)', en: 'Overfitting' },
    tip: {
      ru: 'Ситуация, когда нейросеть «вызубрила» обучающие примеры вместе с их шумом и показывает отличную точность на обучении, но ошибается на новых данных.',
      en: 'When a model memorizes training examples and noise instead of general patterns, scoring well on training data but failing on unseen inputs.'
    }
  },
  {
    id: 'regularization',
    pattern: rx('регуляризац(?:ия|ии|ией|ию)|regularization', 'i'),
    term: { ru: 'Регуляризация', en: 'Regularization' },
    tip: {
      ru: 'Набор приёмов (Dropout, штраф за большие веса, аугментации), которые не дают нейросети переобучиться на тренировочной выборке.',
      en: 'Techniques (such as Dropout, weight decay, and augmentations) that constrain a model so it generalizes rather than memorizes.'
    }
  },
  {
    id: 'optimizer',
    pattern: rx('оптимизатор(?:а|у|ом|е|ы|ов)?|optimizers?', 'i'),
    term: { ru: 'Оптимизатор', en: 'Optimizer' },
    tip: {
      ru: 'Алгоритм (например, Adam или AdamW), который по вычисленным градиентам обновляет веса нейросети, постепенно уменьшая ошибку.',
      en: 'Algorithm (such as Adam or AdamW) that updates neural-network weights from computed gradients to lower the loss.'
    }
  },
  {
    id: 'epochs',
    pattern: new RegExp(`(?:\\d+\\s+эпох[а-яё]*|${L}epochs?${R})`, 'i'),
    term: { ru: 'Эпоха обучения', en: 'Training epoch' },
    tip: {
      ru: 'Один полный проход алгоритма обучения через все примеры обучающего датасета.',
      en: 'One complete pass of the training algorithm through every example in the training dataset.'
    }
  },
  {
    id: 'detector',
    pattern: rx('детектор(?:а|у|ом|е|ы|ов|ам|ами|ах)?|(?:object )?detectors?', 'i'),
    term: { ru: 'Детектор объектов', en: 'Object detector' },
    tip: {
      ru: 'Нейросеть компьютерного зрения, которая находит на кадре конкретные объекты, определяет их класс и обводит прямоугольными рамками.',
      en: 'Computer-vision neural network that locates specific objects in an image, classifies them, and draws bounding boxes.'
    }
  },
  {
    id: 'numpy',
    pattern: rx('NumPy'),
    term: { ru: 'NumPy', en: 'NumPy' },
    tip: {
      ru: 'Фундаментальная библиотека Python для быстрых матричных и векторных вычислений – основа почти всего стека машинного обучения и анализа данных.',
      en: 'Core Python library for fast multi-dimensional array and matrix math underlying most ML and scientific libraries.'
    }
  },
  {
    id: 'pandas',
    pattern: rx('Pandas'),
    term: { ru: 'Pandas', en: 'Pandas' },
    tip: {
      ru: 'Главная библиотека Python для загрузки, очистки, группировки и анализа табличных данных (CSV, Excel, SQL-выгрузок).',
      en: 'Go-to Python library for loading, cleaning, aggregating, and analyzing tabular datasets.'
    }
  },
  {
    id: 'scikit-learn',
    pattern: rx('Scikit-learn'),
    term: { ru: 'Scikit-learn', en: 'Scikit-learn' },
    tip: {
      ru: 'Классическая библиотека машинного обучения на Python: регрессии, деревья решений, кластеризация, разбиение выборок и метрики качества.',
      en: 'Standard Python library for classical machine learning: regressions, decision trees, clustering, splits, and evaluation metrics.'
    }
  },
  {
    id: 'cv-abbrev',
    pattern: /(?<![А-Яа-яЁёA-Za-z0-9_.])(?<!my )CV(?!\s+PDF)(?![А-Яа-яЁёA-Za-z0-9_])/,
    term: { ru: 'CV (Computer Vision)', en: 'CV (Computer Vision)' },
    tip: {
      ru: 'Компьютерное зрение – область ИИ, в которой алгоритмы и нейросети извлекают смысл из фотографий и видеопотока с камер.',
      en: 'Computer Vision – branch of AI focused on understanding images and live camera streams.'
    }
  },
  {
    id: 'mlops',
    pattern: rx('MLOps'),
    term: { ru: 'MLOps', en: 'MLOps' },
    tip: {
      ru: 'Инженерная инфраструктура для машинного обучения: автоматизация обучения, контроля качества, обновления и круглосуточной работы моделей на серверах.',
      en: 'Machine Learning Operations – infrastructure for training, monitoring, deploying, and maintaining production models.'
    }
  },
  {
    id: 'ml-abbrev',
    pattern: rx('ML'),
    term: { ru: 'ML (Machine Learning)', en: 'ML (Machine Learning)' },
    tip: {
      ru: 'Машинное обучение – раздел ИИ, в котором алгоритмы сами находят закономерности в данных вместо жёстко прописанных правил.',
      en: 'Machine Learning – algorithms that learn patterns from data rather than following hand-coded rules.'
    }
  },

  // === LLMs, AI Tools & Dev Workflow ===
  {
    id: 'llm',
    pattern: rx('LLM(?:-бот[а-яё]*)?'),
    term: { ru: 'LLM (Большая языковая модель)', en: 'LLM (Large Language Model)' },
    tip: {
      ru: 'Large Language Model – нейросеть, обученная на огромных массивах текстов и кода для работы с документами, программированием и логическими задачами.',
      en: 'Neural network trained on massive text and code corpora to understand and generate language, code, and structured reasoning.'
    }
  },
  {
    id: 'model-params-b',
    pattern: rx('70B\\+|7B–14B|7–14 миллиардов параметров'),
    term: { ru: 'Размер модели в миллиардах параметров (B)', en: 'Model size in billions of parameters (B)' },
    tip: {
      ru: 'Буква B (Billion) обозначает миллиарды весов внутри нейросети: модели 7B–14B запускаются на одном ноутбуке или видеокарте, а 70B+ требуют уже серверного кластера GPU.',
      en: '“B” stands for billions of weights: 7B–14B models fit on a single workstation GPU, while 70B+ models require multi-GPU server hardware.'
    }
  },
  {
    id: 'ollama',
    pattern: rx('Ollama'),
    term: { ru: 'Ollama', en: 'Ollama' },
    tip: {
      ru: 'Удобная открытая утилита, позволяющая скачать и запустить локальную языковую модель на своём компьютере одной командой в терминале.',
      en: 'Popular open-source runner that lets you download and run local open-weight language models with a single terminal command.'
    }
  },
  {
    id: 'llama-cpp',
    pattern: rx('llama\\.cpp'),
    term: { ru: 'llama.cpp', en: 'llama.cpp' },
    tip: {
      ru: 'Быстрый открытый движок на C/C++, который позволяет запускать квантованные языковые модели локально на обычных процессорах и видеокартах без облака.',
      en: 'Fast open-source C/C++ inference engine for running quantized language models locally on laptops or servers without the cloud.'
    }
  },
  {
    id: 'vram',
    pattern: rx('VRAM'),
    term: { ru: 'VRAM (Видеопамять)', en: 'VRAM (Video RAM)' },
    tip: {
      ru: 'Оперативная память графического процессора (GPU). Чем крупнее нейросеть, тем больше VRAM нужно, чтобы она поместилась на видеокарте и работала быстро.',
      en: 'Dedicated memory on a GPU – determines how large a neural network can fit and run at full speed locally.'
    }
  },
  {
    id: 'quantization',
    pattern: rx('квантованн[а-яё]+|quantized', 'i'),
    term: { ru: 'Квантование', en: 'Quantization' },
    tip: {
      ru: 'Сжатие весов нейросети (например, с 16 бит до 4 бит), которое в разы уменьшает потребление памяти при минимальной потере качества ответов.',
      en: 'Compressing neural-network weights (for example from 16-bit to 4-bit numbers) to cut memory use dramatically with minimal accuracy loss.'
    }
  },
  {
    id: 'rag',
    pattern: rx('RAG'),
    term: { ru: 'RAG (Retrieval-Augmented Generation)', en: 'RAG (Retrieval-Augmented Generation)' },
    tip: {
      ru: 'Подход, при котором языковая модель сначала находит нужные фрагменты в вашей базе документов, а затем формирует ответ строго с опорой на них.',
      en: 'Fetching relevant passages from your own knowledge base first so the language model answers grounded in verified documents.'
    }
  },
  {
    id: 'tokens',
    pattern: rx('токен(?:ы|ов|ам|ами|ах|а)?|tokens?', 'i'),
    term: { ru: 'Токены', en: 'Tokens' },
    tip: {
      ru: 'Короткие фрагменты текста (обычно по 3–4 символа или целому короткому слову), на которые языковая модель разбивает запрос и ответ. Облачные API тарифицируют именно их.',
      en: 'Short chunks of text (roughly 3–4 characters or common words) that language models process and cloud APIs bill by.'
    }
  },
  {
    id: 'prompts',
    pattern: rx('промпт(?:а|у|ом|е|ы|ов|ам|ами|ах)?|(?:text )?prompts?', 'i'),
    term: { ru: 'Промпт', en: 'Prompt' },
    tip: {
      ru: 'Текстовый запрос, инструкция или описание задачи, которое пользователь передаёт нейросети на вход.',
      en: 'Text instruction, context, or query given as input to an AI model.'
    }
  },
  {
    id: 'hallucinations',
    pattern: rx('галлюцинац(?:ия|ии|ий|иям|иями|иях|ию)|hallucinations?', 'i'),
    term: { ru: 'Галлюцинации ИИ', en: 'AI hallucinations' },
    tip: {
      ru: 'Уверенные, правдоподобно звучащие, но фактически выдуманные ответы или несуществующие ссылки, которые языковая модель может сгенерировать при нехватке данных.',
      en: 'Confident, plausible-sounding statements or fabricated facts generated by a language model when uncertain.'
    }
  },
  {
    id: 'open-weights',
    pattern: rx('открыт(?:ые|ых|ым|ыми) модел[а-яё]+|open[- ]weights?|open models?', 'i'),
    term: { ru: 'Открытые модели (Open-weight)', en: 'Open-weight models' },
    tip: {
      ru: 'Нейросети с публично опубликованными весами: их можно скачать и запускать на собственном сервере или ноутбуке без отправки данных в чужое облако.',
      en: 'Models whose trained weights are publicly downloadable so you can host and run them on your own hardware.'
    }
  },
  {
    id: 'proprietary',
    pattern: rx('проприетарн[а-яё]+|proprietary', 'i'),
    term: { ru: 'Проприетарная система', en: 'Proprietary' },
    tip: {
      ru: 'Закрытая коммерческая разработка, исходный код и внутренние алгоритмы которой принадлежат компании-производителю и недоступны для сторонних инженеров.',
      en: 'Closed commercial software or hardware whose source code and internals are kept private by its vendor.'
    }
  },
  {
    id: 'api',
    pattern: rx('APIs?'),
    term: { ru: 'API', en: 'API' },
    tip: {
      ru: 'Application Programming Interface – программный интерфейс, через который ваш код отправляет запросы другому сервису или облачной нейросети и получает готовый ответ.',
      en: 'Application Programming Interface – programmatic endpoint allowing your code to send requests to a service or cloud model.'
    }
  },
  {
    id: 'cli',
    pattern: rx('CLI-агент[а-яё]*|CLI'),
    term: { ru: 'CLI (Командная строка)', en: 'CLI (Command-Line Interface)' },
    tip: {
      ru: 'Command-Line Interface – управление программами и ИИ-агентами через текстовые команды в терминале, без графических кнопок и меню.',
      en: 'Controlling tools and coding agents through text commands in a terminal rather than graphical menus.'
    }
  },
  {
    id: 'ide',
    pattern: rx('IDE'),
    term: { ru: 'IDE (Среда разработки)', en: 'IDE (Integrated Development Environment)' },
    tip: {
      ru: 'Integrated Development Environment – продвинутый редактор кода с поиском по всему проекту, отладчиком и встроенным терминалом.',
      en: 'Code editor combining full-project navigation, debugging, and terminal tools.'
    }
  },
  {
    id: 'refactoring',
    pattern: rx('рефакторинг[а-яё]*|refactoring', 'i'),
    term: { ru: 'Рефакторинг', en: 'Refactoring' },
    tip: {
      ru: 'Аккуратная переработка внутренней структуры кода ради читаемости и надёжности без изменения того, как программа работает для пользователя.',
      en: 'Restructuring existing code to make it cleaner and easier to maintain without changing its external behavior.'
    }
  },
  {
    id: 'diffs',
    pattern: rx('diffs?'),
    term: { ru: 'Diff (список изменений)', en: 'Diff' },
    tip: {
      ru: 'Построчное сравнение «было → стало» в файлах кода, по которому разработчик проверяет правки агента или коллеги до их принятия.',
      en: 'Line-by-line comparison showing exact additions and deletions in code before accepting changes.'
    }
  },
  {
    id: 'human-in-the-loop',
    pattern: rx('Human-in-the-loop', 'i'),
    term: { ru: 'Human-in-the-loop (человек в контуре)', en: 'Human-in-the-loop' },
    tip: {
      ru: 'Схема работы, при которой нейросеть готовит контекст, анализ и черновик решения, но финальную проверку и действие выполняет живой специалист.',
      en: 'Workflow where AI prepares context and drafts, while a human reviews and approves the final decision.'
    }
  },
  {
    id: 'gpu',
    pattern: rx('GPUs?'),
    term: { ru: 'GPU (Видеокарта)', en: 'GPU (Graphics Processing Unit)' },
    tip: {
      ru: 'Графический процессор, который параллельно выполняет тысячи матричных операций и в десятки раз ускоряет обучение и запуск нейросетей.',
      en: 'Parallel processor that executes thousands of matrix operations at once, accelerating neural-network training and inference.'
    }
  },
  {
    id: 'dockerfile',
    pattern: rx('Dockerfiles?'),
    term: { ru: 'Dockerfile', en: 'Dockerfile' },
    tip: {
      ru: 'Текстовый рецепт сборки контейнера Docker: пошагово описывает операционную систему, библиотеки и команды запуска проекта.',
      en: 'Text blueprint specifying the OS, libraries, and commands needed to build a reproducible Docker container.'
    }
  },
  {
    id: 'docker',
    pattern: rx('Docker'),
    term: { ru: 'Docker', en: 'Docker' },
    tip: {
      ru: 'Система контейнеров, которая упаковывает программу вместе со всеми её библиотеками, чтобы она одинаково запускалась и на ноутбуке, и на бортовом компьютере робота.',
      en: 'Container platform that bundles code with all dependencies so it runs identically on dev laptops and onboard robot computers.'
    }
  },
  {
    id: 'latency',
    pattern: rx('latency', 'i'),
    term: { ru: 'Задержка (Latency)', en: 'Latency' },
    tip: {
      ru: 'Время ожидания от отправки запроса (или снимка с камеры) до получения готового ответа от модели.',
      en: 'Elapsed time between sending an input (camera frame or text request) and receiving the model’s response.'
    }
  },

  // === Product Analytics, Statistics & AI Economics ===
  {
    id: 'ab-test',
    pattern: rx('A/B-тест[а-яё]*|A/B (?:tests?|experiments?|Testing|Test Design)', 'i'),
    term: { ru: 'A/B-тест', en: 'A/B test' },
    tip: {
      ru: 'Контролируемый эксперимент: аудиторию случайно делят на две равные группы – одной показывают новое решение, другой старый вариант – чтобы статистически честно измерить разницу.',
      en: 'Controlled experiment splitting users randomly into control and treatment groups to measure true causal impact.'
    }
  },
  {
    id: 'stat-power',
    pattern: rx('мощност[а-яё]+ 80%|80% power', 'i'),
    term: { ru: 'Статистическая мощность (80%)', en: 'Statistical power (80%)' },
    tip: {
      ru: 'Вероятность обнаружить реальный эффект в A/B-тесте, если он действительно существует. Порог 80% – стандарт в продуктовой аналитике.',
      en: 'Probability of detecting a genuine improvement when one actually exists – 80% is the standard product-analytics benchmark.'
    }
  },
  {
    id: 'alpha-5',
    pattern: /α\s*=\s*5%/,
    term: { ru: 'α = 5% (уровень значимости)', en: 'α = 5% (significance level)' },
    tip: {
      ru: 'Максимально допустимый риск ошибочно признать случайный шум реальным улучшением (стандартный порог в статистике и продуктовых тестах – 5%).',
      en: 'Standard 5% false-positive threshold capping the chance of mistaking random noise for a real improvement.'
    }
  },
  {
    id: 'custdev',
    pattern: rx('CustDev'),
    term: { ru: 'CustDev (Customer Development)', en: 'CustDev (Customer Development)' },
    tip: {
      ru: 'Глубинные интервью с реальными покупателями, позволяющие понять их настоящие проблемы и поведение ещё до начала дорогой разработки.',
      en: 'Structured interviews with real customers to uncover actual problems and behaviors before investing in engineering.'
    }
  },
  {
    id: 'mvp',
    pattern: rx('MVPs?'),
    term: { ru: 'MVP (Минимальный продукт)', en: 'MVP (Minimum Viable Product)' },
    tip: {
      ru: 'Minimum Viable Product – минимальная рабочая версия или интерактивный прототип, который собирают быстро, чтобы проверить идею на пользователях до крупных вложений.',
      en: 'A lean working prototype built fast to test user flows and demand before full engineering investment.'
    }
  },
  {
    id: 'retention',
    pattern: rx('Retention', 'i'),
    term: { ru: 'Retention (Удержание)', en: 'Retention' },
    tip: {
      ru: 'Доля клиентов, которые возвращаются и делают повторные покупки через заданное время (например, после сбоя в доставке).',
      en: 'Share of customers who return and place repeat orders over time (for example after a delivery incident).'
    }
  },
  {
    id: 'csat',
    pattern: rx('CSAT'),
    term: { ru: 'CSAT (Удовлетворённость клиента)', en: 'CSAT (Customer Satisfaction Score)' },
    tip: {
      ru: 'Customer Satisfaction Score – прямая оценка удовлетворённости клиента сервисом (обычно по шкале от 1 до 5 после доставки или общения с поддержкой).',
      en: 'Direct customer rating of a delivery or support interaction, typically measured on a 1-to-5 scale.'
    }
  },
  {
    id: 'fcf',
    pattern: rx('FCF|Free Cash Flow'),
    term: { ru: 'FCF (Свободный денежный поток)', en: 'FCF (Free Cash Flow)' },
    tip: {
      ru: 'Реальные свободные деньги, которые остаются у бизнеса после оплаты операционных расходов и капитальных вложений в проект.',
      en: 'Actual cash generated by a project after covering both operating expenses and capital investments.'
    }
  },
  {
    id: 'stop-go',
    pattern: rx('stop/go(?:-метрик[а-яё]*| metrics| guardrails)?|guardrails?'),
    term: { ru: 'Stop/go-метрики (Защитные пороги)', en: 'Stop/go & guardrail metrics' },
    tip: {
      ru: 'Заранее утверждённые числовые пороги пилота: если метрики (удержание, маржа, отмены) проходят порог – проект масштабируют, иначе останавливают или дорабатывают.',
      en: 'Pre-agreed numerical thresholds deciding whether a pilot earns rollout or gets halted if key metrics (retention, margin, cancellations) regress.'
    }
  },
  {
    id: 'sensitivity-matrix',
    pattern: rx('матриц[а-яё]+ чувствительност[а-яё]+|анализ[а-яё]* чувствительност[а-яё]+|sensitivity (?:matrix|analysis)', 'i'),
    term: { ru: 'Матрица чувствительности', en: 'Sensitivity matrix' },
    tip: {
      ru: 'Таблица финансовой модели (например, 5×5), показывающая, как меняется прибыль или NPV, если сразу два ключевых допущения окажутся хуже или лучше прогноза.',
      en: 'Grid (such as 5×5) testing how profit or NPV shifts when two key business assumptions move up or down simultaneously.'
    }
  },
  {
    id: 'breakeven',
    pattern: rx('точк[а-яё]+ безубыточност[а-яё]+|breakeven', 'i'),
    term: { ru: 'Точка безубыточности', en: 'Breakeven point' },
    tip: {
      ru: 'Минимальный объём эффекта или заказов, при котором доходы от внедрения полностью покрывают все затраты и проект перестаёт быть убыточным.',
      en: 'Minimum effect or order volume required for project gains to fully cover all implementation and running costs.'
    }
  },
  {
    id: 'npv',
    pattern: rx('NPV'),
    term: { ru: 'NPV (Чистая приведённая стоимость)', en: 'NPV (Net Present Value)' },
    tip: {
      ru: 'Суммарная прибыль проекта за расчётный срок за вычетом всех вложений с учётом стоимости денег во времени. Если NPV больше нуля – проект создаёт реальную финансовую ценность.',
      en: 'Total discounted profit minus all upfront and operating costs. Positive NPV means the project creates real economic value.'
    }
  },
  {
    id: 'roi',
    pattern: rx('ROI'),
    term: { ru: 'ROI (Окупаемость инвестиций)', en: 'ROI (Return on Investment)' },
    tip: {
      ru: 'Return on Investment – отношение чистой прибыли проекта к вложенным средствам, выраженное в процентах.',
      en: 'Net profit generated as a percentage of total capital invested.'
    }
  },
  {
    id: 'ltv',
    pattern: rx('LTV'),
    term: { ru: 'LTV (Ценность клиента)', en: 'LTV (Customer Lifetime Value)' },
    tip: {
      ru: 'Lifetime Value – суммарная прибыль, которую один клиент приносит компании за всё время сотрудничества.',
      en: 'Total profit a customer brings to a business over their entire relationship.'
    }
  },
  {
    id: 'capex',
    pattern: rx('CAPEX'),
    term: { ru: 'CAPEX (Капитальные затраты)', en: 'CAPEX (Capital Expenditures)' },
    tip: {
      ru: 'Крупные разовые капитальные вложения на старте проекта – например, покупка собственных серверов и видеокарт.',
      en: 'Large upfront investments such as purchasing dedicated GPU servers and infrastructure.'
    }
  },
  {
    id: 'marginal-cost',
    pattern: rx('переменн(?:ая|ую|ой|ые|ых) стоимост[а-яё]+|переменн(?:ые|ых) расход[а-яё]+|marginal cost', 'i'),
    term: { ru: 'Переменная стоимость', en: 'Marginal cost' },
    tip: {
      ru: 'Дополнительные расходы на каждый следующий запрос или заказ (например, оплата облачного API за токены), в отличие от разовых фиксированных вложений.',
      en: 'Incremental expense incurred for each additional API call or order, as opposed to fixed upfront hardware costs.'
    }
  },
  {
    id: 'operating-profit',
    pattern: rx('операционн(?:ая|ой|ую) прибыл[а-яё]+|operating profit', 'i'),
    term: { ru: 'Операционная прибыль', en: 'Operating profit' },
    tip: {
      ru: 'Прибыль от основной деятельности бизнеса за вычетом операционных расходов (до вычета налогов и процентов по кредитам).',
      en: 'Profit earned from core business operations after subtracting operating expenses, before interest and taxes.'
    }
  },
  {
    id: 'payback-period',
    pattern: rx('срок окупаемости|payback period', 'i'),
    term: { ru: 'Срок окупаемости', en: 'Payback period' },
    tip: {
      ru: 'Время, за которое накопленная прибыль от внедрённого решения полностью возвращает все начальные инвестиции.',
      en: 'Time required for cumulative profits from a project to fully recover the upfront investment.'
    }
  },
  {
    id: 'pilot',
    pattern: rx('16-недельн[а-яё]+ пилот[а-яё]*|16-week(?:, 2-store)? pilot', 'i'),
    term: { ru: 'Пилотный запуск', en: 'Pilot rollout' },
    tip: {
      ru: 'Ограниченный тестовый запуск решения на малой части магазинов или аудитории, чтобы проверить реальные метрики до дорогого масштабирования на всю сеть.',
      en: 'Small-scale live trial across a subset of stores or users to validate real metrics before full-network rollout.'
    }
  },
  {
    id: 'unit-economics',
    pattern: rx('юнит-экономик[а-яё]+|unit economics', 'i'),
    term: { ru: 'Юнит-экономика', en: 'Unit economics' },
    tip: {
      ru: 'Расчёт доходов и затрат в пересчёте на одну базовую единицу бизнеса – одного клиента или один заказ.',
      en: 'Breakdown of revenue and direct costs measured per single business unit, such as one customer or one order.'
    }
  },
  {
    id: 'margin',
    pattern: rx('марж(?:а|и|у|е|ой|инальност[а-яё]+)|(?:order )?margin', 'i'),
    term: { ru: 'Маржа', en: 'Margin' },
    tip: {
      ru: 'Разница между выручкой от заказа и прямыми расходами на товар, сборку, доставку и скидки – то есть реальный финансовый вклад заказа.',
      en: 'Difference between order revenue and direct product, fulfillment, delivery, and discount costs.'
    }
  },
  {
    id: 'churn',
    pattern: rx('отток(?:а|у|ом|е)?|churn', 'i'),
    term: { ru: 'Отток (Churn)', en: 'Churn' },
    tip: {
      ru: 'Доля покупателей, которые перестают пользоваться сервисом и делать повторные заказы (например, после неудачного опыта доставки).',
      en: 'Rate at which customers stop ordering and leave the service after a bad experience or over time.'
    }
  },
  {
    id: 'b2b',
    pattern: rx('B2B(?:-партнёр[а-яё]*)?'),
    term: { ru: 'B2B (Business-to-Business)', en: 'B2B (Business-to-Business)' },
    tip: {
      ru: 'Модель продаж, в которой компания продаёт технику или сервисы другим компаниям (заводам, складам, корпорациям), а не частным покупателям.',
      en: 'Business model where a company sells products or services to other enterprises rather than individual consumers.'
    }
  },
  {
    id: 'crm',
    pattern: rx('CRM'),
    term: { ru: 'CRM', en: 'CRM' },
    tip: {
      ru: 'Customer Relationship Management – внутренняя система компании, в которой хранятся заказы, обращения в поддержку и история общения с каждым клиентом.',
      en: 'Customer Relationship Management software storing order history, support tickets, and customer context.'
    }
  },
  {
    id: 'l1-support',
    pattern: rx('L1'),
    term: { ru: 'L1 (Первая линия поддержки)', en: 'L1 (Tier-1 Support)' },
    tip: {
      ru: 'Первая линия клиентской поддержки – операторы, которые первыми принимают чаты и звонки и закрывают типовые вопросы.',
      en: 'First-line customer support handling incoming chats, calls, and routine questions before specialist escalation.'
    }
  },
  {
    id: 'qa',
    pattern: rx('QA(?:-verified)?'),
    term: { ru: 'QA (Контроль качества)', en: 'QA (Quality Assurance)' },
    tip: {
      ru: 'Quality Assurance – подразделение или процесс проверки качества партий товара (либо программного кода) для выявления брака.',
      en: 'Quality Assurance – team or lab process inspecting product batches (or software) to confirm defects.'
    }
  },
  {
    id: 'data-analyst',
    pattern: rx('Data Analyst'),
    term: { ru: 'Data Analyst (Аналитик данных)', en: 'Data Analyst' },
    tip: {
      ru: 'Специалист, который переводит сырые данные, отзывы и метрики в проверяемые гипотезы, A/B-тесты и финансовые расчёты.',
      en: 'Specialist turning raw operational data, customer feedback, and metrics into hypotheses, A/B tests, and financial models.'
    }
  },
  {
    id: 'data-scientist',
    pattern: rx('Data Scientist'),
    term: { ru: 'Data Scientist', en: 'Data Scientist' },
    tip: {
      ru: 'Специалист по анализу данных и машинному обучению: строит прогнозные и статистические модели, проверяет гипотезы и доводит решения до измеримого результата.',
      en: 'Specialist combining statistics, data analysis, and machine learning to build predictive models and validate measurable impact.'
    }
  },
  {
    id: 'ai-researcher',
    pattern: rx('AI Researcher'),
    term: { ru: 'AI Researcher (Исследователь ИИ)', en: 'AI Researcher' },
    tip: {
      ru: 'Исследователь в области искусственного интеллекта: разрабатывает и проверяет новые архитектуры нейросетей, алгоритмы обучения и методы оценки моделей.',
      en: 'Researcher developing and evaluating new neural-network architectures, training algorithms, and benchmark methods.'
    }
  },

  // === Hardware, Embedded & GNSS ===
  {
    id: 'u-blox-neo',
    pattern: rx('U-blox NEO-M8N|NEO-M8N'),
    term: { ru: 'U-blox NEO-M8N', en: 'U-blox NEO-M8N' },
    tip: {
      ru: 'Высокоточный многосистемный модуль спутниковой навигации швейцарской компании U-blox, одновременно принимающий сигналы GPS, ГЛОНАСС и Galileo.',
      en: 'High-precision multi-constellation GNSS receiver module by U-blox tracking GPS, GLONASS, and Galileo concurrently.'
    }
  },
  {
    id: 'u-center',
    pattern: rx('U-blox U-Center|U-Center'),
    term: { ru: 'U-blox U-Center', en: 'U-blox U-Center' },
    tip: {
      ru: 'Инженерная программа от производителя U-blox для диагностики спутников, настройки частоты обновления, фильтрации сообщений и прошивки GNSS-приёмников.',
      en: 'Official U-blox engineering utility for inspecting satellite locks, tuning update rates, configuring UBX profiles, and flashing GNSS receivers.'
    }
  },
  {
    id: 'pid-controller',
    pattern: rx('ПИД-регулятор(?:ом|а|у|е)?|PID (?:controller|loop)'),
    term: { ru: 'ПИД-регулятор (PID)', en: 'PID controller' },
    tip: {
      ru: 'Классический алгоритм плавного управления роботом (пропорциональная, интегральная и дифференциальная составляющие): корректирует скорость моторов так, чтобы удерживать цель без рывков.',
      en: 'Classic closed-loop feedback algorithm (Proportional-Integral-Derivative) that smoothly corrects motor commands to hold a target without oscillation.'
    }
  },
  {
    id: 'hysteresis',
    pattern: rx('гистерезис(?:ом|а|у|е)?|hysteresis', 'i'),
    term: { ru: 'Гистерезис', en: 'Hysteresis' },
    tip: {
      ru: 'Разделение порогов включения и выключения (например, полив включается при влажности ниже 35%, а выключается при 45%), чтобы датчик не щёлкал реле туда-сюда на границе.',
      en: 'Separating turn-on and turn-off thresholds so noisy sensor readings near the boundary do not rapidly toggle a pump or relay.'
    }
  },
  {
    id: 'rtc',
    pattern: rx('RTC(?:-таймер[а-яё]*| timers)?'),
    term: { ru: 'RTC (Часы реального времени)', en: 'RTC (Real-Time Clock)' },
    tip: {
      ru: 'Real-Time Clock – отдельный аппаратный модуль с батарейкой, который хранит точное время и дату даже при отключении питания микроконтроллера.',
      en: 'Battery-backed Real-Time Clock hardware module that preserves exact calendar time and schedules even when power is lost.'
    }
  },
  {
    id: 'hc-sr04',
    pattern: rx('HC-SR04'),
    term: { ru: 'HC-SR04', en: 'HC-SR04' },
    tip: {
      ru: 'Компактный ультразвуковой датчик расстояния (2–400 см), широко используемый на мобильных роботах для измерения дистанции до препятствий.',
      en: 'Popular ultrasonic rangefinder module (2–400 cm) used on mobile robots to measure distance to obstacles.'
    }
  },
  {
    id: 'oled',
    pattern: rx('OLED(?:-диспле[а-яё]*)?'),
    term: { ru: 'OLED-дисплей', en: 'OLED display' },
    tip: {
      ru: 'Миниатюрный контрастный экран на органических светодиодах (обычно 0,96 дюйма), который крепят на робота для вывода IP-адреса, заряда батареи и телеметрии.',
      en: 'Compact high-contrast Organic LED screen mounted on robots to display IP address, battery state, and live telemetry.'
    }
  },
  {
    id: 'videocore',
    pattern: rx('VideoCore VI'),
    term: { ru: 'VideoCore VI', en: 'VideoCore VI' },
    tip: {
      ru: 'Встроенный графический процессор (GPU) одноплатного компьютера Raspberry Pi 4, отвечающий за вывод видео и аппаратное декодирование.',
      en: 'Integrated GPU inside the Raspberry Pi 4 handling video output and hardware-accelerated media processing.'
    }
  },
  {
    id: 'shields',
    pattern: rx('Sensor Shield v5\\.0|Troyka Shield|Motor Drive Shield|GPIO Cloud'),
    term: { ru: 'Плата расширения (Shield / Hat)', en: 'Hardware expansion shield / hat' },
    tip: {
      ru: 'Дополнительная плата, надеваемая прямо поверх Arduino, Iskra JS или Raspberry Pi для удобного подключения моторов, сервоприводов и датчиков без пайки.',
      en: 'Stackable expansion board mounted atop Arduino, Iskra JS, or Raspberry Pi to wire motors, servos, and sensors cleanly.'
    }
  },
  {
    id: 'telemetry',
    pattern: rx('телеметри(?:я|и|ю|ей)|telemetry', 'i'),
    term: { ru: 'Телеметрия', en: 'Telemetry' },
    tip: {
      ru: 'Поток измеренных данных с датчиков устройства (координаты спутников, скорость, угол наклона, заряд), передаваемый для записи или мониторинга.',
      en: 'Stream of live sensor measurements (satellite coordinates, speed, tilt, battery) transmitted or logged for monitoring.'
    }
  },
  {
    id: 'gnss',
    pattern: rx('GNSS'),
    term: { ru: 'GNSS', en: 'GNSS' },
    tip: {
      ru: 'Global Navigation Satellite System – общее название спутниковых систем навигации: американской GPS, российской ГЛОНАСС и европейской Galileo.',
      en: 'Global Navigation Satellite System – umbrella term covering GPS, GLONASS, and Galileo satellite constellations.'
    }
  },
  {
    id: 'uart',
    pattern: rx('UART'),
    term: { ru: 'UART', en: 'UART' },
    tip: {
      ru: 'Universal Asynchronous Receiver-Transmitter – простой двухпроводной последовательный интерфейс (TX/RX), по которому микроконтроллеры и датчики обмениваются байтами данных.',
      en: 'Universal Asynchronous Receiver-Transmitter – simple two-wire serial link (TX/RX) between sensors and microcontrollers.'
    }
  },
  {
    id: 'nmea',
    pattern: rx('NMEA 0183'),
    term: { ru: 'NMEA 0183', en: 'NMEA 0183' },
    tip: {
      ru: 'Текстовый стандарт передачи навигационных данных от GPS-модуля (строки вроде $GPRMC с широтой, долготой и скоростью).',
      en: 'ASCII text standard for marine and GPS telemetry (lines like $GPRMC carrying coordinates and speed).'
    }
  },
  {
    id: 'ubx',
    pattern: rx('U-blox UBX|UBX'),
    term: { ru: 'UBX', en: 'UBX' },
    tip: {
      ru: 'Фирменный бинарный протокол компании U-blox: занимает меньше памяти и разбирается на микроконтроллере быстрее текстового NMEA.',
      en: 'Proprietary U-blox binary protocol – smaller and faster to parse on microcontrollers than ASCII NMEA.'
    }
  },
  {
    id: 'gpio',
    pattern: rx('GPIO'),
    term: { ru: 'GPIO', en: 'GPIO' },
    tip: {
      ru: 'General-Purpose Input/Output – программируемые контакты на плате (например, 40 пинов на Raspberry Pi), к которым напрямую подключают датчики, реле, моторы и светодиоды.',
      en: 'General-Purpose Input/Output – programmable hardware pins used to read sensors and drive relays, LEDs, and motors.'
    }
  },
  {
    id: 'imu',
    pattern: rx('IMU'),
    term: { ru: 'IMU (Датчик инерции)', en: 'IMU (Inertial Measurement Unit)' },
    tip: {
      ru: 'Inertial Measurement Unit – электронный модуль (акселерометр + гироскоп), помогающий роботу понимать свой угол наклона, ускорение и повороты в пространстве.',
      en: 'Sensor module (accelerometer + gyroscope) allowing a robot to sense tilt, acceleration, and rotation.'
    }
  },
  {
    id: 'raspberry-pi',
    pattern: rx('Raspberry Pi(?: [45](?:/5)?)?|RPi(?: [45])?'),
    term: { ru: 'Raspberry Pi', en: 'Raspberry Pi' },
    tip: {
      ru: 'Полноценный компактный одноплатный компьютер размером с банковскую карту под управлением Linux – подходит для домашних серверов, умного дома и бортовых систем.',
      en: 'Credit-card-sized single-board Linux computer widely used for local servers, home automation, and embedded robotics.'
    }
  },
  {
    id: 'arduino',
    pattern: rx('Arduino(?: UNO)?'),
    term: { ru: 'Arduino UNO', en: 'Arduino UNO' },
    tip: {
      ru: 'Популярная отладочная плата на базе микроконтроллера, программируемая на C++: к ней напрямую подключают датчики, сервоприводы и электронные модули.',
      en: 'Popular C++-programmable microcontroller board used to wire sensors, servos, and custom electronics prototypes.'
    }
  },
  {
    id: 'esp32',
    pattern: rx('ESP32'),
    term: { ru: 'ESP32', en: 'ESP32' },
    tip: {
      ru: 'Мощный и дешёвый микроконтроллер со встроенными Wi-Fi и Bluetooth – стандарт для беспроводных роботов и устройств «умного дома».',
      en: 'Low-cost microcontroller with built-in Wi-Fi and Bluetooth, popular for wireless robots and IoT devices.'
    }
  },
  {
    id: 'iskra-js',
    pattern: rx('Iskra JS'),
    term: { ru: 'Iskra JS', en: 'Iskra JS' },
    tip: {
      ru: 'Отладочная плата на микроконтроллере STM32 (совместимая с модулями «Амперки»), которую можно программировать напрямую на JavaScript вместо C++.',
      en: 'STM32 microcontroller board (Amperka ecosystem) that runs JavaScript directly on embedded hardware instead of C++.'
    }
  },
  {
    id: 'cortex-a72',
    pattern: rx('Cortex-A72'),
    term: { ru: 'ARM Cortex-A72', en: 'ARM Cortex-A72' },
    tip: {
      ru: 'Энергоэффективная 64-битная архитектура процессорных ядер ARM, используемая в одноплатных компьютерах вроде Raspberry Pi 4.',
      en: 'Power-efficient 64-bit ARM CPU core architecture powering single-board computers like Raspberry Pi 4.'
    }
  },
  {
    id: 'ethernet',
    pattern: rx('Ethernet'),
    term: { ru: 'Ethernet', en: 'Ethernet' },
    tip: {
      ru: 'Проводное подключение к локальной сети по кабелю – даёт стабильную скорость и минимальные задержки по сравнению с Wi-Fi.',
      en: 'Wired local-network connection over cable, offering steady throughput and lower latency than Wi-Fi.'
    }
  },
  {
    id: 'microsd',
    pattern: rx('microSD'),
    term: { ru: 'microSD', en: 'microSD' },
    tip: {
      ru: 'Миниатюрная съёмная карта флеш-памяти, на которую микроконтроллеры и одноплатные компьютеры записывают логи, маршруты или операционную систему.',
      en: 'Compact removable flash-memory card used by microcontrollers and single-board computers to log data or boot an OS.'
    }
  },
  {
    id: 'odometer',
    pattern: rx('одометр(?:а|у|ом|е)?|odometer', 'i'),
    term: { ru: 'Одометр', en: 'Odometer' },
    tip: {
      ru: 'Прибор или алгоритм подсчёта пройденного расстояния – аналог счётчика пробега в автомобиле.',
      en: 'Instrument or algorithm that tracks total distance traveled, like a car’s mileage counter.'
    }
  },
  {
    id: 'firmware',
    pattern: rx('прошивк(?:а|и|у|ой|е)|firmware', 'i'),
    term: { ru: 'Прошивка (Firmware)', en: 'Firmware' },
    tip: {
      ru: 'Низкоуровневая программа, записанная прямо в постоянную память микроконтроллера или электронного модуля – запускается сразу при подаче питания.',
      en: 'Low-level program stored directly in a microcontroller’s non-volatile memory that runs automatically on power-up.'
    }
  },
  {
    id: 'cold-start',
    pattern: rx('холодного старта|cold-start', 'i'),
    term: { ru: 'Холодный старт GNSS', en: 'GNSS cold start' },
    tip: {
      ru: 'Первый запуск GPS-приёмника без сохранённой таблицы орбит спутников: устройству нужно несколько десятков секунд под открытым небом, чтобы поймать сигнал и вычислить координаты.',
      en: 'First GPS startup with no cached satellite orbit data – the receiver needs clear sky and extra time to lock onto satellites.'
    }
  },
  {
    id: 'ultrasonic',
    pattern: rx('ультразвуков[а-яё]+ дальномер[а-яё]*|ultrasonic sensor', 'i'),
    term: { ru: 'Ультразвуковой дальномер', en: 'Ultrasonic rangefinder' },
    tip: {
      ru: 'Датчик, который посылает неслышимый ультразвуковой импульс и по времени возврата эха вычисляет расстояние до препятствия.',
      en: 'Sensor that emits an ultrasonic pulse and measures echo return time to compute distance to nearby obstacles.'
    }
  },

  // === Software Engineering, Web, CS & Formats ===
  {
    id: 'linux',
    pattern: rx('Linux(?:-сервер[а-яё]*|-окружен[а-яё]+)?'),
    term: { ru: 'Linux', en: 'Linux' },
    tip: {
      ru: 'Открытая операционная система, на которой работает подавляющее большинство серверов, суперкомпьютеров, Raspberry Pi и бортовых систем роботов.',
      en: 'Open-source operating system powering most web servers, Raspberry Pi boards, and onboard robotics computers.'
    }
  },
  {
    id: 'git',
    pattern: rx('Git'),
    term: { ru: 'Git', en: 'Git' },
    tip: {
      ru: 'Система контроля версий: хранит полную историю изменений кода, позволяет безопасно откатываться назад и вести совместную разработку.',
      en: 'Version-control system that tracks every code change, enables safe rollbacks, and coordinates team development.'
    }
  },
  {
    id: 'sql',
    pattern: rx('SQL'),
    term: { ru: 'SQL', en: 'SQL' },
    tip: {
      ru: 'Structured Query Language – стандартный язык запросов к реляционным базам данных для выборки, объединения и расчёта метрик.',
      en: 'Structured Query Language – standard language for querying, joining, and aggregating data in relational databases.'
    }
  },
  {
    id: 'typescript',
    pattern: rx('TypeScript'),
    term: { ru: 'TypeScript', en: 'TypeScript' },
    tip: {
      ru: 'Надстройка над JavaScript со строгой проверкой типов данных, которая помогает находить ошибки в коде ещё на этапе сборки сайта.',
      en: 'Typed superset of JavaScript that catches type mismatches and structural bugs at build time.'
    }
  },
  {
    id: 'qt5',
    pattern: rx('Qt 5'),
    term: { ru: 'Qt 5', en: 'Qt 5' },
    tip: {
      ru: 'Кроссплатформенный C++-фреймворк для создания настольных программ с графическим интерфейсом, окнами и виджетами.',
      en: 'Cross-platform C++ framework for building native desktop applications with graphical user interfaces.'
    }
  },
  {
    id: 'pyqt',
    pattern: rx('PyQt5?'),
    term: { ru: 'PyQt5', en: 'PyQt5' },
    tip: {
      ru: 'Библиотека Python на базе фреймворка Qt 5 для создания классических настольных программ с окнами, кнопками и меню.',
      en: 'Python bindings for the Qt 5 framework used to build native desktop GUI applications.'
    }
  },
  {
    id: 'signals-slots',
    pattern: rx('Signals/Slots|событийн[а-яё]+ модел[а-яё]+ Qt', 'i'),
    term: { ru: 'Сигналы и слоты (Qt Signals/Slots)', en: 'Qt Signals & Slots' },
    tip: {
      ru: 'Механизм обмена событиями в Qt: нажатие кнопки или срабатывание таймера отправляет «сигнал», который автоматически вызывает нужную функцию-«слот».',
      en: 'Qt’s event mechanism connecting UI actions or timers (“signals”) directly to handler functions (“slots”).'
    }
  },
  {
    id: 'telegram-api',
    pattern: rx('Telegram API'),
    term: { ru: 'Telegram API', en: 'Telegram API' },
    tip: {
      ru: 'Официальный программный интерфейс Telegram для создания ботов, обработки сообщений, кнопок и сценариев взаимодействия с пользователями.',
      en: 'Official Telegram programmatic interface for building bots, handling messages, inline keyboards, and multi-mode workflows.'
    }
  },
  {
    id: 'pygame',
    pattern: rx('Pygame'),
    term: { ru: 'Pygame', en: 'Pygame' },
    tip: {
      ru: 'Библиотека Python для создания 2D-игр: берёт на себя отрисовку кадров, спрайты, звук и обработку нажатий клавиатуры.',
      en: 'Python library for building 2D games, handling frame loops, sprites, audio, and keyboard input.'
    }
  },
  {
    id: 'gui',
    pattern: rx('GUI'),
    term: { ru: 'GUI (Графический интерфейс)', en: 'GUI (Graphical User Interface)' },
    tip: {
      ru: 'Graphical User Interface – привычный визуальный интерфейс программы с окнами, кнопками и мышкой (в отличие от текстовой консоли).',
      en: 'Visual window-and-button interface for interacting with software, as opposed to a text terminal.'
    }
  },
  {
    id: 'oop',
    pattern: rx('ООП|OOP'),
    term: { ru: 'ООП (Объектно-ориентированное программирование)', en: 'OOP (Object-Oriented Programming)' },
    tip: {
      ru: 'Способ организации кода, при котором сущности программы (игрок, поле, датчик) описываются в виде независимых объектов со своими данными и поведением.',
      en: 'Programming style organizing software entities (player, board, sensor) as self-contained objects bundling state and behavior.'
    }
  },
  {
    id: 'pspace',
    pattern: rx('PSPACE-(?:полн[а-яё]+|complete)'),
    term: { ru: 'PSPACE-полная задача', en: 'PSPACE-complete' },
    tip: {
      ru: 'Класс алгоритмических задач повышенной сложности в теории информатики: для гарантированного поиска оптимального решения число вариантов растёт экспоненциально.',
      en: 'Class of computationally hard problems in computer science where finding guaranteed optimal solutions requires searching enormous state spaces.'
    }
  },
  {
    id: 'game-loop',
    pattern: rx('игровой цикл|событийн(?:ые|ых) цикл(?:ы|ов)|game loop|event loops?', 'i'),
    term: { ru: 'Игровой / событийный цикл', en: 'Game / Event loop' },
    tip: {
      ru: 'Непрерывный цикл программы, который десятки раз в секунду считывает действия пользователя, обновляет состояние и заново рисует кадр на экране.',
      en: 'Continuous loop running dozens of times per second to read user input, update state, and redraw the screen.'
    }
  },
  {
    id: 'collisions',
    pattern: rx('коллиз(?:ия|ии|ий|иям|иями|иях)|(?:projectile )?collisions?', 'i'),
    term: { ru: 'Коллизии (столкновения)', en: 'Collision detection' },
    tip: {
      ru: 'Геометрическая проверка пересечения объектов на игровом поле – например, попадания снаряда во врага или касания стены.',
      en: 'Geometric check detecting when two game objects overlap – such as a projectile hitting a target or hitting a wall.'
    }
  },
  {
    id: 'canvas',
    pattern: rx('Canvas'),
    term: { ru: 'HTML5 Canvas', en: 'HTML5 Canvas' },
    tip: {
      ru: 'Встроенный в браузер элемент-холст для быстрого программного рисования графики и 2D-игр на JavaScript без сторонних плагинов.',
      en: 'Built-in browser drawing surface for rendering fast 2D graphics and games directly in JavaScript.'
    }
  },
  {
    id: 'euclidean',
    pattern: rx('евклидов[а-яё]+ расстояни[а-яё]+|Euclidean distance', 'i'),
    term: { ru: 'Евклидово расстояние', en: 'Euclidean distance' },
    tip: {
      ru: 'Обычное расстояние по прямой между двумя точками на плоскости – вычисляется по теореме Пифагора из разности координат X и Y.',
      en: 'Straight-line distance between two points on a plane computed via the Pythagorean theorem.'
    }
  },
  {
    id: 'csv',
    pattern: rx('CSV'),
    term: { ru: 'CSV', en: 'CSV' },
    tip: {
      ru: 'Comma-Separated Values – простой текстовый формат таблиц, в котором столбцы разделены запятыми; легко открывается в Excel, Python и картографических сервисах.',
      en: 'Comma-Separated Values – plain-text table format easily opened in spreadsheets, Python, and mapping tools.'
    }
  },
  {
    id: 'svg',
    pattern: rx('SVG'),
    term: { ru: 'SVG', en: 'SVG' },
    tip: {
      ru: 'Scalable Vector Graphics – формат векторной графики: изображение задаётся геометрическими формулами и остаётся идеально чётким при любом увеличении.',
      en: 'Scalable Vector Graphics – math-based vector image format that stays razor sharp at any zoom level.'
    }
  },
  {
    id: 'content-layer',
    pattern: rx('Content Layer'),
    term: { ru: 'Astro Content Layer', en: 'Astro Content Layer' },
    tip: {
      ru: 'Механизм Astro 7 для централизованной загрузки статей, проектов и данных из файлов с автоматической проверкой всех полей схемы ещё на этапе сборки сайта.',
      en: 'Astro 7’s unified content pipeline that loads Markdown/MDX collections and validates every frontmatter field at build time.'
    }
  },
  {
    id: 'glob-loader',
    pattern: rx('glob\\(\\)'),
    term: { ru: 'glob()', en: 'glob() loader' },
    tip: {
      ru: 'Встроенный загрузчик файлов в Astro: автоматически находит все статьи по маске пути (например, все .md файлы в папке) и передаёт их в коллекцию контента.',
      en: 'Built-in Astro file loader that discovers all Markdown/MDX entries matching a path pattern and feeds them into a content collection.'
    }
  },
  {
    id: 'zod',
    pattern: rx('zod'),
    term: { ru: 'Zod', en: 'Zod' },
    tip: {
      ru: 'Библиотека валидации схем данных в TypeScript: проверяет, что в каждой статье и проекте указаны корректные дата, язык, заголовок и ссылки – иначе сборка сразу покажет ошибку.',
      en: 'TypeScript schema validation library ensuring every post and project entry has valid dates, titles, links, and metadata before build succeeds.'
    }
  },
  {
    id: 'htaccess',
    pattern: rx('\\.htaccess'),
    term: { ru: '.htaccess', en: '.htaccess' },
    tip: {
      ru: 'Служебный файл конфигурации веб-сервера Apache: задаёт перенаправления со старых адресов, принудительный HTTPS и страницу ошибки 404.',
      en: 'Apache web-server configuration file controlling HTTPS redirects, legacy URL rules, and custom 404 error handling.'
    }
  },
  {
    id: 'markdown',
    pattern: rx('Markdown(?:-сводк[а-яё]*)?'),
    term: { ru: 'Markdown', en: 'Markdown' },
    tip: {
      ru: 'Лёгкий текстовый формат разметки (заголовки, списки, ссылки, таблицы), удобный для инженерных заметок, документации на GitHub и статических сайтов.',
      en: 'Lightweight plain-text formatting syntax used widely for engineering notes, GitHub READMEs, and static websites.'
    }
  },
  {
    id: 'astro',
    pattern: rx('Astro(?: 7)?'),
    term: { ru: 'Astro', en: 'Astro' },
    tip: {
      ru: 'Современный веб-фреймворк, который собирает контент в лёгкий статический HTML с минимумом JavaScript – поэтому страницы открываются почти мгновенно.',
      en: 'Modern web framework that compiles content into lightweight static HTML with minimal JavaScript for near-instant page loads.'
    }
  },
  {
    id: 'mdx',
    pattern: rx('MDX'),
    term: { ru: 'MDX', en: 'MDX' },
    tip: {
      ru: 'Расширение формата Markdown, позволяющее писать обычные статьи и при необходимости встраивать прямо внутрь интерактивные компоненты.',
      en: 'Markdown extension that lets you write plain articles while embedding interactive UI components whenever needed.'
    }
  },
  {
    id: 'rss-atom',
    pattern: rx('RSS/Atom(?:-дайджест[а-яё]*)?'),
    term: { ru: 'RSS / Atom', en: 'RSS / Atom feeds' },
    tip: {
      ru: 'Два открытых XML-стандарта новостных лент: сайты, блоги и научный архив arXiv публикуют в них свежие статьи в машиночитаемом виде, чтобы их можно было собирать скриптом без парсинга HTML.',
      en: 'Two open XML syndication feed standards published by blogs and arXiv so scripts can ingest new posts cleanly without scraping HTML.'
    }
  },
  {
    id: 'rss',
    pattern: rx('RSS(?:-лент[а-яё]*)?'),
    term: { ru: 'RSS', en: 'RSS' },
    tip: {
      ru: 'Открытый формат лент обновлений сайтов и научных архивов: позволяет автоматически получать новые статьи и препринты без алгоритмических соцсетей.',
      en: 'Open syndication feed format for subscribing to blogs and research archives automatically without social-media algorithms.'
    }
  },
  {
    id: 'simon-willison',
    pattern: rx('Simon Willison'),
    term: { ru: 'Simon Willison', en: 'Simon Willison' },
    tip: {
      ru: 'Соавтор веб-фреймворка Django и создатель Datasette – один из самых авторитетных инженерных блогов с ежедневными практическими разборами LLM, локальных моделей и ИИ-инструментов.',
      en: 'Co-creator of Django and creator of Datasette – widely followed engineering blog publishing practical daily analysis of LLMs, open weights, and AI developer tools.'
    }
  },
  {
    id: 'preprints',
    pattern: rx('препринт(?:ы|ов|а|у|ом|е)?|preprints?', 'i'),
    term: { ru: 'Препринт', en: 'Preprint' },
    tip: {
      ru: 'Открытая научная статья, опубликованная авторами на архиве вроде arXiv сразу после завершения исследования – ещё до долгого рецензирования в печатном журнале.',
      en: 'Open-access research paper shared on archives like arXiv right after completion, ahead of lengthy journal peer review.'
    }
  },
  {
    id: 'parsing-scoring',
    pattern: rx('парсинг(?:а|у|ом|е)?|парсер(?:а|у|ом|е)?|parsing', 'i'),
    term: { ru: 'Парсинг (Разбор данных)', en: 'Parsing' },
    tip: {
      ru: 'Автоматический программный разбор сырого потока байтов, протокола или XML/HTML-ленты на структурированные поля (координаты, заголовок, дата, аннотация).',
      en: 'Programmatically decoding raw byte streams, binary protocols, or XML feeds into structured fields (coordinates, titles, dates, abstracts).'
    }
  },
  {
    id: 'scoring',
    pattern: rx('скоринг(?:а|у|ом|е)?'),
    term: { ru: 'Скоринг (Оценка релевантности)', en: 'Relevance scoring' },
    tip: {
      ru: 'Автоматическое начисление числового балла каждой записи по набору правил или ключевых слов, чтобы поднять самые важные материалы наверх списка.',
      en: 'Assigning a numeric score to each entry based on keywords or rules so the highest-signal items rank at the top.'
    }
  },
  {
    id: 'wordpress',
    pattern: rx('WordPress'),
    term: { ru: 'WordPress', en: 'WordPress' },
    tip: {
      ru: 'Популярная система управления сайтами (CMS) на PHP и базе данных – удобна для быстрого старта, но тяжелее и медленнее статической сборки.',
      en: 'Widely used PHP/database CMS – convenient to start with, though heavier and slower to maintain than a static site.'
    }
  },
  {
    id: 'arxiv',
    pattern: rx('arXiv(?: \\(cs\\.RO, cs\\.CV\\)| cs\\.RO| cs\\.CV)?'),
    term: { ru: 'arXiv (cs.RO, cs.CV)', en: 'arXiv (cs.RO, cs.CV)' },
    tip: {
      ru: 'Главный мировой открытый архив научных препринтов по ИИ, математике и физике. Раздел cs.RO посвящён робототехнике, cs.CV – компьютерному зрению.',
      en: 'Premier open-access archive of scientific preprints. cs.RO covers Robotics and cs.CV covers Computer Vision.'
    }
  },
  {
    id: 'hugging-face',
    pattern: rx('Hugging Face'),
    term: { ru: 'Hugging Face', en: 'Hugging Face' },
    tip: {
      ru: 'Крупнейшая открытая платформа и каталог обученных нейросетей, датасетов и инженерных библиотек в машинном обучении.',
      en: 'Central open-source hub hosting pre-trained neural networks, datasets, and machine-learning libraries.'
    }
  },
  {
    id: 'dano',
    pattern: rx('DANO'),
    term: { ru: 'Олимпиада DANO', en: 'DANO Olympiad' },
    tip: {
      ru: 'Национальная олимпиада по анализу данных (НИУ ВШЭ × Т-Банк), где участники решают реальные задачи статистики, анализа данных и продуктовых гипотез.',
      en: 'National Data Analysis Olympiad (HSE University × T-Bank) testing applied statistics, data exploration, and analytical problem-solving.'
    }
  },
  {
    id: 'zftsh',
    pattern: rx('ЗФТШ|ZFTSh'),
    term: { ru: 'ЗФТШ при МФТИ', en: 'MIPT ZFTSh' },
    tip: {
      ru: 'Заочная физико-техническая школа при Московском физико-техническом институте – углублённая программа по математике, физике и информатике.',
      en: 'Correspondence School of Physics and Technology at Moscow Institute of Physics and Technology (MIPT) covering advanced math, physics, and CS.'
    }
  },
  {
    id: 'top-it',
    pattern: rx('ТОП-ИТ|TOP-IT'),
    term: { ru: 'ТОП-ИТ', en: 'TOP-IT Track' },
    tip: {
      ru: 'Углублённый федеральный трек подготовки ИТ- и ИИ-инженеров с повышенной нагрузкой по математике, алгоритмам и прикладным проектам с индустрией.',
      en: 'Selective advanced engineering track with intensive mathematics, algorithms, and industry-partnered applied AI projects.'
    }
  },
  {
    id: 'rsosh',
    pattern: rx('РСОШ'),
    term: { ru: 'РСОШ (Перечневые олимпиады)', en: 'RSOSH Olympiad List' },
    tip: {
      ru: 'Российский совет олимпиад школьников – официальный перечень академических олимпиад (I, II и III уровней), дипломы которых учитываются ведущими вузами.',
      en: 'Official Russian Council of School Olympiads ranking major university-recognized academic competitions (Levels I–III).'
    }
  }
];
