(function () {
  const STORAGE_KEY = 'an-lang';
  const SUPPORTED = ['en', 'ru', 'es', 'ka', 'fr', 'ar', 'zh', 'hi'];
  const RTL_LANGS = ['ar'];

  const translations = {
    en: {
      nav: { about: 'About', portfolio: 'Portfolio', contact: 'Contact' },
      hero: {
        label: 'Mobile App Developer',
        firstName: 'Andrey',
        lastName: 'Nesterenko',
        tagline: 'Full-stack mobile development — from idea to App Store & Google Play',
        cta1: 'Discuss a Project',
        cta2: 'View Portfolio',
        slogan: 'I turn ideas into digital products'
      },
      about: {
        label: 'About',
        title: 'Why choose me',
        text: 'I turn ideas into digital products that genuinely impress — from first concept through final release. Deep immersion in every task and modern solutions — for any format and any scale.',
        f1: { title: 'Mobile Apps', text: 'iOS and Android simultaneously — from backend to App Store and Google Play. Testing, production, store moderation, ongoing development and improvements.' },
        f2: { title: 'Websites & Landings', text: 'I build web products of any complexity: from a concise landing page to a full-featured multi-functional website — adaptive, fast, and tailored to a specific business goal.' },
        f3: { title: 'Automation & Agents', text: 'AI agents, bots, and process automation — full-fledged virtual employees that take on routine tasks and work for you around the clock.' },
        f4: { title: 'Attention to Detail', text: 'Pixel Perfect in design implementation, precision in requirements, logic, and every element of the product — it\'s the details that separate good from excellent.' }
      },
      portfolio: {
        label: 'Portfolio',
        title: 'My Apps',
        subtitle: 'Click a card to learn more',
        learnMore: 'Learn more',
        collapse: 'Collapse',
        appstore: 'App Store',
        googleplay: 'Google Play',
        downloadOn: 'Download on the',
        getItOn: 'GET IT ON'
      },
      contact: {
        label: 'Contact',
        title: "Let's Bring Your Idea to Life!",
        text: 'Ready to discuss your project? Choose any convenient way to reach me.',
        telegram: 'Write on Telegram',
        whatsapp: 'Write on WhatsApp',
        email: 'Send an Email',
        social: 'My Social Media'
      },
      profile: {
        label: 'Flexible Approach',
        title: 'From Idea to Flawless Result',
        idea: 'Idea / Task',
        brief: 'Brief / Brainstorm',
        plan: 'Planning / Architecture',
        proto: 'Prototype / Mockup',
        approve: 'Concept Finalization',
        build: 'Development',
        test: 'Testing',
        ideaFix: 'Hypothesis Testing',
        bugfix: 'Bug Analysis',
        rework: 'Project Rework',
        result: 'Production',
        edgeFast: 'Fast\npath',
        edgeWeighted: 'Considered\napproach',
        edgeFail: 'Revisions',
        edgeOk: 'OK'
      },
      theme: { label: 'Theme', toggle: 'Day / Night', day: 'Light Mode', night: 'Dark Mode', dark: 'Dark Mode', light: 'Light Mode' },
      lang:  { label: 'Language', title: 'Choose Language' },
      qr:    { label: 'QR Code', hint: 'Share business card', copyLink: 'Copy Link' },
      footer: { copy: '© 2023 Andrey Nesterenko', made: 'Mobile apps with ❤️' }
    },

    ru: {
      nav: { about: 'Обо мне', portfolio: 'Портфолио', contact: 'Контакты' },
      hero: {
        label: 'Разработчик мобильных приложений',
        firstName: 'Андрей',
        lastName: 'Нестеренко',
        tagline: 'Full-stack разработка — от идеи до публикации в App Store и Google Play',
        cta1: 'Обсудить проект',
        cta2: 'Смотреть работы',
        slogan: 'Воплощаю идеи в цифровые продукты'
      },
      about: {
        label: 'Обо мне',
        title: 'Почему выбирают меня',
        text: 'Превращаю идеи в цифровые продукты, которые по-настоящему впечатляют — от первого наброска до финального релиза. Глубокое погружение в задачу и современные решения — для любого формата и любого масштаба.',
        f1: { title: 'Мобильные приложения', text: 'iOS и Android одновременно — от бэкенда до публикации в App Store и Google Play. Тестирование, продакшен, сопровождение модерации, дальнейшее развитие и доработка.' },
        f2: { title: 'Сайты и лендинги', text: 'Разрабатываю веб-продукты любой сложности: от лаконичного лендинга до полноценного многофункционального сайта — адаптивные, быстрые и заточенные под конкретную бизнес-задачу.' },
        f3: { title: 'Автоматизация и агенты', text: 'AI-агенты, боты и автоматизация процессов — полноценные виртуальные сотрудники, которые берут на себя рутину и работают за вас круглосуточно.' },
        f4: { title: 'Внимание к деталям', text: 'Pixel Perfect в реализации дизайна, точность в требованиях, логике и каждом элементе продукта — именно детали отличают хорошее от отличного.' }
      },
      portfolio: {
        label: 'Портфолио',
        title: 'Мои приложения',
        subtitle: 'Нажмите на карточку, чтобы узнать подробнее',
        learnMore: 'Подробнее',
        collapse: 'Свернуть',
        appstore: 'App Store',
        googleplay: 'Google Play',
        downloadOn: 'Загрузить в',
        getItOn: 'ДОСТУПНО В'
      },
      contact: {
        label: 'Контакты',
        title: 'Давайте воплотим вашу идею в жизнь!',
        text: 'Готовы обсудить ваш проект? Выберите удобный способ связи.',
        telegram: 'Написать в Telegram',
        whatsapp: 'Написать в WhatsApp',
        email: 'Отправить письмо',
        social: 'Мои социальные сети'
      },
      profile: {
        label: 'Гибкий подход',
        title: 'От идеи до безупречного результата',
        idea: 'Идея / задача',
        brief: 'Брифинг / брейншторм',
        plan: 'Планирование / архитектура',
        proto: 'Прототип / макет',
        approve: 'Финализация концепции',
        build: 'Разработка',
        test: 'Тестирование',
        ideaFix: 'Проверка гипотез',
        bugfix: 'Анализ багов',
        rework: 'Доработка проекта',
        result: 'Продакшен',
        edgeFast: 'Быстрый\nпуть',
        edgeWeighted: 'Взвешенный\nподход',
        edgeFail: 'Правки',
        edgeOk: 'Ок'
      },
      theme: { label: 'Тема', toggle: 'День / Ночь', day: 'День', night: 'Ночь', dark: 'Тёмная', light: 'Светлая' },
      lang:  { label: 'Язык', title: 'Выберите язык' },
      qr:    { label: 'QR Код', hint: 'Поделиться визиткой', copyLink: 'Копировать ссылку' },
      footer: { copy: '© 2023 Андрей Нестеренко', made: 'Мобильные приложения с ❤️' }
    },

    es: {
      nav: { about: 'Sobre mí', portfolio: 'Portafolio', contact: 'Contacto' },
      hero: {
        label: 'Desarrollador de Apps Móviles',
        firstName: 'Andrey',
        lastName: 'Nesterenko',
        tagline: 'Desarrollo móvil full-stack — de la idea al App Store y Google Play',
        cta1: 'Hablar del proyecto',
        cta2: 'Ver portafolio',
        slogan: 'Convierto ideas en productos digitales'
      },
      about: {
        label: 'Sobre mí',
        title: '¿Por qué elegirme?',
        text: 'Convierto ideas en productos digitales que realmente impresionan — desde el primer boceto hasta el lanzamiento final. Inmersión total en cada tarea y soluciones modernas — para cualquier formato y cualquier escala.',
        f1: { title: 'Apps Móviles', text: 'iOS y Android simultáneamente — del backend a App Store y Google Play. Testing, producción, acompañamiento en moderación, desarrollo continuo y mejoras.' },
        f2: { title: 'Sitios y Landings', text: 'Desarrollo productos web de cualquier complejidad: desde una landing sencilla hasta un sitio multifuncional completo — adaptables, rápidos y orientados a un objetivo de negocio concreto.' },
        f3: { title: 'Automatización y Agentes', text: 'Agentes de IA, bots y automatización de procesos — empleados virtuales de pleno derecho que asumen la rutina y trabajan por ti las 24 horas.' },
        f4: { title: 'Atención al Detalle', text: 'Pixel Perfect en la implementación del diseño, precisión en los requisitos, la lógica y cada elemento del producto — son los detalles los que distinguen lo bueno de lo excelente.' }
      },
      portfolio: {
        label: 'Portafolio',
        title: 'Mis Apps',
        subtitle: 'Toca una tarjeta para saber más',
        learnMore: 'Saber más',
        collapse: 'Contraer',
        appstore: 'App Store',
        googleplay: 'Google Play',
        downloadOn: 'Descargar en',
        getItOn: 'DISPONIBLE EN'
      },
      contact: {
        label: 'Contacto',
        title: '¡Hagamos realidad tu idea!',
        text: 'Listo para discutir tu proyecto. Elige la forma más cómoda de contactarme.',
        telegram: 'Escribir en Telegram',
        whatsapp: 'Escribir en WhatsApp',
        email: 'Enviar un correo',
        social: 'Mis Redes Sociales'
      },
      profile: {
        label: 'Enfoque Flexible',
        title: 'De la idea al resultado impecable',
        idea: 'Idea / Tarea',
        brief: 'Brief / Brainstorm',
        plan: 'Planificación / Arquitectura',
        proto: 'Prototipo / Maqueta',
        approve: 'Finalización del concepto',
        build: 'Desarrollo',
        test: 'Pruebas',
        ideaFix: 'Prueba de hipótesis',
        bugfix: 'Análisis de bugs',
        rework: 'Revisión del proyecto',
        result: 'Producción',
        edgeFast: 'Camino\nrápido',
        edgeWeighted: 'Enfoque\nponderado',
        edgeFail: 'Ajustes',
        edgeOk: 'OK'
      },
      theme: { label: 'Tema', toggle: 'Día / Noche', day: 'Día', night: 'Noche', dark: 'Oscuro', light: 'Claro' },
      lang:  { label: 'Idioma', title: 'Elegir idioma' },
      qr:    { label: 'Código QR', hint: 'Compartir tarjeta de visita', copyLink: 'Copiar enlace' },
      footer: { copy: '© 2023 Andrey Nesterenko', made: 'Apps móviles con ❤️' }
    },

    ka: {
      nav: { about: 'ჩემს შესახებ', portfolio: 'პორტფოლიო', contact: 'კონტაქტი' },
      hero: {
        label: 'მობილური აპლიკაციების შემქმნელი',
        firstName: 'ანდრეი',
        lastName: 'ნესტერენკო',
        tagline: 'Full-stack მობილური განვითარება — იდეიდან App Store-მდე და Google Play-მდე',
        cta1: 'პროექტის განხილვა',
        cta2: 'პორტფოლიოს ნახვა',
        slogan: 'ვაქცევ იდეებს ციფრულ პროდუქტებად'
      },
      about: {
        label: 'ჩემს შესახებ',
        title: 'რატომ მე?',
        text: 'ვაქცევ იდეებს ციფრულ პროდუქტებად, რომლებიც ნამდვილად შთაბეჭდილებას ახდენს — პირველი ჩანახაზიდან საბოლოო გამოშვებამდე. სრული ჩაძირვა თითოეულ ამოცანაში და თანამედროვე გადაწყვეტილებები — ნებისმიერი ფორმატისა და მასშტაბისთვის.',
        f1: { title: 'მობილური აპლიკაციები', text: 'iOS და Android ერთდროულად — ბექენდიდან App Store-სა და Google Play-ში გამოქვეყნებამდე. ტესტირება, პროდაქშენი, მოდერაციის თანხლება, შემდგომი განვითარება და დახვეწა.' },
        f2: { title: 'საიტები და ლენდინგები', text: 'ვქმნი ვებ-პროდუქტებს ნებისმიერი სირთულის: მარტივი ლენდინგიდან სრულფასოვან მრავალფუნქციურ საიტამდე — ადაპტური, სწრაფი და კონკრეტული ბიზნეს-ამოცანაზე მორგებული.' },
        f3: { title: 'ავტომატიზაცია და აგენტები', text: 'AI-აგენტები, ბოტები და პროცესების ავტომატიზაცია — სრულფასოვანი ვირტუალური თანამშრომლები, რომლებიც იღებენ რუტინას და მუშაობენ თქვენთვის მრგვალი საათის განმავლობაში.' },
        f4: { title: 'დეტალებზე ყურადღება', text: 'Pixel Perfect დიზაინის რეალიზაციაში, სიზუსტე მოთხოვნებში, ლოგიკასა და პროდუქტის ყველა ელემენტში — სწორედ დეტალები განასხვავებს კარგს შესანიშნავისგან.' }
      },
      portfolio: {
        label: 'პორტფოლიო',
        title: 'ჩემი აპლიკაციები',
        subtitle: 'დააჭირეთ ბარათს მეტის გასაგებად',
        learnMore: 'მეტის გაგება',
        collapse: 'დახუჭვა',
        appstore: 'App Store',
        googleplay: 'Google Play',
        downloadOn: 'ჩამოტვირთეთ',
        getItOn: 'ხელმისაწვდომია'
      },
      contact: {
        label: 'კონტაქტი',
        title: 'მოდი, თქვენი იდეა განვახორციელოთ!',
        text: 'მზად ხართ პროექტის განსახილველად? აირჩიეთ კომუნიკაციის სასურველი გზა.',
        telegram: 'Telegram-ზე წერა',
        whatsapp: 'WhatsApp-ზე წერა',
        email: 'ელ-ფოსტის გაგზავნა',
        social: 'ჩემი სოციალური ქსელები'
      },
      profile: {
        label: 'მოქნილი მიდგომა',
        title: 'იდეიდან უნაკლო შედეგამდე',
        idea: 'იდეა / დავალება',
        brief: 'ბრიფინგი / ბრეინშტორმი',
        plan: 'დაგეგმვა / არქიტექტურა',
        proto: 'პროტოტიპი / მაკეტი',
        approve: 'კონცეფციის დასრულება',
        build: 'განვითარება',
        test: 'ტესტირება',
        ideaFix: 'ჰიპოთეზის შემოწმება',
        bugfix: 'ბაგების ანალიზი',
        rework: 'პროექტის დამუშავება',
        result: 'პროდაქშენი',
        edgeFast: 'სწრაფი\nგზა',
        edgeWeighted: 'გააზრებული\nმიდგომა',
        edgeFail: 'შესწორებები',
        edgeOk: 'OK'
      },
      theme: { label: 'თემა', toggle: 'დღე / ღამე', day: 'დღე', night: 'ღამე', dark: 'ბნელი', light: 'ნათელი' },
      lang:  { label: 'ენა', title: 'აირჩიეთ ენა' },
      qr:    { label: 'QR კოდი', hint: 'ვიზიტკარტის გაზიარება', copyLink: 'ლინკის კოპირება' },
      footer: { copy: '© 2023 ანდრეი ნესტერენკო', made: 'მობილური აპლიკაციები ❤️-ით' }
    },

    fr: {
      nav: { about: 'À propos', portfolio: 'Portfolio', contact: 'Contact' },
      hero: {
        label: 'Développeur d\'Applications Mobiles',
        firstName: 'Andrey',
        lastName: 'Nesterenko',
        tagline: 'Développement mobile full-stack — de l\'idée à l\'App Store et Google Play',
        cta1: 'Discuter d\'un projet',
        cta2: 'Voir le portfolio',
        slogan: 'Je transforme les idées en produits numériques'
      },
      about: {
        label: 'À propos',
        title: 'Pourquoi me choisir ?',
        text: 'Je transforme les idées en produits numériques qui impressionnent vraiment — du premier concept au lancement final. Immersion totale dans chaque projet et solutions modernes — pour tout format et toute échelle.',
        f1: { title: 'Applications Mobiles', text: 'iOS et Android simultanément — du backend à l\'App Store et Google Play. Tests, production, modération en boutique, développement continu et améliorations.' },
        f2: { title: 'Sites & Landings', text: 'Je développe des produits web de toute complexité : d\'une landing page épurée à un site multifunctionnel complet — adaptatif, rapide et orienté vers un objectif commercial précis.' },
        f3: { title: 'Automatisation & Agents', text: 'Agents IA, bots et automatisation des processus — de véritables employés virtuels qui prennent en charge les tâches répétitives et travaillent pour vous 24h/24.' },
        f4: { title: 'Souci du Détail', text: 'Pixel Perfect dans l\'implémentation du design, précision dans les exigences, la logique et chaque élément du produit — ce sont les détails qui distinguent le bon de l\'excellent.' }
      },
      portfolio: {
        label: 'Portfolio',
        title: 'Mes Applications',
        subtitle: 'Cliquez sur une carte pour en savoir plus',
        learnMore: 'En savoir plus',
        collapse: 'Réduire',
        appstore: 'App Store',
        googleplay: 'Google Play',
        downloadOn: 'Télécharger sur',
        getItOn: 'DISPONIBLE SUR'
      },
      contact: {
        label: 'Contact',
        title: 'Concrétisons votre idée !',
        text: 'Prêt à discuter de votre projet ? Choisissez la façon qui vous convient le mieux.',
        telegram: 'Écrire sur Telegram',
        whatsapp: 'Écrire sur WhatsApp',
        email: 'Envoyer un e-mail',
        social: 'Mes Réseaux Sociaux'
      },
      profile: {
        label: 'Approche Flexible',
        title: "De l'idée au résultat impeccable",
        idea: 'Idée / Tâche',
        brief: 'Brief / Brainstorm',
        plan: 'Planification / Architecture',
        proto: 'Prototype / Maquette',
        approve: 'Finalisation du concept',
        build: 'Développement',
        test: 'Tests',
        ideaFix: "Test d'hypothèses",
        bugfix: 'Analyse des bugs',
        rework: 'Refonte du projet',
        result: 'Production',
        edgeFast: 'Chemin\nrapide',
        edgeWeighted: 'Approche\nréfléchie',
        edgeFail: 'Révisions',
        edgeOk: 'OK'
      },
      theme: { label: 'Thème', toggle: 'Jour / Nuit', day: 'Clair', night: 'Sombre', dark: 'Sombre', light: 'Clair' },
      lang:  { label: 'Langue', title: 'Choisir la langue' },
      qr:    { label: 'QR Code', hint: 'Partager la carte de visite', copyLink: 'Copier le lien' },
      footer: { copy: '© 2023 Andrey Nesterenko', made: 'Applications mobiles avec ❤️' }
    },

    ar: {
      nav: { about: 'نبذة عني', portfolio: 'أعمالي', contact: 'تواصل' },
      hero: {
        label: 'مطوّر تطبيقات جوّال',
        firstName: 'أندري',
        lastName: 'نيستيرينكو',
        tagline: 'تطوير جوّال متكامل — من الفكرة إلى App Store وGoogle Play',
        cta1: 'ناقش مشروعك',
        cta2: 'استعرض أعمالي',
        slogan: 'أحوّل الأفكار إلى منتجات رقمية'
      },
      about: {
        label: 'نبذة عني',
        title: 'لماذا أنا؟',
        text: 'أحوّل الأفكار إلى منتجات رقمية تُبهر حقاً — من أول تصوّر حتى الإصدار النهائي. انغماس كامل في كل مهمة وحلول عصرية — لأي حجم وأي تنسيق.',
        f1: { title: 'تطبيقات الجوّال', text: 'iOS وAndroid في آنٍ واحد — من الخلفية البرمجية إلى App Store وGoogle Play. اختبار، إنتاج، إدارة مراجعة المتجر، وتطوير مستمر.' },
        f2: { title: 'مواقع وصفحات هبوط', text: 'أبني منتجات ويب بأي مستوى من التعقيد: من صفحة هبوط أنيقة إلى موقع متعدد الوظائف — متجاوب وسريع ومُصمَّم لأهداف تجارية محددة.' },
        f3: { title: 'أتمتة وذكاء اصطناعي', text: 'وكلاء الذكاء الاصطناعي والبوتات وأتمتة العمليات — موظفون افتراضيون حقيقيون يتولّون المهام الروتينية ويعملون نيابةً عنك على مدار الساعة.' },
        f4: { title: 'الاهتمام بالتفاصيل', text: 'دقة بكسل في تنفيذ التصميم، وإتقان في المتطلبات والمنطق وكل عنصر — التفاصيل هي ما يُميّز الجيد من الاستثنائي.' }
      },
      portfolio: {
        label: 'أعمالي',
        title: 'تطبيقاتي',
        subtitle: 'انقر على بطاقة لمعرفة المزيد',
        learnMore: 'اعرف المزيد',
        collapse: 'طيّ',
        appstore: 'App Store',
        googleplay: 'Google Play',
        downloadOn: 'حمّل من',
        getItOn: 'متاح في'
      },
      contact: {
        label: 'تواصل',
        title: 'لنُحوّل فكرتك إلى واقع!',
        text: 'مستعد لمناقشة مشروعك؟ اختر الطريقة الأنسب للتواصل.',
        telegram: 'التواصل عبر Telegram',
        whatsapp: 'التواصل عبر WhatsApp',
        email: 'إرسال بريد إلكتروني',
        social: 'وسائل التواصل الاجتماعي الخاصة بي'
      },
      profile: {
        label: 'نهج مرن',
        title: 'من الفكرة إلى النتيجة المثالية',
        idea: 'فكرة / مهمة',
        brief: 'موجز / عصف ذهني',
        plan: 'تخطيط / هندسة',
        proto: 'نموذج أولي / تصميم',
        approve: 'إنهاء المفهوم',
        build: 'التطوير',
        test: 'الاختبار',
        ideaFix: 'اختبار الفرضيات',
        bugfix: 'تحليل الأخطاء',
        rework: 'مراجعة المشروع',
        result: 'الإنتاج',
        edgeFast: 'المسار\nالسريع',
        edgeWeighted: 'النهج\nالمدروس',
        edgeFail: 'تعديلات',
        edgeOk: 'موافق'
      },
      theme: { label: 'المظهر', toggle: 'نهار / ليل', day: 'فاتح', night: 'داكن', dark: 'داكن', light: 'فاتح' },
      lang:  { label: 'اللغة', title: 'اختر اللغة' },
      qr:    { label: 'رمز QR', hint: 'مشاركة بطاقة العمل', copyLink: 'نسخ الرابط' },
      footer: { copy: '© 2023 Andrey Nesterenko', made: 'تطبيقات جوّال بكل ❤️' }
    },

    zh: {
      nav: { about: '关于我', portfolio: '作品集', contact: '联系' },
      hero: {
        label: '移动端应用开发者',
        firstName: 'Andrey',
        lastName: 'Nesterenko',
        tagline: '全栈移动开发 — 从创意到 App Store 和 Google Play',
        cta1: '探讨项目',
        cta2: '查看作品',
        slogan: '我将创意转化为数字产品'
      },
      about: {
        label: '关于我',
        title: '为什么选择我',
        text: '我将创意转化为真正令人印象深刻的数字产品 — 从最初概念到最终发布。深度投入每个项目，运用现代化解决方案 — 适配任何规模与形式。',
        f1: { title: '移动应用', text: 'iOS 和 Android 同步开发 — 从后端到 App Store 和 Google Play 上架。测试、上线、应用商店审核跟进，持续迭代优化。' },
        f2: { title: '网站与落地页', text: '开发各种复杂度的网页产品：从简洁的落地页到功能完善的多功能网站 — 响应式、快速，并针对具体业务目标量身打造。' },
        f3: { title: '自动化与 AI 智能体', text: 'AI 智能体、机器人与流程自动化 — 真正意义上的虚拟员工，全天候处理重复性工作，为你高效运转。' },
        f4: { title: '注重细节', text: '像素级还原设计，精准把控需求、逻辑与产品每一个元素 — 正是细节，造就了优秀与卓越之间的差距。' }
      },
      portfolio: {
        label: '作品集',
        title: '我的应用',
        subtitle: '点击卡片了解详情',
        learnMore: '了解更多',
        collapse: '收起',
        appstore: 'App Store',
        googleplay: 'Google Play',
        downloadOn: '下载于',
        getItOn: '立即获取'
      },
      contact: {
        label: '联系',
        title: '让我们将你的创意变为现实！',
        text: '准备好讨论你的项目了吗？选择最方便的联系方式。',
        telegram: '通过 Telegram 联系',
        whatsapp: '通过 WhatsApp 联系',
        email: '发送邮件',
        social: '我的社交媒体'
      },
      profile: {
        label: '灵活方法',
        title: '从创意到完美成果',
        idea: '创意 / 任务',
        brief: '需求沟通 / 头脑风暴',
        plan: '规划 / 架构',
        proto: '原型 / 设计稿',
        approve: '概念定稿',
        build: '开发',
        test: '测试',
        ideaFix: '假设验证',
        bugfix: '问题分析',
        rework: '项目修改',
        result: '上线',
        edgeFast: '快速\n路径',
        edgeWeighted: '稳健\n方案',
        edgeFail: '修改',
        edgeOk: '通过'
      },
      theme: { label: '主题', toggle: '白天 / 夜晚', day: '浅色', night: '深色', dark: '深色', light: '浅色' },
      lang:  { label: '语言', title: '选择语言' },
      qr:    { label: '二维码', hint: '分享名片', copyLink: '复制链接' },
      footer: { copy: '© 2023 Andrey Nesterenko', made: '用 ❤️ 打造移动应用' }
    },

    hi: {
      nav: { about: 'मेरे बारे में', portfolio: 'पोर्टफोलियो', contact: 'संपर्क' },
      hero: {
        label: 'मोबाइल ऐप डेवलपर',
        firstName: 'अंड्रे',
        lastName: 'नेस्तेरेंको',
        tagline: 'फुल-स्टैक मोबाइल डेवलपमेंट — आइडिया से App Store और Google Play तक',
        cta1: 'प्रोजेक्ट पर चर्चा करें',
        cta2: 'पोर्टफोलियो देखें',
        slogan: 'मैं आइडियाज़ को डिजिटल प्रोडक्ट में बदलता हूँ'
      },
      about: {
        label: 'मेरे बारे में',
        title: 'मुझे क्यों चुनें',
        text: 'मैं आइडियाज़ को ऐसे डिजिटल प्रोडक्ट में बदलता हूँ जो वाकई प्रभावित करते हैं — पहली कल्पना से लेकर फाइनल रिलीज़ तक। हर टास्क में पूरी तरह डूबकर काम और आधुनिक समाधान — किसी भी फॉर्मेट और स्केल के लिए।',
        f1: { title: 'मोबाइल ऐप्स', text: 'iOS और Android एक साथ — बैकएंड से App Store और Google Play तक। टेस्टिंग, प्रोडक्शन, स्टोर मॉडरेशन, निरंतर विकास और सुधार।' },
        f2: { title: 'वेबसाइट और लैंडिंग पेज', text: 'हर स्तर की जटिलता के वेब प्रोडक्ट बनाता हूँ: एक साधारण लैंडिंग पेज से लेकर पूरी तरह फीचर्ड मल्टी-फंक्शनल वेबसाइट तक — रिस्पॉन्सिव, तेज़ और बिज़नेस गोल के अनुसार।' },
        f3: { title: 'ऑटोमेशन और AI एजेंट', text: 'AI एजेंट्स, बॉट्स और प्रोसेस ऑटोमेशन — पूरे दम के वर्चुअल एम्प्लॉयी जो रूटीन काम संभालते हैं और आपके लिए 24/7 काम करते हैं।' },
        f4: { title: 'बारीकियों पर ध्यान', text: 'डिज़ाइन इम्प्लीमेंटेशन में पिक्सल परफेक्ट, रिक्वायरमेंट्स, लॉजिक और प्रोडक्ट के हर एलीमेंट में सटीकता — यही बारीकियाँ अच्छे को शानदार से अलग करती हैं।' }
      },
      portfolio: {
        label: 'पोर्टफोलियो',
        title: 'मेरे ऐप्स',
        subtitle: 'अधिक जानकारी के लिए कार्ड पर क्लिक करें',
        learnMore: 'और जानें',
        collapse: 'छुपाएं',
        appstore: 'App Store',
        googleplay: 'Google Play',
        downloadOn: 'डाउनलोड करें',
        getItOn: 'अभी पाएं'
      },
      contact: {
        label: 'संपर्क',
        title: 'आपके आइडिया को जीवंत बनाएं!',
        text: 'अपने प्रोजेक्ट पर चर्चा के लिए तैयार हैं? कोई भी सुविधाजनक तरीका चुनें।',
        telegram: 'Telegram पर लिखें',
        whatsapp: 'WhatsApp पर लिखें',
        email: 'ईमेल भेजें',
        social: 'मेरा सोशल मीडिया'
      },
      profile: {
        label: 'लचीला दृष्टिकोण',
        title: 'आइडिया से बेमिसाल नतीजे तक',
        idea: 'आइडिया / टास्क',
        brief: 'ब्रीफिंग / ब्रेनस्टॉर्म',
        plan: 'प्लानिंग / आर्किटेक्चर',
        proto: 'प्रोटोटाइप / मॉकअप',
        approve: 'कॉन्सेप्ट फाइनलाइज़ेशन',
        build: 'डेवलपमेंट',
        test: 'टेस्टिंग',
        ideaFix: 'हाइपोथेसिस टेस्टिंग',
        bugfix: 'बग एनालिसिस',
        rework: 'प्रोजेक्ट रिवर्क',
        result: 'प्रोडक्शन',
        edgeFast: 'तेज़\nरास्ता',
        edgeWeighted: 'सोचा-समझा\nदृष्टिकोण',
        edgeFail: 'सुधार',
        edgeOk: 'ठीक है'
      },
      theme: { label: 'थीम', toggle: 'दिन / रात', day: 'लाइट', night: 'डार्क', dark: 'डार्क', light: 'लाइट' },
      lang:  { label: 'भाषा', title: 'भाषा चुनें' },
      qr:    { label: 'QR कोड', hint: 'बिज़नेस कार्ड शेयर करें', copyLink: 'लिंक कॉपी करें' },
      footer: { copy: '© 2023 Andrey Nesterenko', made: '❤️ के साथ मोबाइल ऐप्स' }
    }
  };

  function detectLang() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED.includes(stored)) return stored;
    const nav = (navigator.language || navigator.userLanguage || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : 'en';
  }

  function getNestedValue(obj, path) {
    return path.split('.').reduce(function (o, k) { return o && o[k]; }, obj);
  }

  function applyTranslations(lang) {
    const t = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const value = getNestedValue(t, key);
      if (value !== undefined) el.textContent = value;
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr';
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    window._i18nLang = lang;
    window._i18nT = t;
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang, t: t } }));
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    applyTranslations(lang);
  }

  window.i18n = {
    t: function (key) {
      return getNestedValue(window._i18nT || translations.en, key) || key;
    },
    setLang: setLang,
    getLang: function () { return window._i18nLang || 'en'; }
  };

  document.addEventListener('DOMContentLoaded', function () {
    const lang = detectLang();
    applyTranslations(lang);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang'));
      });
    });
  });
})();
