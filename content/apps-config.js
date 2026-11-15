/**
 * КОНФИГУРАЦИЯ ПРИЛОЖЕНИЙ
 *
 * description — объект с ключами ru / en / es / ka / fr / ar / zh / hi
 * stores: ["appstore"] / ["googleplay"] / ["appstore", "googleplay"]
 * links:  URL в сторе, оставь "" если ссылки нет
 * order:  порядок карточек на странице
 */

window.APPS_CONFIG = [
  {
    id: "babyflow",
    order: 1,
    name: "BabyFlow",
    icon: "assets/icons/babyflow.webp",
    description: {
      ru: "Спокойствие в кармане для родителей\n\nПервые месяцы родительства — это бесконечный поток вопросов: «Когда мы ели последний раз?» и «Сколько времени осталось до следующего кормления?». BabyFlow разработано для того, чтобы избавить родителей от необходимости держать эти цифры в голове. Это не просто дневник, а инструмент, который превращает хаос в понятный и предсказуемый распорядок дня.\n\nГлавная ценность приложения — автоматический расчет. BabyFlow анализирует историю прошлых кормлений и подсказывает примерное время, когда малыш проголодается в следующий раз. Весь процесс управления сведен к минимуму: запустить или остановить таймер можно одним касанием — это критически важно, когда на руках ребенок.\n\nПринципиальная позиция в вопросах безопасности: никаких облаков и регистраций. BabyFlow работает полностью локально, а значит, личная информация вашей семьи хранится только на вашем устройстве.",
      en: "Peace of mind in your pocket for parents.\n\nThe first months of parenthood bring an endless stream of questions: 'When did we last feed?' and 'How long until the next feeding?'. BabyFlow is designed to free parents from keeping these numbers in their heads. It's not just a journal — it's a tool that turns chaos into a clear, predictable daily routine.\n\nThe app's core value is automatic calculation. BabyFlow analyzes the history of past feedings and suggests the approximate time when your baby will be hungry next. The entire process is streamlined: start or stop a timer with a single tap — critical when you're holding a baby.\n\nA firm stance on privacy: no cloud, no registration. BabyFlow works entirely locally, meaning your family's personal information stays only on your device. A simple, reliable, and private assistant that handles the routine so you have more energy for what truly matters.",
      es: "Tranquilidad en el bolsillo para los padres.\n\nLos primeros meses de la paternidad traen un flujo interminable de preguntas: '¿Cuándo fue la última toma?' y '¿Cuánto falta para la siguiente?'. BabyFlow está diseñado para liberar a los padres de la necesidad de recordar estos datos. No es solo un diario — es una herramienta que convierte el caos en una rutina diaria clara y predecible.\n\nEl valor principal de la app es el cálculo automático. BabyFlow analiza el historial de tomas anteriores y sugiere el tiempo aproximado en que el bebé volverá a tener hambre. Todo el proceso se reduce al mínimo: iniciar o detener un temporizador con un solo toque.\n\nUna postura firme en privacidad: sin nube, sin registro. BabyFlow funciona completamente en local, lo que significa que la información personal de tu familia permanece únicamente en tu dispositivo.",
      ka: "სიმშვიდე ჯიბეში მშობლებისთვის.\n\nმშობლობის პირველი თვეები უთვალავ კითხვებს მოაქვს: 'როდის ვაჭამეთ ბოლოს?' და 'რამდენი დრო დარჩა შემდეგ კვებამდე?'. BabyFlow შექმნილია იმისთვის, რომ გაათავისუფლოს მშობლები ამ ციფრების თავში ტარებისგან. ეს არ არის მხოლოდ დღიური — ეს ინსტრუმენტია, რომელიც ქაოსს გასაგებ, პროგნოზირებად ყოველდღიურ რეჟიმად აქცევს.\n\nაპლიკაციის მთავარი ღირებულება ავტომატური გამოთვლაა. BabyFlow აანალიზებს წარსული კვებების ისტორიას და მიახლოებით გვეუბნება, როდის მოშივდება ბავშვს შემდეგ. ყველაფრის მართვა ერთ შეხებამდეა დაყვანილი.\n\nკონფიდენციალობის პრინციპი: ღრუბელი არ, რეგისტრაცია არ. BabyFlow მუშაობს მხოლოდ ლოკალურად — თქვენი ოჯახის პირადი ინფორმაცია მხოლოდ თქვენს მოწყობილობაზე ინახება.",
      fr: "La tranquillité d'esprit dans votre poche pour les parents.\n\nLes premiers mois de la parentalité apportent un flot interminable de questions : « Quand avons-nous donné le dernier biberon ? » et « Combien de temps avant le prochain ? ». BabyFlow est conçu pour libérer les parents de cette charge mentale. Ce n'est pas juste un journal — c'est un outil qui transforme le chaos en routine quotidienne claire et prévisible.\n\nLa valeur clé de l'app : le calcul automatique. BabyFlow analyse l'historique des tétées passées et suggère l'heure approximative du prochain repas. Tout se gère en un seul toucher — essentiel quand bébé est dans les bras.\n\nPosition ferme sur la vie privée : pas de cloud, pas d'inscription. BabyFlow fonctionne entièrement en local — les données de votre famille restent uniquement sur votre appareil.",
      ar: "راحة البال في جيبك للآباء والأمهات.\n\nالأشهر الأولى من الأبوة والأمومة تأتي بتدفق لا ينتهي من الأسئلة: «متى أكل آخر مرة؟» و«كم بقي على الرضعة القادمة؟». BabyFlow مصمَّم لتحرير الوالدين من تتبع هذه الأرقام ذهنياً. إنه ليس مجرد يوميات — بل أداة تحوّل الفوضى إلى روتين يومي واضح وقابل للتنبؤ.\n\nالقيمة المحورية للتطبيق: الحساب التلقائي. يحلل BabyFlow سجل الرضعات السابقة ويقترح الوقت التقريبي للجوع التالي. كل شيء بلمسة واحدة — أمر بالغ الأهمية عندما تمسك طفلك بين ذراعيك.\n\nموقف راسخ من الخصوصية: لا سحابة، لا تسجيل. BabyFlow يعمل محلياً بالكامل — معلومات عائلتك الشخصية تبقى على جهازك فقط.",
      zh: "让父母随时拥有内心的平静。\n\n初为人父母的头几个月充满无尽的疑问：「上次喂奶是什么时候？」「距离下次喂奶还有多久？」BabyFlow 的诞生就是为了让父母不再需要把这些数字记在脑子里。它不只是一本育儿日记，而是一个将混乱转化为清晰、可预期日常节奏的工具。\n\n应用的核心价值在于自动计算。BabyFlow 分析过往喂奶记录，推算宝宝下次饿奶的大致时间。整个操作极为简便——单击即可开始或停止计时，在抱着宝宝时尤为实用。\n\n对隐私的坚定立场：无云端，无需注册。BabyFlow 完全本地运行，您家庭的私人信息只存储在您的设备上。",
      hi: "माता-पिता के लिए जेब में सुकून।\n\nपहले महीनों में अनगिनत सवाल आते हैं: «आखिरी बार खिलाया कब था?» और «अगली बार कितना समय बचा है?»। BabyFlow इसी लिए बना है — ताकि माता-पिता को ये सब दिमाग में न रखना पड़े। ये सिर्फ एक डायरी नहीं है — यह एक ऐसा टूल है जो अफरातफरी को एक साफ, अनुमानित दिनचर्या में बदल देता है।\n\nऐप की मुख्य खासियत: ऑटोमैटिक कैलकुलेशन। BabyFlow पिछले फीडिंग की हिस्ट्री देखकर बताता है कि बच्चे को अगली बार कब भूख लग सकती है। सब कुछ एक टैप में — जब बच्चा गोद में हो तो यही सबसे ज़रूरी है।\n\nप्राइवेसी पर सख्त रुख: कोई क्लाउड नहीं, कोई रजिस्ट्रेशन नहीं। BabyFlow पूरी तरह लोकल काम करता है — आपके परिवार की जानकारी सिर्फ आपके डिवाइस पर रहती है।"
    },
    stores: ["appstore"],
    links: {
      appstore: "https://apps.apple.com/us/app/babyflow-care/id6764023353",
    },
  },
  {
    id: "dogme",
    order: 2,
    name: "DOG.ME",
    icon: "assets/icons/dogme.webp",
    description: {
      ru: "Приложение для собак и их людей, где каждый питомец становится звездой! 🌟\n\nРасскажите о своем четвероногом друге: характер, привычки, любимые маршруты! Добавьте фото и находите новых друзей на прогулках. DOG.ME покажет питомцев поблизости и поможет организовать веселые встречи.\n\nСледите за прививками, визитами к ветеринару и даже отмечайте режим питания и активности. Всё под рукой, чтобы забота о собаке была легкой и приятной!\n\n🐾 DOG.ME — это любовь, забота и дружба в одном приложении! Скачивайте и присоединяйтесь к нашему сообществу!",
      en: "The app for dogs and their people, where every pet becomes a star! 🌟\n\nShare your four-legged friend's story: personality, habits, favorite routes! Add photos and find new friends on walks. DOG.ME shows nearby pets and helps organize fun meetups.\n\nTrack vaccinations, vet visits, and log feeding and activity schedules. Everything at your fingertips to make pet care easy and enjoyable!\n\n🐾 DOG.ME — love, care and friendship in one app. Download and join our community!",
      es: "¡La app para perros y sus personas, donde cada mascota se convierte en una estrella! 🌟\n\n¡Comparte la historia de tu amigo de cuatro patas: personalidad, hábitos, rutas favoritas! Añade fotos y encuentra nuevos amigos en los paseos. DOG.ME muestra las mascotas cercanas y ayuda a organizar encuentros divertidos.\n\nHaz seguimiento de vacunas, visitas al vet y registra el horario de alimentación y actividad. ¡Todo al alcance para que cuidar a tu perro sea fácil y agradable!\n\n🐾 DOG.ME — amor, cuidado y amistad en una sola app. ¡Descárgala y únete a nuestra comunidad!",
      ka: "აპლიკაცია ძაღლებისა და მათი პატრონებისთვის, სადაც ყოველი შინაური ცხოველი ვარსკვლავი ხდება! 🌟\n\nგაუზიარეთ ყველას თქვენი ოთხფეხა მეგობრის ამბავი: ხასიათი, ჩვევები, საყვარელი მარშრუტები! დაამატეთ ფოტოები და იპოვეთ ახალი მეგობრები სეირნობებზე. DOG.ME აჩვენებს ახლომდებარე შინაურ ცხოველებს.\n\nადევნეთ თვალი აცრებს, ვეტერინარის ვიზიტებს და კვებისა და აქტივობის რეჟიმს. ყველაფერი ხელთ — შინაური ცხოველის მოვლა მარტივი და სასიამოვნო!\n\n🐾 DOG.ME — სიყვარული, ზრუნვა და მეგობრობა ერთ აპლიკაციაში!",
      fr: "L'app pour les chiens et leurs humains, où chaque animal devient une star ! 🌟\n\nPartagez l'histoire de votre ami à quatre pattes : caractère, habitudes, itinéraires préférés ! Ajoutez des photos et trouvez de nouveaux amis lors des balades. DOG.ME affiche les animaux à proximité et aide à organiser des rencontres.\n\nSuivez les vaccinations, les visites chez le vétérinaire et enregistrez les horaires d'alimentation et d'activité. Tout à portée de main pour que s'occuper de son chien soit simple et agréable !\n\n🐾 DOG.ME — amour, soin et amitié dans une seule app. Téléchargez et rejoignez notre communauté !",
      ar: "التطبيق للكلاب وأصحابها، حيث يصبح كل حيوان أليف نجماً! 🌟\n\nشارك قصة صديقك ذي الأربع أرجل: شخصيته، عاداته، مساراته المفضلة! أضف صوراً وابحث عن أصدقاء جدد في الجولات. DOG.ME يعرض الحيوانات القريبة منك ويساعد على تنظيم لقاءات ممتعة.\n\nتابع التطعيمات وزيارات البيطري وسجّل جداول التغذية والنشاط. كل شيء في متناول يدك لتكون رعاية كلبك سهلة وممتعة!\n\n🐾 DOG.ME — حب، عناية وصداقة في تطبيق واحد. حمّله والحق بمجتمعنا!",
      zh: "专为狗狗和它们的铲屎官打造，让每只宠物都成为明星！🌟\n\n分享你毛茸茸伙伴的故事：个性、习惯、最爱的遛狗路线！添加照片，在遛狗途中结交新朋友。DOG.ME 展示附近的宠物，帮助组织有趣的聚会。\n\n追踪疫苗接种、兽医就诊记录，记录喂食和运动日程。一切触手可及，让养狗变得轻松愉快！\n\n🐾 DOG.ME — 爱、关怀与友谊，尽在一款应用。下载加入我们的社区！",
      hi: "कुत्तों और उनके इंसानों के लिए ऐप, जहाँ हर पालतू जानवर बनता है स्टार! 🌟\n\nअपने चार पैरों वाले दोस्त की कहानी शेयर करें: उसका स्वभाव, आदतें, पसंदीदा रास्ते! फोटो जोड़ें और टहलने पर नए दोस्त खोजें। DOG.ME आस-पास के पेट्स दिखाता है और मज़ेदार मुलाकातें ऑर्गनाइज़ करने में मदद करता है।\n\nवैक्सीनेशन, वेट विज़िट ट्रैक करें और खाने-पीने व एक्टिविटी का शेड्यूल नोट करें। सब कुछ हाथ में — कुत्ते की देखभाल आसान और मज़ेदार!\n\n🐾 DOG.ME — प्यार, देखभाल और दोस्ती एक ऐप में। डाउनलोड करें और हमारी कम्युनिटी से जुड़ें!"
    },
    stores: ["appstore"],
    links: {
      appstore: "https://apps.apple.com/us/app/dog-me/id6742223423",
      googleplay: "",
    },
  },
  {
    id: "truth-or-dare",
    order: 3,
    name: "Truth or Dare",
    icon: "assets/icons/truth-or-dare.webp",
    description: {
      ru: "🔥 Добавь огонька вечеринке с нашей игрой «Truth or Dare»! Теперь с новыми категориями и захватывающими заданиями — скучно точно не будет!\n\nУникальные режимы — романтический для пар, острые задания, экстремальные испытания под любое настроение. Для любой тусовки — дома, в дороге или на отдыхе.\n\nМоментальный старт — никаких сложных настроек: вводи имена, выбирай режим и играй! Огромная база заданий — более 4000 вопросов и действий для любого уровня.\n\n🎉 Скачай и начни веселье прямо сейчас!",
      en: "🔥 Spice up the party with Truth or Dare! New categories and thrilling challenges — boredom is not an option.\n\nUnique modes — romantic for couples, spicy challenges, extreme dares for any mood. Perfect for any gathering — at home, on the road, or on vacation.\n\nInstant start — enter names, choose a mode, and play. Over 4000 questions and dares for every level.\n\n🎉 Download and start the fun right now!",
      es: "🔥 ¡Dale chispa a la fiesta con Verdad o Reto! Nuevas categorías y desafíos emocionantes — el aburrimiento está prohibido.\n\nModos únicos — romántico para parejas, retos picantes, desafíos extremos para cualquier ambiente. Para cualquier reunión — en casa, de viaje o de vacaciones.\n\nInicio instantáneo — introduce nombres, elige un modo y juega. Más de 4000 preguntas y retos para todos los niveles.\n\n🎉 ¡Descarga y empieza la diversión ahora!",
      ka: "🔥 გაუხდი წვეულებას სეირი ჭეშმარიტება ან გამოწვევა-თამაშით! ახალი კატეგორიები და მომხიბლავი დავალებები — მოსაწყენობა გამორიცხულია.\n\nუნიკალური რეჟიმები — რომანტიული წყვილებისთვის, მძაფრი დავალებები, ექსტრემალური გამოწვევები. ნებისმიერი კომპანიისთვის.\n\nმყისიერი დაწყება — შეიყვანე სახელები, აირჩიე რეჟიმი და ითამაშე. 4000-ზე მეტი კითხვა და დავალება.\n\n🎉 ჩამოტვირთე და გაახარე ახლავე!",
      fr: "🔥 Pimentez la soirée avec Action ou Vérité ! Nouvelles catégories et défis palpitants — l'ennui est interdit.\n\nModes uniques — romantique pour les couples, défis épicés, épreuves extrêmes pour toutes les ambiances. Idéal pour toute réunion — à la maison, en voyage ou en vacances.\n\nDémarrage instantané — entrez les prénoms, choisissez un mode et jouez. Plus de 4000 questions et défis pour tous les niveaux.\n\n🎉 Téléchargez et commencez à vous amuser maintenant !",
      ar: "🔥 أضف توابل للحفلة مع الحقيقة أو الجرأة! فئات جديدة وتحديات مثيرة — الملل ممنوع.\n\nأوضاع فريدة — رومانسي للأزواج، تحديات حارة، تجارب صعبة لكل مزاج. مثالي لأي تجمع — في البيت، في الطريق، أو في الإجازة.\n\nبداية فورية — أدخل الأسماء، اختر الوضع، والعب! أكثر من 4000 سؤال وتحدٍّ لكل المستويات.\n\n🎉 حمّله وابدأ المرح الآن!",
      zh: "🔥 用真心话大冒险让派对燃起来！全新分类和惊险挑战——无聊？不存在的。\n\n独特模式——浪漫情侣版、刺激挑战版、极限冒险版，适合各种氛围。无论在家、旅途中还是度假，随时随地都能玩。\n\n即开即玩——输入名字，选择模式，开始游戏。超过4000个问题和挑战，适合各个段位。\n\n🎉 立即下载，马上开始欢乐！",
      hi: "🔥 Truth or Dare से पार्टी में आग लगा दो! नई कैटेगरी और रोमांचक चैलेंज — बोरियत का कोई चांस नहीं।\n\nयूनीक मोड — कपल्स के लिए रोमांटिक, स्पाइसी चैलेंज, किसी भी मूड के लिए एक्सट्रीम। किसी भी गेट-टुगेदर के लिए परफेक्ट — घर पर, सफर में या वेकेशन पर।\n\nइंस्टेंट स्टार्ट — नाम डालो, मोड चुनो, खेलो। 4000+ सवाल और चैलेंज हर लेवल के लिए।\n\n🎉 अभी डाउनलोड करो और मज़ा शुरू करो!"
    },
    stores: ["appstore"],
    links: {
      appstore: "https://apps.apple.com/app/id6738742774",
      googleplay: "",
    },
  },
  {
    id: "vetbasic",
    order: 4,
    name: "VetBasic",
    icon: "assets/icons/vetbasic.webp",
    description: {
      ru: "Мобильное приложение для владельцев домашних животных и целая экосистема для врачей-ветеринаров и специализированных клиник!\n\nПриложение обеспечивает возможность ветеринарному врачу и владельцу в единой рабочей зоне собирать, интерпретировать и анализировать данные о здоровье питомца на основе физических и поведенческих параметров с целью отслеживания процесса лечения и его корректировки при необходимости.\n\nНа основе собранных данных AI-ассистент анализирует состояние животного и предоставляет развернутый клинический отчет владельцу и ветеринару. Приложение обеспечивает ветеринаров инструментом, сокращающим время на принятие решения и предоставляющим более точную картину состояния здоровья питомца.",
      en: "A mobile app for pet owners and a complete ecosystem for veterinarians and specialized clinics.\n\nThe app provides vets and owners with a unified workspace to collect, interpret, and analyze pet health data based on physical and behavioral parameters — for tracking and adjusting treatment as needed.\n\nBased on the collected data, an AI assistant analyzes the animal's condition and delivers a comprehensive clinical report to both the owner and the vet. The app equips veterinarians with a tool that reduces decision-making time and provides a more accurate picture of the pet's health.",
      es: "Una app móvil para dueños de mascotas y todo un ecosistema para veterinarios y clínicas especializadas.\n\nLa app proporciona a veterinarios y dueños un espacio de trabajo unificado para recopilar, interpretar y analizar datos de salud de la mascota basados en parámetros físicos y de comportamiento — para hacer seguimiento del tratamiento y ajustarlo cuando sea necesario.\n\nCon base en los datos recopilados, un asistente de IA analiza el estado del animal y entrega un informe clínico detallado tanto al dueño como al veterinario, reduciendo el tiempo de decisión y mejorando la precisión del diagnóstico.",
      ka: "მობილური აპლიკაცია შინაური ცხოველების პატრონებისთვის და მთლიანი ეკოსისტემა ვეტერინარებისა და სპეციალიზებული კლინიკებისთვის.\n\nაპლიკაცია ვეტერინარს და პატრონს ერთიანი სამუშაო სივრცით უზრუნველყოფს — ცხოველის ჯანმრთელობის მონაცემების შეგროვება, ინტერპრეტაცია და ანალიზი ფიზიკური და ქცევითი პარამეტრების საფუძველზე.\n\nAI ასისტენტი შეგროვებული მონაცემების საფუძველზე აანალიზებს ცხოველის მდგომარეობას და სრულ კლინიკურ ანგარიშს აწვდის პატრონს და ვეტერინარს. ინსტრუმენტი ამცირებს გადაწყვეტილების მიღების დროს და უფრო ზუსტ სურათს ქმნის.",
      fr: "Une app mobile pour les propriétaires d'animaux et tout un écosystème pour les vétérinaires et les cliniques spécialisées.\n\nL'app offre aux vétérinaires et aux propriétaires un espace de travail unifié pour collecter, interpréter et analyser les données de santé de l'animal à partir de paramètres physiques et comportementaux — pour suivre et ajuster le traitement.\n\nSur la base des données collectées, un assistant IA analyse l'état de l'animal et fournit un rapport clinique complet au propriétaire et au vétérinaire. L'outil réduit le temps de décision et donne une image plus précise de l'état de santé de l'animal.",
      ar: "تطبيق جوّال لأصحاب الحيوانات الأليفة، ونظام متكامل لأطباء البيطرة والعيادات المتخصصة.\n\nيوفر التطبيق للطبيب البيطري والمالك مساحة عمل موحدة لجمع بيانات صحة الحيوان الأليف وتفسيرها وتحليلها بناءً على المعايير الجسدية والسلوكية — لمتابعة العلاج وتعديله عند الحاجة.\n\nاستناداً إلى البيانات المجمّعة، يحلل مساعد الذكاء الاصطناعي حالة الحيوان ويقدم تقريراً سريرياً شاملاً لكلٍّ من المالك والطبيب البيطري، مما يقلل وقت اتخاذ القرار ويعطي صورة أدق عن صحة الحيوان.",
      zh: "一款面向宠物主人的移动应用，也是为兽医和专科诊所打造的完整生态系统。\n\n该应用为兽医和宠物主人提供统一的工作空间，基于身体和行为参数收集、解读和分析宠物健康数据——用于跟踪治疗进展并在必要时进行调整。\n\nAI 助手根据收集的数据分析宠物状况，并向主人和兽医提供详细的临床报告。该工具帮助兽医缩短决策时间，提供更准确的宠物健康状况评估。",
      hi: "पालतू जानवरों के मालिकों के लिए एक मोबाइल ऐप, और वेटेरिनेरियन और स्पेशलाइज़्ड क्लीनिक के लिए एक पूरा इकोसिस्टम।\n\nऐप वेट और मालिक दोनों को एक यूनिफाइड वर्कस्पेस देता है — शारीरिक और व्यवहारगत पैरामीटर के आधार पर पेट की हेल्थ डेटा कलेक्ट, इंटरप्रेट और एनालाइज़ करने के लिए, ताकि ट्रीटमेंट ट्रैक और एडजस्ट किया जा सके।\n\nकलेक्टेड डेटा के आधार पर AI असिस्टेंट जानवर की कंडीशन एनालाइज़ करता है और मालिक व वेट दोनों को एक कॉम्प्रिहेंसिव क्लिनिकल रिपोर्ट देता है। यह टूल डिसीज़न टाइम घटाता है और पेट की सेहत की ज़्यादा सटीक तस्वीर देता है।"
    },
    stores: ["appstore", "googleplay"],
    links: {
      appstore: "https://apps.apple.com/us/app/vet-basic/id6741678633",
      googleplay: "https://play.google.com/store/apps/details?id=com.mycompany.petscare",
    },
  },
  {
    id: "trivia",
    order: 5,
    name: "Trivia",
    icon: "assets/icons/trivia.webp",
    description: {
      ru: "Отправляйтесь в увлекательное путешествие с Trivia Quest: Knowledge Games — вашим идеальным приложением для викторин!\n\nПогружайтесь в более чем 100 уровней по 9 разнообразным категориям: Общие знания, География, История, Технологии, Наука, Еда и напитки, Животные, Развлечения, Спорт.\n\n2 типа игры: выберите правильный ответ из четырех вариантов или соединяйте пары — столицы и страны, животных и их еду.\n\nС сотнями вопросов для развлечения и обучения всегда есть что-то новое для открытия. Знания — это не только сила, но и увлекательный опыт!",
      en: "Embark on a fascinating journey with Trivia Quest: Knowledge Games — your perfect quiz app!\n\nDive into over 100 levels across 9 diverse categories: General Knowledge, Geography, History, Technology, Science, Food & Drinks, Animals, Entertainment, Sports.\n\n2 game types: pick the correct answer from four options, or match pairs — capitals and countries, animals and their food.\n\nWith hundreds of questions designed for fun and learning, there's always something new to discover. Knowledge is not just power — it's an exciting experience!",
      es: "¡Embárcate en un fascinante viaje con Trivia Quest: Knowledge Games — tu app de preguntas perfecta!\n\nSumérgete en más de 100 niveles en 9 categorías: Conocimiento General, Geografía, Historia, Tecnología, Ciencia, Comida y Bebidas, Animales, Entretenimiento, Deportes.\n\n2 tipos de juego: elige la respuesta correcta entre cuatro opciones, o une pares — capitales y países, animales y su comida.\n\nCon cientos de preguntas para la diversión y el aprendizaje, siempre hay algo nuevo. ¡El conocimiento no solo es poder — es una experiencia emocionante!",
      ka: "გაემგზავრე მომხიბლავ მოგზაურობაში Trivia Quest: Knowledge Games-თან ერთად!\n\nჩაეფლე 100-ზე მეტ დონეში 9 კატეგორიაში: ზოგადი ცოდნა, გეოგრაფია, ისტორია, ტექნოლოგია, მეცნიერება, საკვები და სასმელი, ცხოველები, გართობა, სპორტი.\n\n2 სახის თამაში: ოთხი ვარიანტიდან სწორი პასუხის არჩევა, ან წყვილების შეერთება — დედაქალაქები და ქვეყნები, ცხოველები და საკვები.\n\nასობით კითხვა სახალისო სწავლისთვის. ცოდნა არა მხოლოდ ძალაა — ეს მომხიბლავი გამოცდილებაა!",
      fr: "Embarquez pour un voyage fascinant avec Trivia Quest: Knowledge Games — l'app de quiz parfaite !\n\nPlongez dans plus de 100 niveaux répartis en 9 catégories : Culture générale, Géographie, Histoire, Technologie, Science, Nourriture & Boissons, Animaux, Divertissement, Sports.\n\n2 types de jeu : choisissez la bonne réponse parmi quatre options, ou associez des paires — capitales et pays, animaux et leur nourriture.\n\nDes centaines de questions pour s'amuser et apprendre — il y a toujours quelque chose de nouveau à découvrir. Le savoir, c'est non seulement le pouvoir, mais aussi une expérience passionnante !",
      ar: "انطلق في رحلة شيّقة مع Trivia Quest: Knowledge Games — تطبيق المسابقات الثقافية المثالي!\n\nاستكشف أكثر من 100 مستوى في 9 فئات متنوعة: المعرفة العامة، الجغرافيا، التاريخ، التكنولوجيا، العلوم، الطعام والمشروبات، الحيوانات، الترفيه، الرياضة.\n\nنوعان من الألعاب: اختر الإجابة الصحيحة من أربعة خيارات، أو وصِّل الأزواج — العواصم والدول، الحيوانات وأغذيتها.\n\nمئات الأسئلة للترفيه والتعلم — هناك دائماً شيء جديد لاكتشافه. المعرفة ليست قوة فحسب — بل تجربة مثيرة!",
      zh: "踏上一段引人入胜的知识之旅 — Trivia Quest: Knowledge Games，您的完美益智问答应用！\n\n挑战超过100关，横跨9大类别：常识、地理、历史、科技、科学、食物与饮料、动物、娱乐、体育。\n\n两种游戏模式：从四个选项中选出正确答案，或配对连线——首都与国家、动物与食物。\n\n数百道题目，寓教于乐，总有新知识等你发现。知识不只是力量——更是一段精彩的体验！",
      hi: "Trivia Quest: Knowledge Games के साथ एक रोमांचक सफर पर निकलें — आपका परफेक्ट क्विज़ ऐप!\n\n9 अलग-अलग कैटेगरी में 100+ लेवल एक्सप्लोर करें: जनरल नॉलेज, जियोग्राफी, हिस्ट्री, टेक्नोलॉजी, साइंस, फूड & ड्रिंक्स, एनिमल्स, एंटरटेनमेंट, स्पोर्ट्स।\n\n2 तरह के गेम: चार ऑप्शंस में से सही जवाब चुनें, या पेयर मैच करें — राजधानियां और देश, जानवर और उनका खाना।\n\nसैकड़ों सवाल, मज़े के साथ सीखने का मौका — हमेशा कुछ नया खोजने को मिलेगा। नॉलेज सिर्फ ताकत नहीं — एक रोमांचक एक्सपीरियंस है!"
    },
    stores: ["appstore"],
    links: {
      appstore: "https://apps.apple.com/us/app/trivia-quest-knowledge-world/id6743796541",
      googleplay: "",
    },
  },
  {
    id: "would-you-rather",
    order: 6,
    name: "Would You Rather",
    icon: "assets/icons/would-you-rather.webp",
    description: {
      ru: "Сыграйте в «Would You Rather!»\n\nВеселые вопросы и два варианта ответа. Идеально подходит для друзей, пар и вечеринок. Смейтесь и общайтесь вместе!\n\nМы специализируемся на сценариях «это или то», которые идеально подходят для создания незабываемых моментов в компании друзей, со своей половинкой или в любой другой группе игроков.\n\nГотовы бросить вызов своему разуму и оторваться по полной? Добро пожаловать в «Would You Rather Games» — ультимативное приложение для всех любителей интересных и захватывающих вопросов.",
      en: "Play 'Would You Rather!'\n\nFun questions and two choices. Perfect for friends, couples, and parties. Laugh and connect together!\n\nWe specialize in 'this or that' scenarios perfectly suited for creating unforgettable moments — with friends, your partner, or any group of players.\n\nReady to challenge your mind and have a blast? Welcome to Would You Rather Games — the ultimate app for fans of interesting and thrilling questions.",
      es: "¡Juega a '¿Preferiría...?'\n\nPreguntas divertidas y dos opciones. Perfecto para amigos, parejas y fiestas. ¡Ríete y conéctate juntos!\n\nNos especializamos en escenarios 'esto o aquello' perfectamente diseñados para crear momentos inolvidables — con amigos, tu pareja o cualquier grupo de jugadores.\n\n¿Listo para desafiar tu mente? Bienvenido a Would You Rather Games — la app definitiva para los fanáticos de las preguntas emocionantes.",
      ka: "ითამაშე 'Would You Rather!'\n\nსახალისო კითხვები და ორი არჩევანი. სრულყოფილია მეგობრებისთვის, წყვილებისთვის და წვეულებებისთვის.\n\nჩვენ სპეციალიზებულები ვართ 'ეს თუ ის' სცენარებზე, რომლებიც შექმნილია დაუვიწყარი მომენტების შესაქმნელად — მეგობრებთან, პარტნიორთან ან ნებისმიერ ჯგუფში.\n\nმზად ხარ გამოსცადო შენი გონება? კეთილი იყოს შენი მობრძანება — ყველაზე სახალისო შეკითხვების აპლიკაციაში!",
      fr: "Jouez à « Would You Rather ! »\n\nDes questions amusantes et deux choix. Parfait pour les amis, les couples et les soirées. Riez et connectez-vous ensemble !\n\nNous nous spécialisons dans les scénarios « ceci ou cela » parfaitement conçus pour créer des moments inoubliables — entre amis, en couple ou dans n'importe quel groupe de joueurs.\n\nPrêt à défier votre esprit et à vous éclater ? Bienvenue dans Would You Rather Games — l'app ultime pour tous les fans de questions captivantes et palpitantes.",
      ar: "العب «Would You Rather!»\n\nأسئلة ممتعة وخياران. مثالي للأصدقاء والأزواج والحفلات. اضحك وتواصل مع الآخرين!\n\nنتخصص في سيناريوهات «هذا أم ذاك» المصممة لخلق لحظات لا تُنسى — مع الأصدقاء، شريك الحياة، أو أي مجموعة من اللاعبين.\n\nهل أنت مستعد لتحدي عقلك والاستمتاع بوقتك؟ مرحباً بك في Would You Rather Games — التطبيق الأمثل لعشاق الأسئلة الشيّقة والمثيرة.",
      zh: "来玩「二选一挑战！」\n\n有趣的问题，两个选择，适合朋友、情侣和派对。一起欢笑，加深连结！\n\n我们专注于「这个还是那个」的场景设计，完美适合与朋友、伴侣或任何玩家群体共同创造难忘的时刻。\n\n准备好挑战自己、尽情放松？欢迎来到 Would You Rather Games — 专为喜爱有趣刺激问题的玩家打造的终极应用。",
      hi: "'Would You Rather!' खेलो\n\nमज़ेदार सवाल और दो विकल्प। दोस्तों, कपल्स और पार्टी के लिए परफेक्ट। साथ में हंसो और जुड़ो!\n\nहम «ये या वो» वाले सीनेरियो में माहिर हैं — जो दोस्तों के साथ, पार्टनर के साथ या किसी भी ग्रुप में अनफॉर्गेटेबल मोमेंट्स बनाने के लिए बने हैं।\n\nअपने दिमाग को चुनौती देने और मस्ती करने के लिए तैयार हो? Would You Rather Games में आपका स्वागत है — दिलचस्प और रोमांचक सवालों के शौकीनों के लिए अल्टीमेट ऐप।"
    },
    stores: ["appstore"],
    links: {
      appstore: "https://apps.apple.com/lt/app/would-you-rather-dirty-games/id6758032639",
      googleplay: "",
    },
  },
];
