/* ==========================================================================
   SkillUp Academy | Shared Multi-Page Application Controller
   ========================================================================== */

const STORAGE_KEYS = {
    USERS: 'skillup_users_v1',
    SESSION: 'skillup_session_v1',
    GUEST_STATE: 'skillup_guest_state_v1',
    LANG: 'skillup_lang',
    THEME: 'skillup_theme',
    PANEL: 'skillup_panel',
    MOTION: 'skillup_motion'
};

// ---------------------------------------------------------------------------
// WHERE REGISTRATION REQUESTS GO
// Leave the endpoints empty and the form opens the visitor's email app with the
// request pre-filled (sent to ADMISSIONS_EMAIL). To collect requests
// automatically, create a free form (e.g. at formspree.io) and paste its URL.
// ---------------------------------------------------------------------------
const CONFIG = {
    ADMISSIONS_EMAIL: 'admissions@skillupacademy.et',
    ENROLL_ENDPOINT: '',
    NEWSLETTER_ENDPOINT: '',
    CONTACT_ENDPOINT: ''
};

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function safeGet(key) { try { return localStorage.getItem(key); } catch { return null; } }
function safeSet(key, value) { try { localStorage.setItem(key, value); } catch { /* storage blocked */ } }
function safeRemove(key) { try { localStorage.removeItem(key); } catch { /* storage blocked */ } }

// 1. CURATED YOUTUBE COURSES DATABASE
const COURSES_DATA = [
    {
        id: 'web-fundamentals',
        category: 'dev',
        badge: 'Web Development',
        duration: '8 Weeks',
        title: 'Full-Stack Web Fundamentals',
        description: 'Build responsive websites from scratch using semantic HTML5, modern CSS3, Flexbox, Grid, and JavaScript ES6+.',
        fee: '3,500 ETB',
        instructor: 'SuperSimpleDev (Full Course)',
        youtubeId: 'G3e-cpL7ofc',
        youtubeUrl: 'https://www.youtube.com/watch?v=G3e-cpL7ofc',
        keywords: 'web development frontend html css javascript tailwind git'
    },
    {
        id: 'figma-ui-ux',
        category: 'design',
        badge: 'UI/UX Design',
        duration: '6 Weeks',
        title: 'Mastering Figma & UI/UX',
        description: 'Master wireframing, auto-layout, design systems, typography, and interactive mobile/web prototypes in Figma.',
        fee: '3,000 ETB',
        instructor: 'Figma Official & AJ&Smart',
        youtubeId: 'FTFaQWZBqQ8',
        youtubeUrl: 'https://www.youtube.com/watch?v=FTFaQWZBqQ8',
        keywords: 'ui ux design figma user research prototype wireframe'
    },
    {
        id: 'digital-marketing',
        category: 'marketing',
        badge: 'Digital Marketing',
        duration: '4 Weeks',
        title: 'Digital Growth & Performance Ads',
        description: 'Learn SEO fundamentals, keyword strategy, Meta Ads, content funnels, and Google Analytics growth tracking.',
        fee: '2,500 ETB',
        instructor: 'Ahrefs Academy',
        youtubeId: 'xsVTqzratPs',
        youtubeUrl: 'https://www.youtube.com/watch?v=xsVTqzratPs',
        keywords: 'digital marketing seo social media meta ads google analytics'
    },
    {
        id: 'python-ai',
        category: 'data',
        badge: 'Data & AI',
        duration: '8 Weeks',
        title: 'Python & Applied AI Bootcamp',
        description: 'Write clean Python code, automate workflows, work with APIs, and build foundational machine learning scripts.',
        fee: '4,000 ETB',
        instructor: 'freeCodeCamp.org',
        youtubeId: 'rfscVS0vtbw',
        youtubeUrl: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
        keywords: 'python ai artificial intelligence programming automation backend'
    },
    {
        id: 'data-analytics',
        category: 'data',
        badge: 'Data Analytics',
        duration: '6 Weeks',
        title: 'Data Analytics & SQL Mastery',
        description: 'Analyze real business datasets using SQL queries, Excel dashboards, and interactive data visualization.',
        fee: '3,200 ETB',
        instructor: 'Alex The Analyst',
        youtubeId: 'HXV3zeQKqGY',
        youtubeUrl: 'https://www.youtube.com/watch?v=HXV3zeQKqGY',
        keywords: 'data analytics sql database excel powerbi business intelligence'
    },
    {
        id: 'react-frontend',
        category: 'dev',
        badge: 'Frontend Pro',
        duration: '6 Weeks',
        title: 'React & Modern Frontend Pro',
        description: 'Build fast single-page web applications with React components, hooks, state management, and REST APIs.',
        fee: '3,800 ETB',
        instructor: 'Bro Code',
        youtubeId: 'CgkZ7MvWUAA',
        youtubeUrl: 'https://www.youtube.com/watch?v=CgkZ7MvWUAA',
        keywords: 'react javascript frontend spa web app hooks'
    }
];

// 2. 10-LANGUAGE TRANSLATION DICTIONARY (TITLE CASE LABELS)
const TRANSLATIONS = {
    en: {
        nav_contact: "Contact", nav_reviews: "Reviews", rev_tag: "Scholar Voices", rev_title: "What Our Students Say", feat_tag: "Featured Programs", feat_title: "Start Your Next Skill",
        nav_home: "Home", nav_about: "About Us", nav_courses: "Courses", nav_dashboard: "Dashboard", nav_motivation: "Motivation", nav_matrix: "Roadmap",
        btn_login: "Sign In", btn_register: "Register Now", hero_badge: "Ethiopia's Premier Digital Academy",
        hero_title_1: "Unlock Future", hero_title_2: "Digital Excellence", hero_title_3: "With Real Expertise",
        hero_sub: "SkillUp Academy delivers high-tier digital bootcamps with dedicated course pages, personal learning dashboards, and completion certificates.",
        btn_explore: "Explore Bootcamp Tracks", stat_1: "Graduated Tech Scholars", stat_2: "Career Placement", stat_3: "Project-Based Learning", stat_4: "Specialized Bootcamps",
        about_tag: "About SkillUp Academy", about_title: "Engineering Next-Gen Talent",
        mission_title: "Mission", mission_desc: "To provide accessible, localized, and practical digital education that prepares Ethiopian youth for the modern global technology workforce.",
        vision_title: "Vision", vision_desc: "To become East Africa's leading center for innovative software engineering, creative design, and digital entrepreneurship.",
        values_title: "Core Values", values_desc: "Practical Excellence, Mentorship, Integrity, Lifelong Innovation, and Inclusive Growth.",
        courses_tag: "Academic Bootcamps & Video Labs", courses_title: "Explore Our Intensive Tracks",
        courses_sub: "Watch full YouTube starter lessons here, save courses to your Dashboard, mark completion, and generate your certificate.",
        dash_tag: "Personalized Learning Workspace", dash_title: "Student Learning Dashboard",
        speaker_tag: "Inspiration & Mindset", speaker_title: "Motivational Speaker Showcase",
        matrix_tag: "Project Scope & Roadmap", matrix_title: "Feature Implementation Matrix"
    },
    am: {
        nav_contact: "ያግኙን", nav_reviews: "አስተያየቶች", rev_tag: "የተማሪዎች ድምጽ", rev_title: "ተማሪዎቻችን ምን ይላሉ", feat_tag: "ተመራጭ ሥልጠናዎች", feat_title: "ቀጣዩን ክህሎት ይጀምሩ",
        nav_home: "ዋና ገጽ", nav_about: "ስለ እኛ", nav_courses: "ሥልጠናዎች", nav_dashboard: "ዳሽቦርድ", nav_motivation: "ተነሳሽነት", nav_matrix: "የፕሮጀክት ዕቅድ",
        btn_login: "ግቡ", btn_register: "አሁኑኑ ይመዝገቡ", hero_badge: "የኢትዮጵያ ቀዳሚ የዲጂታል አካዳሚ",
        hero_title_1: "የወደፊቱን", hero_title_2: "የዲጂታል ክህሎት", hero_title_3: "በተግባር ይማሩ",
        hero_sub: "ስኪልአፕ አካዳሚ በዩቲዩብ ቪዲዮ ትምህርቶች፣ በተማሪ ዳሽቦርድ እና በሰርተፊኬት የተደገፈ ዘመናዊ ሥልጠና ይሰጣል።",
        btn_explore: "ሥልጠናዎችን ይመልከቱ", stat_1: "የተመረቁ ተማሪዎች", stat_2: "የሥራ ዕድል ስኬት", stat_3: "ተግባራዊ ፕሮጀክቶች", stat_4: "የሥልጠና ዘርፎች",
        about_tag: "ስለ ስኪልአፕ አካዳሚ", about_title: "የነገ የቴክኖሎጂ ባለሙያዎችን ማፍራት",
        mission_title: "ተልዕኮ", mission_desc: "ለኢትዮጵያውያን ወጣቶች ተመጣጣኝ እና ተግባራዊ የዲጂታል ትምህርት ማቅረብ።",
        vision_title: "ራዕይ", vision_desc: "በምሥራቅ አፍሪካ ቀዳሚ የሶፍትዌር ምህንድስና እና ዲጂታል ፈጠራ ማዕከል መሆን።",
        values_title: "እሴቶች", values_desc: "ተግባራዊ ጥራት፣ አጋርነት፣ ታማኝነት እና ቀጣይነት ያለው ፈጠራ።",
        courses_tag: "የሥልጠና ፕሮግራሞች", courses_title: "የሥልጠና ዘርፎቻችንን ይመርምሩ",
        courses_sub: "ኮርሶችን ያስቀምጡ፣ የዩቲዩብ ትምህርቶችን ይከታተሉ፣ ሲጨርሱ ሰርተፊኬት ያውጡ።",
        dash_tag: "የተማሪ መማሪያ ማዕከል", dash_title: "የተማሪ መማሪያ ዳሽቦርድ",
        speaker_tag: "ተነሳሽነት እና አስተሳሰብ", speaker_title: "የአነቃቂ ንግግር ማዕከል",
        matrix_tag: "የፕሮጀክት ዕቅድ", matrix_title: "የባህሪያት አፈጻጸም ሰንጠረዥ"
    },
    om: {
        nav_contact: "Nu Qunnamaa", nav_reviews: "Yaada", rev_tag: "Sagalee Barattootaa", rev_title: "Barattoonni Keenya Maal Jedhu", feat_tag: "Sagantaawwan Filatamoo", feat_title: "Ogummaa Itti Aanu Jalqabi",
        nav_home: "Fuula Duraa", nav_about: "Waa'ee Keenya", nav_courses: "Koorsiiwwan", nav_dashboard: "Daashboordii", nav_motivation: "Kaka'umsa", nav_matrix: "Karoora",
        btn_login: "Seeni", btn_register: "Amma Galmaa'i", hero_badge: "Akkaadaamii Dijitaalaa Itoophiyaa",
        hero_title_1: "Dandeettii Dijitaalaa", hero_title_2: "Egeree Kee", hero_title_3: "Gochaan Baradhu",
        hero_sub: "SkillUp Academy leenjii YouTube, daashboordii barataa fi waraqaa ragaa waliin kenna.",
        btn_explore: "Koorsiiwwan Ilaali", stat_1: "Barattoota Eebbifaman", stat_2: "Carraa Hojii", stat_3: "Pirojektii Qabatamaa", stat_4: "Dameewwan Leenjii",
        about_tag: "Waa'ee SkillUp Academy", about_title: "Ogeeyyii Dhaloota Itti Aanu Uumuu",
        mission_title: "Ergama", mission_desc: "Dargaggootaaf barnoota dijitaalaa qabatamaa fi dhaqqabamaa ta'e kennuu.",
        vision_title: "Mul'ata", vision_desc: "Baha Afrikaatti giddugala kalaqaa fi injinariingii sooftiweerii adda duree ta'uu.",
        values_title: "Duudhaalee", values_desc: "Qulqullina Gochaa, Amanamummaa, Kalaqaa fi Guddina Waloo.",
        courses_tag: "Koorsiiwwan Viidiyoo", courses_title: "Leenjiiwwan Keenya Qoradhu",
        courses_sub: "Koorsiiwwan daashboordii keessatti ol kaafadhu, baradhu, waraqaa ragaa fudhadhu.",
        dash_tag: "Iddoo Barnoota Dhuunfaa", dash_title: "Daashboordii Barataa",
        speaker_tag: "Kaka'umsaafi Ilaalcha", speaker_title: "Waltajjii Dubbii Kaka'umsaa",
        matrix_tag: "Karoora Pirojektii", matrix_title: "Gabatee Raawwii Hojii"
    },
    ti: {
        nav_contact: "ርከቡና", nav_reviews: "ርእይቶታት", rev_tag: "ድምጺ ተመሃረባት", rev_title: "ተመሃረባትና እንታይ ይብሉ", feat_tag: "ዝተመርጹ መደባት", feat_title: "ዝቕጽል ክእለት ጀምር",
        nav_home: "ቀንዲ ገጽ", nav_about: "ብዛዕባና", nav_courses: "ስልጠናታት", nav_dashboard: "ዳሽቦርድ", nav_motivation: "ተበግሶ", nav_matrix: "መደብ",
        btn_login: "እተው", btn_register: "ሕጂ ተመዝገቡ", hero_badge: "ቀዳማይ ዲጂታል ኣካዳሚ ኢትዮጵያ",
        hero_title_1: "ናይ መጻኢ", hero_title_2: "ዲጂታል ክእለት", hero_title_3: "ብተግባር ተማሃሩ",
        hero_sub: "ስኪልኣፕ ኣካዳሚ ብቪድዮታት ዩትዩብ፣ ዳሽቦርድ ተምሃራይን ሰርቲፊኬትን ዝተሰነየ ስልጠና ይህብ።",
        btn_explore: "ስልጠናታት ርኣዩ", stat_1: "ዝተመረቑ ተማሃሮ", stat_2: "ዕድል ስራሕ", stat_3: "ተግባራዊ ፕሮጀክታት", stat_4: "ዓውድታት ስልጠና",
        about_tag: "ብዛዕባ ስኪልኣፕ ኣካዳሚ", about_title: "ናይ ጽባሕ ክኢላታት ምፍራይ",
        mission_title: "ልኡኽ", mission_desc: "ንመናእሰይ ተበጻሕን ተግባራውን ዲጂታል ትምህርቲ ምቕራብ።",
        vision_title: "ራእይ", vision_desc: "ኣብ ምብራቕ ኣፍሪቃ ቀዳማይ ማእከል ቴክኖሎጂ ምዃን።",
        values_title: "ክብርታት", values_desc: "ተግባራዊ ጽሬት፣ ሓልዮት፣ ተኣማንነትን ምህዞን።",
        courses_tag: "መደባት ስልጠና", courses_title: "ስልጠናታትና መርምሩ",
        courses_sub: "ኮርሳት ኣቐምጡ፣ ተኸታተሉ፣ ምስ ወዳእኩም ሰርቲፊኬት ውሰዱ።",
        dash_tag: "ናይ ተምሃራይ ቦታ", dash_title: "ዳሽቦርድ ተምሃራይ",
        speaker_tag: "ተበግሶን ኣተሓሳስባን", speaker_title: "መድረኽ ኣነቓቓሒ ዘረባ",
        matrix_tag: "መደብ ፕሮጀክት", matrix_title: "ሰንጠረዥ ኣፈጻጽማ"
    },
    so: {
        nav_contact: "Nala Soo Xiriir", nav_reviews: "Faallooyin", rev_tag: "Codka Ardayda", rev_title: "Maxay Ardaydeennu Yidhaahdaan", feat_tag: "Barnaamijyo Gaar ah", feat_title: "Bilow Xirfaddaada Xigta",
        nav_home: "Bogga Hore", nav_about: "Nagu Saabsan", nav_courses: "Koorsooyinka", nav_dashboard: "Dashboard", nav_motivation: "Dhiirigelin", nav_matrix: "Qorshaha",
        btn_login: "Soo Gal", btn_register: "Isdiiwaangeli", hero_badge: "Akadeemiyada Dijitaalka ee Itoobiya",
        hero_title_1: "Fur Xirfadaha", hero_title_2: "Dijitaalka Mustaqbalka", hero_title_3: "Khibrad Dhab Ah",
        hero_sub: "SkillUp Academy waxay bixisaa koorsooyin YouTube ah, dashboard arday, iyo shahaadooyin dhammaystir.",
        btn_explore: "Daalaco Koorsooyinka", stat_1: "Arday Qalinjabisay", stat_2: "Shaqo Helid", stat_3: "Mashaariic Dhab Ah", stat_4: "Koorsooyin Gaar Ah",
        about_tag: "Ku Saabsan SkillUp", about_title: "Dhisidda Xirfadlayaasha Mustaqbalka",
        mission_title: "Hadafka", mission_desc: "In dhalinyarada la siiyo waxbarasho dijitaal ah oo wax ku ool ah.",
        vision_title: "Aragtida", vision_desc: "Inaan noqono xarunta ugu horreysa ee tiknoolajiyada Bariga Afrika.",
        values_title: "Qiyamka", values_desc: "Tayada Shaqada, Daacadnimo, Hal-abuur iyo Horumar.",
        courses_tag: "Koorsooyinka & Muuqaallada", courses_title: "Sahami Koorsooyinkayaga",
        courses_sub: "Keydi koorsooyinka, dhammaystir casharrada, oo hel shahaadadaada.",
        dash_tag: "Goobta Waxbarashada", dash_title: "Dashboard-ka Ardayga",
        speaker_tag: "Dhiirigelin & Fikir", speaker_title: "Bandhigga Hadalka Dhiirrigelinta",
        matrix_tag: "Qorshaha Mashruuca", matrix_title: "Shaxda Hirgelinta"
    },
    fr: {
        nav_contact: "Contact", nav_reviews: "Avis", rev_tag: "Voix des étudiants", rev_title: "Ce que disent nos étudiants", feat_tag: "Programmes à la une", feat_title: "Lancez votre prochaine compétence",
        nav_home: "Accueil", nav_about: "À Propos", nav_courses: "Cours", nav_dashboard: "Tableau de Bord", nav_motivation: "Motivation", nav_matrix: "Feuille de Route",
        btn_login: "Connexion", btn_register: "S'inscrire", hero_badge: "Académie Numérique d'Excellence",
        hero_title_1: "Libérez Votre", hero_title_2: "Excellence Numérique", hero_title_3: "Par la Pratique",
        hero_sub: "SkillUp Academy propose des cours vidéo YouTube, un tableau de bord étudiant et des certificats de réussite.",
        btn_explore: "Explorer les Cours", stat_1: "Diplômés Tech", stat_2: "Insertion Pro", stat_3: "Apprentissage Pratique", stat_4: "Bootcamps Spécialisés",
        about_tag: "À Propos de SkillUp", about_title: "Former les Talents de Demain",
        mission_title: "Mission", mission_desc: "Offrir une éducation numérique pratique et accessible pour préparer la jeunesse aux métiers de la tech.",
        vision_title: "Vision", vision_desc: "Devenir le centre de référence en ingénierie logicielle et design en Afrique de l'Est.",
        values_title: "Valeurs", values_desc: "Excellence Pratique, Mentorat, Intégrité et Innovation.",
        courses_tag: "Bootcamps & Vidéos", courses_title: "Nos Parcours Intensifs",
        courses_sub: "Sauvegardez vos cours, suivez les vidéos YouTube et obtenez votre certificat.",
        dash_tag: "Espace Personnel", dash_title: "Tableau de Bord Étudiant",
        speaker_tag: "Inspiration & État d'Esprit", speaker_title: "Conférence Motivationnelle",
        matrix_tag: "Portée du Projet", matrix_title: "Matrice d'Implémentation"
    },
    ar: {
        nav_contact: "اتصل بنا", nav_reviews: "آراء الطلاب", rev_tag: "أصوات الطلاب", rev_title: "ماذا يقول طلابنا", feat_tag: "برامج مميزة", feat_title: "ابدأ مهارتك التالية",
        nav_home: "الرئيسية", nav_about: "من نحن", nav_courses: "الدورات", nav_dashboard: "لوحة التحكم", nav_motivation: "التحفيز", nav_matrix: "خارطة الطريق",
        btn_login: "تسجيل الدخول", btn_register: "سجل الآن", hero_badge: "الأكاديمية الرقمية الرائدة في إثيوبيا",
        hero_title_1: "اكتشف مستقبل", hero_title_2: "التميز الرقمي", hero_title_3: "بخبرة حقيقية",
        hero_sub: "تقدم أكاديمية SkillUp دروس يوتيوب مختارة ولوحة تحكم للطالب وشهادات إتمام.",
        btn_explore: "استكشف المسارات", stat_1: "خريج تقني", stat_2: "نسبة التوظيف", stat_3: "تعلم قائم على المشاريع", stat_4: "معسكرات متخصصة",
        about_tag: "عن أكاديمية SkillUp", about_title: "بناء مواهب الجيل القادم",
        mission_title: "الرسالة", mission_desc: "توفير تعليم رقمي عملي وميسر يجهز الشباب لسوق العمل التقني العالمي.",
        vision_title: "الرؤية", vision_desc: "أن نصبح المركز الرائد في شرق أفريقيا لهندسة البرمجيات والتصميم وريادة الأعمال.",
        values_title: "القيم الأساسية", values_desc: "التميز العملي، الإرشاد، النزاهة، والابتكار المستمر.",
        courses_tag: "المعسكرات التدريبية", courses_title: "استكشف مساراتنا المكثفة",
        courses_sub: "احفظ الدورات في لوحة التحكم، أكمل الدروس، واحصل على شهادتك.",
        dash_tag: "مساحة التعلم الشخصية", dash_title: "لوحة تحكم الطالب",
        speaker_tag: "الإلهام والعقلية", speaker_title: "منصة المتحدثين الملهمين",
        matrix_tag: "نطاق المشروع", matrix_title: "مصفوفة تنفيذ الميزات"
    },
    es: {
        nav_contact: "Contacto", nav_reviews: "Opiniones", rev_tag: "Voces de estudiantes", rev_title: "Lo que dicen nuestros estudiantes", feat_tag: "Programas destacados", feat_title: "Empieza tu próxima habilidad",
        nav_home: "Inicio", nav_about: "Nosotros", nav_courses: "Cursos", nav_dashboard: "Panel", nav_motivation: "Motivación", nav_matrix: "Hoja de Ruta",
        btn_login: "Ingresar", btn_register: "Regístrate", hero_badge: "Academia Digital Líder en Etiopía",
        hero_title_1: "Desbloquea la", hero_title_2: "Excelencia Digital", hero_title_3: "Con Experiencia Real",
        hero_sub: "SkillUp Academy ofrece cursos en YouTube, panel estudiantil para guardar cursos y certificados.",
        btn_explore: "Explorar Cursos", stat_1: "Graduados Tech", stat_2: "Empleabilidad", stat_3: "Aprendizaje Práctico", stat_4: "Bootcamps Activos",
        about_tag: "Sobre SkillUp Academy", about_title: "Formando el Talento del Futuro",
        mission_title: "Misión", mission_desc: "Brindar educación digital práctica y accesible para preparar a los jóvenes para la industria global.",
        vision_title: "Visión", vision_desc: "Ser el centro líder de ingeniería de software y diseño en África Oriental.",
        values_title: "Valores", values_desc: "Excelencia Práctica, Mentoría, Integridad e Innovación.",
        courses_tag: "Bootcamps y Videos", courses_title: "Nuestras Rutas Intensivas",
        courses_sub: "Guarda cursos en tu panel, completa las lecciones y genera tu certificado.",
        dash_tag: "Espacio de Aprendizaje", dash_title: "Panel del Estudiante",
        speaker_tag: "Inspiración y Mentalidad", speaker_title: "Oradores Motivacionales",
        matrix_tag: "Alcance del Proyecto", matrix_title: "Matriz de Implementación"
    },
    sw: {
        nav_contact: "Wasiliana", nav_reviews: "Maoni", rev_tag: "Sauti za Wanafunzi", rev_title: "Wanafunzi Wetu Wanasemaje", feat_tag: "Programu Mashuhuri", feat_title: "Anza Ujuzi Wako Ujao",
        nav_home: "Nyumbani", nav_about: "Kuhusu Sisi", nav_courses: "Kozi", nav_dashboard: "Dashibodi", nav_motivation: "Hamasa", nav_matrix: "Mpango",
        btn_login: "Ingia", btn_register: "Jisajili Sasa", hero_badge: "Chuo Kikuu cha Ujuzi wa Kidijitali",
        hero_title_1: "Fungua Ubora", hero_title_2: "Wa Kidijitali", hero_title_3: "Kwa Uzoefu Halisi",
        hero_sub: "SkillUp Academy inatoa video za YouTube, dashibodi ya kuhifadhi kozi, na vyeti vya uhitimu.",
        btn_explore: "Chunguza Kozi", stat_1: "Wahitimu wa Teknolojia", stat_2: "Nafasi za Kazi", stat_3: "Mafunzo ya Miradi", stat_4: "Kozi Maalum",
        about_tag: "Kuhusu SkillUp Academy", about_title: "Kujenga Vipaji vya Kizazi Kijacho",
        mission_title: "Dhamira", mission_desc: "Kutoa elimu ya kidijitali inayopatikana kwa urahisi na ya vitendo kwa vijana.",
        vision_title: "Maono", vision_desc: "Kuwa kituo kinachoongoza Afrika Mashariki kwa uhandisi wa programu na ubunifu.",
        values_title: "Maadili", values_desc: "Ubora wa Vitendo, Ushauri, Uadilifu na Ubunifu.",
        courses_tag: "Mafunzo & Video", courses_title: "Gundua Kozi Zetu",
        courses_sub: "Hifadhi kozi kwenye dashibodi, maliza somo, na upate cheti chako.",
        dash_tag: "Eneo la Kujifunzia", dash_title: "Dashibodi ya Mwanafunzi",
        speaker_tag: "Hamasa na Mtazamo", speaker_title: "Jukwaa la Wazungumzaji",
        matrix_tag: "Wigo wa Mradi", matrix_title: "Jedwali la Utekelezaji"
    },
    zh: {
        nav_contact: "联系我们", nav_reviews: "学员评价", rev_tag: "学员心声", rev_title: "学员怎么说", feat_tag: "精选课程", feat_title: "开启你的下一项技能",
        nav_home: "首页", nav_about: "关于我们", nav_courses: "精品课程", nav_dashboard: "学习中心", nav_motivation: "励志演讲", nav_matrix: "项目路线图",
        btn_login: "登录", btn_register: "立即报名", hero_badge: "埃塞俄比亚顶尖数字技能学院",
        hero_title_1: "开启未来", hero_title_2: "数字卓越之路", hero_title_3: "掌握实战技能",
        hero_sub: "SkillUp 学院提供 YouTube 视频课程、个人学习看板与结业证书。",
        btn_explore: "探索训练营课程", stat_1: "毕业技术学员", stat_2: "就业成功率", stat_3: "实战项目驱动", stat_4: "核心专业方向",
        about_tag: "关于 SkillUp 学院", about_title: "培养下一代科技人才",
        mission_title: "学院使命", mission_desc: "为青年提供实用、普惠的数字技能教育，助力接轨全球科技职场。",
        vision_title: "学院愿景", vision_desc: "成为东非领先的软件工程、创意设计与数字创业创新中心。",
        values_title: "核心价值观", values_desc: "实战卓越、导师引领、诚信正直、持续创新。",
        courses_tag: "实战训练营与视频库", courses_title: "探索强化课程体系",
        courses_sub: "收藏课程到学习中心、观看视频、标记完成并生成证书。",
        dash_tag: "个人学习工作台", dash_title: "学生学习中心",
        speaker_tag: "灵感与思维", speaker_title: "励志演讲嘉宾展示",
        matrix_tag: "项目规划", matrix_title: "功能实施矩阵"
    }
};

// 3. AUTHENTICATION & STUDENT STATE MANAGEMENT
let authMode = 'login';
let lastCertificateData = null;

function getUsers() {
    try { return JSON.parse(safeGet(STORAGE_KEYS.USERS)) || []; }
    catch { return []; }
}

function saveUsers(users) {
    safeSet(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getCurrentUser() {
    try { return JSON.parse(safeGet(STORAGE_KEYS.SESSION)) || null; }
    catch { return null; }
}

function setCurrentUser(user) {
    if (user) safeSet(STORAGE_KEYS.SESSION, JSON.stringify(user));
    else safeRemove(STORAGE_KEYS.SESSION);
    renderAuthUI();
    renderCourses();
    renderDashboard();
}

function getGuestState() {
    try {
        return JSON.parse(safeGet(STORAGE_KEYS.GUEST_STATE)) || {
            savedCourseIds: ['web-fundamentals'],
            completedCourseIds: []
        };
    } catch {
        return { savedCourseIds: ['web-fundamentals'], completedCourseIds: [] };
    }
}

function getActiveLearningState() {
    const session = getCurrentUser();
    if (session) {
        const found = getUsers().find(u => u.email.toLowerCase() === session.email.toLowerCase());
        if (found) {
            return {
                savedCourseIds: Array.isArray(found.savedCourseIds) ? found.savedCourseIds : [],
                completedCourseIds: Array.isArray(found.completedCourseIds) ? found.completedCourseIds : []
            };
        }
    }
    return getGuestState();
}

function updateActiveLearningState(updaterFn) {
    const current = getActiveLearningState();
    const next = updaterFn({
        savedCourseIds: [...current.savedCourseIds],
        completedCourseIds: [...current.completedCourseIds]
    });

    const session = getCurrentUser();
    if (session) {
        const users = getUsers();
        const idx = users.findIndex(u => u.email.toLowerCase() === session.email.toLowerCase());
        if (idx !== -1) {
            users[idx].savedCourseIds = next.savedCourseIds;
            users[idx].completedCourseIds = next.completedCourseIds;
            saveUsers(users);
        }
    } else {
        safeSet(STORAGE_KEYS.GUEST_STATE, JSON.stringify(next));
    }
}

function renderAuthUI() {
    const user = getCurrentUser();
    const desktopSlot = document.getElementById('header-auth-slot');
    const mobileSlot = document.getElementById('mobile-auth-slot');

    if (user) {
        const firstName = user.name.split(' ')[0];
        if (desktopSlot) {
            desktopSlot.innerHTML = `
                <a href="dashboard.html" class="px-3 py-2 rounded-xl bg-gold-500/15 border border-gold-500/30 text-xs font-bold text-gold-600 dark:text-gold-400 flex items-center gap-1.5 nav-single-line">
                    <i class="fa-solid fa-user-graduate"></i> ${escapeHtml(firstName)}
                </a>
                <button onclick="logoutStudent()" class="px-2.5 py-2 text-xs font-bold text-obsidian-800 dark:text-cream-300 hover:text-red-500 transition-colors nav-single-line" title="Sign Out">
                    <i class="fa-solid fa-right-from-bracket"></i>
                </button>
            `;
        }
        if (mobileSlot) {
            mobileSlot.innerHTML = `
                <div class="text-xs font-bold text-gold-600">Signed in as ${escapeHtml(user.name)}</div>
                <button onclick="closeMobileDrawer(); logoutStudent();" class="w-full py-2.5 rounded-xl bg-red-500/10 text-red-500 font-bold text-xs">Sign Out</button>
            `;
        }
    } else {
        if (desktopSlot) {
            desktopSlot.innerHTML = `
                <button onclick="openAuthModal('login')" data-i18n="btn_login" class="px-3.5 py-2 text-xs font-bold text-obsidian-900 dark:text-cream-200 hover:text-gold-500 transition-colors nav-single-line">
                    Sign In
                </button>
            `;
        }
        if (mobileSlot) {
            mobileSlot.innerHTML = `
                <button onclick="closeMobileDrawer(); openAuthModal('login');" data-i18n="btn_login" class="w-full py-2.5 rounded-xl bg-cream-200 dark:bg-obsidian-800 font-bold text-xs">Sign In</button>
                <button onclick="closeMobileDrawer(); openEnrollModal('Full-Stack Web Fundamentals');" data-i18n="btn_register" class="w-full btn-gold-shimmer py-3 rounded-xl text-xs font-black">Register Now</button>
            `;
        }
    }
    applyTranslations(getLang());
    bindInteractiveHoverEffects();
}

function openAuthModal(mode = 'login') {
    if (typeof closeSocialAuth === 'function') closeSocialAuth();
    switchAuthTab(mode);
    document.getElementById('auth-error-msg')?.classList.add('hidden');
    openModal('auth-modal');
}

function closeAuthModal() {
    closeModal('auth-modal');
}

function switchAuthTab(mode) {
    authMode = mode;
    const loginBtn = document.getElementById('tab-login-btn');
    const signupBtn = document.getElementById('tab-signup-btn');
    const nameGroup = document.getElementById('auth-name-group');
    const nameInput = document.getElementById('auth-name');
    const title = document.getElementById('auth-modal-title');
    const subtitle = document.getElementById('auth-modal-subtitle');
    const submitBtn = document.getElementById('auth-submit-btn');
    document.getElementById('auth-error-msg')?.classList.add('hidden');
    document.getElementById('auth-password')?.setAttribute('autocomplete', mode === 'signup' ? 'new-password' : 'current-password');

    if (mode === 'signup') {
        loginBtn?.classList.remove('bg-gold-500', 'text-obsidian-950', 'font-black');
        signupBtn?.classList.add('bg-gold-500', 'text-obsidian-950', 'font-black');
        nameGroup?.classList.remove('hidden');
        if (nameInput) nameInput.required = true;
        if (title) title.textContent = 'Create Student Account';
        if (subtitle) subtitle.textContent = 'Register once to save courses, track progress, and generate certificates.';
        if (submitBtn) submitBtn.textContent = 'Create Account & Sign In';
    } else {
        signupBtn?.classList.remove('bg-gold-500', 'text-obsidian-950', 'font-black');
        loginBtn?.classList.add('bg-gold-500', 'text-obsidian-950', 'font-black');
        nameGroup?.classList.add('hidden');
        if (nameInput) nameInput.required = false;
        if (title) title.textContent = 'Welcome Back';
        if (subtitle) subtitle.textContent = 'Sign in with your SkillUp student account to access saved courses and certificates.';
        if (submitBtn) submitBtn.textContent = 'Sign In to Dashboard';
    }
}

async function hashPassword(password, email) {
    const text = `skillup::${email}::${password}`;
    try {
        if (window.crypto && window.crypto.subtle) {
            const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
            return 'sha256:' + Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
    } catch { /* fall through */ }
    return 'weak:' + hashCode(text);
}

async function handleAuthSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const email = (document.getElementById('auth-email')?.value || '').trim().toLowerCase();
    const password = document.getElementById('auth-password')?.value || '';
    const fullNameInput = (document.getElementById('auth-name')?.value || '').trim().slice(0, 80);
    const errEl = document.getElementById('auth-error-msg');
    const submitBtn = document.getElementById('auth-submit-btn');
    const showError = msg => {
        if (!errEl) return;
        errEl.textContent = msg;
        errEl.classList.remove('hidden');
    };

    if (password.length < 6) { showError('Password must be at least 6 characters.'); return; }
    if (submitBtn) submitBtn.disabled = true;

    try {
        const users = getUsers();
        const hash = await hashPassword(password, email);

        if (authMode === 'signup') {
            if (!fullNameInput) { showError('Please enter your full name.'); return; }
            if (users.some(u => u.email.toLowerCase() === email)) {
                showError('An account with this email already exists. Switch to Sign In.');
                return;
            }
            const guest = getGuestState();
            const newUser = {
                name: fullNameInput,
                email,
                passwordHash: hash,
                savedCourseIds: guest.savedCourseIds,
                completedCourseIds: guest.completedCourseIds
            };
            users.push(newUser);
            saveUsers(users);
            setCurrentUser({ name: newUser.name, email: newUser.email });
            closeAuthModal();
            form.reset();
            showToast(`Account created! Welcome, ${newUser.name}.`);
        } else {
            const matched = users.find(u => u.email.toLowerCase() === email);
            if (!matched) { showError('No account found with this email. Click "Create Account".'); return; }
            let ok = false;
            if (matched.passwordHash) {
                ok = matched.passwordHash === hash;
            } else if (typeof matched.password === 'string') {
                // Older account saved before passwords were hashed: check once, then upgrade it.
                ok = matched.password === password;
                if (ok) { matched.passwordHash = hash; delete matched.password; saveUsers(users); }
            }
            if (!ok && matched.provider && !matched.passwordHash) { showError(`This account uses ${matched.provider} sign-in. Use the ${matched.provider} button above.`); return; }
            if (!ok) { showError('Incorrect password. Please try again.'); return; }
            setCurrentUser({ name: matched.name, email: matched.email });
            closeAuthModal();
            form.reset();
            showToast(`Signed in as ${matched.name}!`);
        }
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
}

function logoutStudent() {
    setCurrentUser(null);
    showToast('Signed out.');
}

// 4. SAVE & COMPLETE COURSE ACTIONS
function toggleSaveCourse(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course) return;
    let isNowSaved = false;
    updateActiveLearningState(state => {
        if (state.savedCourseIds.includes(courseId)) {
            state.savedCourseIds = state.savedCourseIds.filter(id => id !== courseId);
            isNowSaved = false;
        } else {
            state.savedCourseIds.push(courseId);
            isNowSaved = true;
        }
        return state;
    });
    renderCourses();
    renderDashboard();
    showToast(isNowSaved ? `Saved "${course.title}" to Dashboard.` : `Removed "${course.title}" from Dashboard.`);
}

function toggleCompleteCourse(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course) return;
    let isNowCompleted = false;
    updateActiveLearningState(state => {
        if (state.completedCourseIds.includes(courseId)) {
            state.completedCourseIds = state.completedCourseIds.filter(id => id !== courseId);
            isNowCompleted = false;
        } else {
            state.completedCourseIds.push(courseId);
            if (!state.savedCourseIds.includes(courseId)) state.savedCourseIds.push(courseId);
            isNowCompleted = true;
        }
        return state;
    });
    renderCourses();
    renderDashboard();
    showToast(isNowCompleted ? `Completed "${course.title}"! Certificate unlocked.` : `Marked "${course.title}" as in-progress.`);
}

// 5. CERTIFICATE GENERATOR MODAL & DOWNLOAD
function openCertificateModal(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course) return;

    const user = getCurrentUser();
    let recipientName = user?.name || '';
    if (!recipientName) {
        const entered = window.prompt('Enter the full name for your certificate:', '');
        recipientName = (entered || '').trim() || 'SkillUp Scholar';
    }

    const certId = `SUA-2026-${course.id.slice(0, 3).toUpperCase()}-${Math.abs(hashCode(recipientName + course.id)).toString().slice(0, 4)}`;
    const issueDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    lastCertificateData = { certId, recipientName, courseTitle: course.title, duration: course.duration, issueDate, instructor: course.instructor };

    document.getElementById('cert-id-display').textContent = `ID: ${certId}`;
    document.getElementById('cert-recipient-name').textContent = recipientName;
    document.getElementById('cert-course-title').textContent = course.title;
    document.getElementById('cert-duration-display').textContent = course.duration;
    document.getElementById('cert-date-display').textContent = issueDate;
    openModal('certificate-modal');
}

function closeCertificateModal() {
    closeModal('certificate-modal');
}

function downloadCertificateRecord() {
    if (!lastCertificateData) return;
    const { certId, recipientName, courseTitle, duration, issueDate, instructor } = lastCertificateData;
    const content = [
        '============================================================',
        'SKILLUP ACADEMY (XG-VISION TECH CAMPUS)',
        'CERTIFICATE OF COMPLETION RECORD',
        '============================================================',
        `Certificate ID : ${certId}`,
        `Student Name   : ${recipientName}`,
        `Course Title   : ${courseTitle}`,
        `Course Track   : ${instructor}`,
        `Duration       : ${duration}`,
        `Issue Date     : ${issueDate}`,
        'Status         : COMPLETED (self-reported by the student)',
        '============================================================'
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${certId}-${recipientName.toLowerCase().replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded certificate record ${certId}.`);
}

function hashCode(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = ((h << 5) - h) + str.charCodeAt(i);
    return h | 0;
}

// 6. RENDER COURSES & DASHBOARD
let activeCategory = 'all';

function renderCourses() {
    const grid = document.getElementById('course-grid');
    if (!grid) return;

    const query = (document.getElementById('course-search')?.value || '').toLowerCase().trim();
    const state = getActiveLearningState();

    const filtered = COURSES_DATA.filter(course => {
        const matchesCat = activeCategory === 'all' || course.category === activeCategory;
        const text = `${course.title} ${course.description} ${course.badge} ${course.keywords}`.toLowerCase();
        return matchesCat && (!query || text.includes(query));
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full card-luxury p-10 rounded-3xl text-center"><p class="font-serif text-lg font-bold">No matching courses found</p></div>`;
        return;
    }

    grid.innerHTML = filtered.map(course => {
        const isSaved = state.savedCourseIds.includes(course.id);
        const isCompleted = state.completedCourseIds.includes(course.id);

        return `
            <article class="course-card card-luxury rounded-3xl p-6 flex flex-col justify-between" data-category="${course.category}">
                <div>
                    <div class="relative rounded-2xl overflow-hidden mb-5 aspect-video bg-obsidian-900 border border-gold-500/20 group cursor-pointer"
                         onclick="openVideoModal('${course.title.replace(/'/g, "\\'")}', '${course.youtubeUrl}', '${course.youtubeId}')">
                        <img src="https://img.youtube.com/vi/${course.youtubeId}/hqdefault.jpg" alt="${course.title} thumbnail" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90">
                        <div class="absolute inset-0 bg-obsidian-950/40 group-hover:bg-obsidian-950/20 transition-colors flex items-center justify-center">
                            <div class="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg"><i class="fa-solid fa-play ms-0.5"></i></div>
                        </div>
                        <span class="absolute bottom-2.5 start-2.5 px-2.5 py-1 rounded-lg bg-obsidian-950/85 text-cream-100 text-xs font-bold flex items-center gap-1.5">
                            <i class="fa-brands fa-youtube text-red-500"></i> ${course.instructor}
                        </span>
                    </div>

                    <div class="flex justify-between items-center mb-3 gap-2">
                        <span class="px-3 py-1 rounded-full bg-gold-500/10 text-gold-600 dark:text-gold-400 text-xs font-black">${course.badge}</span>
                        <button onclick="toggleSaveCourse('${course.id}')" class="px-3 py-1 rounded-full text-xs font-extrabold border transition-all flex items-center gap-1 ${isSaved ? 'bg-gold-500 text-obsidian-950 border-gold-500' : 'bg-cream-200 dark:bg-obsidian-800 border-gold-500/30 hover:border-gold-500'}">
                            <i class="${isSaved ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i> ${isSaved ? 'Saved' : 'Save'}
                        </button>
                    </div>

                    <h3 class="font-serif text-xl font-bold text-obsidian-900 dark:text-cream-100 mb-2">${course.title}</h3>
                    <p class="text-xs text-obsidian-800 dark:text-cream-300 leading-relaxed mb-5">${course.description}</p>
                </div>

                <div class="pt-4 border-t border-gold-500/20 space-y-3">
                    <div class="flex items-center justify-between">
                        <div>
                            <span class="text-xs font-bold text-gold-600 block">${course.duration} • ${course.fee}</span>
                            <span class="text-xs font-extrabold ${isCompleted ? 'text-emerald-500' : 'text-obsidian-900 dark:text-cream-100'}">${isCompleted ? '✓ Completed' : 'In Curriculum'}</span>
                        </div>
                        <button onclick="openEnrollModal('${course.title.replace(/'/g, "\\'")}')" class="btn-gold-shimmer px-4 py-2 rounded-xl text-xs">Enroll</button>
                    </div>

                    <div class="flex items-center justify-between gap-2 pt-1">
                        <button onclick="openVideoModal('${course.title.replace(/'/g, "\\'")}', '${course.youtubeUrl}', '${course.youtubeId}')" class="flex-1 py-2 px-3 rounded-xl bg-cream-200 dark:bg-obsidian-800 hover:border-gold-500 border border-transparent text-xs font-bold flex items-center justify-center gap-1.5 transition-all">
                            <i class="fa-solid fa-circle-play text-gold-500"></i> Watch
                        </button>
                        <a href="${course.youtubeUrl}" target="_blank" rel="noopener noreferrer" class="py-2 px-3 rounded-xl bg-red-600/10 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold flex items-center justify-center gap-1 transition-all" title="Open on YouTube">
                            <i class="fa-brands fa-youtube"></i> ↗
                        </a>
                        <button onclick="toggleCompleteCourse('${course.id}')" class="py-2 px-3 rounded-xl text-xs font-bold border transition-all ${isCompleted ? 'bg-emerald-500/15 border-emerald-500 text-emerald-500' : 'bg-cream-200 dark:bg-obsidian-800 border-gold-500/20 hover:border-gold-500'}">
                            ${isCompleted ? 'Done' : 'Complete'}
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    bindInteractiveHoverEffects();
}

function renderDashboard() {
    const container = document.getElementById('dashboard-courses-container');
    const savedCountEl = document.getElementById('dash-saved-count');
    const completedCountEl = document.getElementById('dash-completed-count');
    const certCountEl = document.getElementById('dash-cert-count');
    const statusBadge = document.getElementById('dashboard-student-status');
    if (!container) return;

    const user = getCurrentUser();
    const state = getActiveLearningState();

    if (statusBadge) {
        statusBadge.textContent = user ? `Signed in: ${user.name} (${user.email})` : 'Guest Mode — Sign in to save per account';
    }
    if (savedCountEl) savedCountEl.textContent = String(state.savedCourseIds.length);
    if (completedCountEl) completedCountEl.textContent = String(state.completedCourseIds.length);
    if (certCountEl) certCountEl.textContent = String(state.completedCourseIds.length);

    const visibleIds = Array.from(new Set([...state.savedCourseIds, ...state.completedCourseIds]));
    const trackedCourses = COURSES_DATA.filter(c => visibleIds.includes(c.id));

    if (trackedCourses.length === 0) {
        container.innerHTML = `
            <div class="col-span-full card-luxury p-10 rounded-3xl text-center">
                <i class="fa-regular fa-bookmark text-3xl text-gold-500 mb-3"></i>
                <p class="font-serif text-lg font-bold text-obsidian-900 dark:text-cream-100">No Saved Courses Yet</p>
                <p class="text-xs text-obsidian-800 dark:text-cream-300 mt-1 mb-5">Go to the Courses page and click "Save" on any bootcamp to track it here.</p>
                <a href="courses.html" class="btn-gold-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs">Go to Courses Page</a>
            </div>
        `;
        return;
    }

    container.innerHTML = trackedCourses.map(course => {
        const isCompleted = state.completedCourseIds.includes(course.id);
        const progressPct = isCompleted ? 100 : 0;

        return `
            <div class="card-luxury p-6 rounded-3xl flex flex-col justify-between gap-4">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="px-3 py-1 rounded-full bg-gold-500/10 text-gold-600 dark:text-gold-400 text-xs font-black">${course.badge}</span>
                        <span class="text-xs font-bold ${isCompleted ? 'text-emerald-500' : 'text-gold-600'}">${isCompleted ? '100% Completed' : 'Not completed yet'}</span>
                    </div>
                    <h3 class="font-serif text-lg font-bold text-obsidian-900 dark:text-cream-100">${course.title}</h3>
                    <p class="text-xs text-obsidian-800 dark:text-cream-300 mt-1">${course.instructor} • ${course.duration}</p>
                    <div class="w-full h-2 rounded-full bg-cream-200 dark:bg-obsidian-800 overflow-hidden mt-3">
                        <div class="h-full rounded-full ${isCompleted ? 'bg-emerald-500' : 'bg-gold-500'} transition-all duration-500" style="width: ${progressPct}%"></div>
                    </div>
                </div>

                <div class="pt-3 border-t border-gold-500/20 flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <button onclick="openVideoModal('${course.title.replace(/'/g, "\\'")}', '${course.youtubeUrl}', '${course.youtubeId}')" class="px-3 py-2 rounded-xl bg-cream-200 dark:bg-obsidian-800 text-xs font-bold hover:border-gold-500 border border-transparent">
                            <i class="fa-solid fa-play text-gold-500 me-1"></i> Lesson
                        </button>
                        <button onclick="toggleCompleteCourse('${course.id}')" class="px-3 py-2 rounded-xl bg-cream-200 dark:bg-obsidian-800 text-xs font-bold hover:border-gold-500 border border-transparent">
                            ${isCompleted ? 'Undo Complete' : 'Mark Completed'}
                        </button>
                    </div>
                    <div class="flex items-center gap-2">
                        ${isCompleted
                            ? `<button onclick="openCertificateModal('${course.id}')" class="btn-gold-shimmer px-4 py-2 rounded-xl text-xs flex items-center gap-1.5"><i class="fa-solid fa-award"></i> Certificate</button>`
                            : `<button onclick="toggleSaveCourse('${course.id}')" class="px-3 py-2 rounded-xl text-xs font-bold text-red-500 hover:bg-red-500/10 transition-colors">Remove</button>`
                        }
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function filterCourses() { renderCourses(); }

function setCategoryFilter(cat, btn) {
    activeCategory = cat;
    document.querySelectorAll('.cat-filter-btn').forEach(b => {
        b.classList.remove('bg-gold-500', 'text-obsidian-950', 'font-black');
        b.classList.add('bg-cream-200', 'dark:bg-obsidian-800', 'font-bold');
    });
    if (btn) {
        btn.classList.remove('bg-cream-200', 'dark:bg-obsidian-800', 'font-bold');
        btn.classList.add('bg-gold-500', 'text-obsidian-950', 'font-black');
    }
    renderCourses();
}

// 7. 10-LANGUAGE SWITCHER & THEME
function getLang() {
    const saved = safeGet(STORAGE_KEYS.LANG);
    return saved && TRANSLATIONS[saved] ? saved : 'en';
}

function applyTranslations(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const desktopSel = document.getElementById('lang-select');
    const mobileSel = document.getElementById('lang-select-mobile');
    if (desktopSel) desktopSel.value = lang;
    if (mobileSel) mobileSel.value = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = dict[key] || TRANSLATIONS.en[key];
        if (text) el.textContent = text;
    });
}

function changeLanguage(lang) {
    applyTranslations(lang);
    safeSet(STORAGE_KEYS.LANG, lang);
}

function applyTheme(isDark) {
    document.documentElement.classList.toggle('dark', isDark);
    [document.getElementById('theme-icon'), document.getElementById('theme-icon-mobile')].forEach(icon => {
        if (icon) icon.className = isDark ? 'fa-solid fa-sun text-sm' : 'fa-solid fa-moon text-sm';
    });
}

function toggleTheme() {
    const isDark = !document.documentElement.classList.contains('dark');
    applyTheme(isDark);
    safeSet(STORAGE_KEYS.THEME, isDark ? 'dark' : 'light');
}

// 8. MODALS, TOASTS & CHATBOT
function showToast(message) {
    const banner = document.getElementById('toast-banner');
    const msgEl = document.getElementById('toast-message');
    if (!banner || !msgEl) return;
    msgEl.textContent = message;
    banner.classList.remove('hidden');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => banner.classList.add('hidden'), 4000);
}

function openVideoModal(title, youtubeUrl, youtubeId) {
    const modal = document.getElementById('video-modal');
    const titleEl = document.getElementById('video-modal-title');
    const iframe = document.getElementById('youtube-iframe');
    const extLink = document.getElementById('youtube-external-link');
    const enrollBtn = document.getElementById('video-enroll-btn');
    if (titleEl) titleEl.textContent = title;
    if (iframe) iframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;
    if (extLink) extLink.href = youtubeUrl;
    if (enrollBtn) enrollBtn.onclick = () => { closeVideoModal(); openEnrollModal(title); };
    openModal('video-modal');
}

function closeVideoModal() {
    const iframe = document.getElementById('youtube-iframe');
    if (iframe) iframe.src = '';
    closeModal('video-modal');
}

function openEnrollModal(program) {
    const select = document.getElementById('modal-program-select');
    if (select && program) {
        const exists = Array.from(select.options).some(opt => opt.value === program);
        select.value = exists ? program : select.options[0].value;
    }
    openModal('enroll-modal');
}

function closeEnrollModal() { closeModal('enroll-modal'); }

async function postJson(endpoint, payload) {
    const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
}

function openMailDraft(subject, body) {
    window.location.href = `mailto:${CONFIG.ADMISSIONS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function handleEnrollSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const name = (document.getElementById('enroll-name')?.value || '').trim();
    const phone = (document.getElementById('enroll-phone')?.value || '').trim();
    const program = document.getElementById('modal-program-select')?.value || 'Bootcamp';
    const payment = document.querySelector('input[name="payment"]:checked')?.value || 'Telebirr';
    const submitBtn = form.querySelector('button[type="submit"]');
    const payload = { type: 'enrollment', name, phone, program, payment, submittedAt: new Date().toISOString() };

    if (CONFIG.ENROLL_ENDPOINT) {
        if (submitBtn) submitBtn.disabled = true;
        try {
            await postJson(CONFIG.ENROLL_ENDPOINT, payload);
            closeEnrollModal();
            form.reset();
            showToast(`Thank you, ${name}! We received your request for ${program}. The team will contact you to confirm your seat.`);
        } catch {
            showToast(`Could not send your request. Please try again or email ${CONFIG.ADMISSIONS_EMAIL}.`);
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
        return;
    }

    openMailDraft(
        `Registration request: ${program}`,
        `Hello SkillUp Academy,\n\nI would like to register.\n\nName: ${name}\nPhone/Telegram: ${phone}\nProgram: ${program}\nPreferred payment: ${payment}\n\nThank you.`
    );
    closeEnrollModal();
    form.reset();
    showToast('Your email app is opening with your registration request. Press Send to finish.');
}

async function handleNewsletterSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const email = (form.querySelector('input[type="email"]')?.value || '').trim();
    if (CONFIG.NEWSLETTER_ENDPOINT) {
        try {
            await postJson(CONFIG.NEWSLETTER_ENDPOINT, { type: 'newsletter', email, submittedAt: new Date().toISOString() });
            form.reset();
            showToast('Subscribed! Thank you.');
        } catch {
            showToast('Could not subscribe right now. Please try again later.');
        }
        return;
    }
    openMailDraft('Please send me the course syllabus', `Hello SkillUp Academy,\n\nPlease send the course syllabus and updates to: ${email}\n\nThank you.`);
    form.reset();
    showToast('Your email app is opening. Press Send to request the syllabus.');
}

// 9. PARTICLES, CURSOR, SCROLL PROGRESS & GSAP
function motionIsOff() {
    return document.documentElement.classList.contains('reduce-motion') ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const particles = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize, { passive: true });
    resize();

    const count = window.innerWidth < 700 ? 16 : 32;
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedX: Math.random() * 0.5 - 0.25,
            speedY: Math.random() * 0.5 - 0.25
        });
    }

    let raf = 0;
    const frame = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#D4AF37';
        for (const p of particles) {
            p.x += p.speedX; p.y += p.speedY;
            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        }
        raf = requestAnimationFrame(frame);
    };
    // Start or stop depending on the reduce-animations switch and tab visibility
    const sync = () => {
        cancelAnimationFrame(raf);
        const off = motionIsOff();
        canvas.style.display = off ? 'none' : '';
        if (!off && !document.hidden) raf = requestAnimationFrame(frame);
    };
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('skillup:motion', sync);
    sync();
}

// "Reduce animations" switch (in the menu drawer); remembered on this device
function initReduceMotion() {
    const btn = document.getElementById('reduce-motion-toggle');
    const apply = on => {
        document.documentElement.classList.toggle('reduce-motion', on);
        if (btn) btn.setAttribute('aria-checked', String(on));
        window.dispatchEvent(new Event('skillup:motion'));
    };
    apply(safeGet(STORAGE_KEYS.MOTION) === 'off');
    btn?.addEventListener('click', () => {
        const on = !document.documentElement.classList.contains('reduce-motion');
        safeSet(STORAGE_KEYS.MOTION, on ? 'off' : 'on');
        apply(on);
    });
}

function bindInteractiveHoverEffects() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('a, button, input, select').forEach(el => {
        if (el.dataset.cursorBound) return;
        el.dataset.cursorBound = 'true';
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    document.querySelectorAll('.card-luxury, .course-card').forEach(card => {
        if (card.dataset.tiltBound) return;
        card.dataset.tiltBound = 'true';
        card.addEventListener('pointermove', event => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--pointer-x', `${event.clientX - r.left}px`);
            card.style.setProperty('--pointer-y', `${event.clientY - r.top}px`);
            if (window.innerWidth > 900 && !motionIsOff()) {
                const nx = (event.clientX - r.left) / r.width - 0.5;
                const ny = (event.clientY - r.top) / r.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4).toFixed(2)}deg) translateY(-3px)`;
            }
        }, { passive: true });
        card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
}

function initMotionController() {
    const reduceMotion = motionIsOff();
    const progress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        if (!progress) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${Math.min(100, Math.max(0, maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0))}%`;
    }, { passive: true });

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && dot && ring && !reduceMotion) {
        let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my;
        window.addEventListener('pointermove', e => {
            mx = e.clientX; my = e.clientY;
            dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
        }, { passive: true });
        const followRing = () => {
            rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2;
            ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(followRing);
        };
        followRing();
    }

    if (!reduceMotion && window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        document.querySelectorAll('section:not(#home) .card-luxury').forEach(el => {
            gsap.fromTo(el,
                { autoAlpha: 0, y: 26 },
                { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }
            );
        });
    }
}

// 10. MOBILE DRAWER (hamburger)
function isDrawerOpen() {
    return !!document.getElementById('mobile-drawer')?.classList.contains('is-open');
}

function openMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    if (!drawer || isDrawerOpen()) return;
    const toggle = document.getElementById('mobile-toggle');
    const icon = document.getElementById('hamburger-icon');
    modalState.drawerFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.getElementById('drawer-backdrop')?.classList.add('is-open');
    document.body.classList.add('drawer-open');
    if (toggle) { toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', 'Close navigation menu'); }
    if (icon) icon.className = 'fa-solid fa-xmark text-base text-gold-500';
    setTimeout(() => document.getElementById('drawer-close')?.focus(), 60);
}

function closeMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    if (!drawer || !isDrawerOpen()) return;
    const toggle = document.getElementById('mobile-toggle');
    const icon = document.getElementById('hamburger-icon');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.getElementById('drawer-backdrop')?.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation menu'); }
    if (icon) icon.className = 'fa-solid fa-bars text-base';
    const prev = modalState.drawerFocus;
    modalState.drawerFocus = null;
    if (prev && document.contains(prev) && typeof prev.focus === 'function') prev.focus();
}

function toggleMobileDrawer() {
    if (isDrawerOpen()) closeMobileDrawer(); else openMobileDrawer();
}

// 11. SHARED MODAL MANAGER (focus trap, Esc, click outside, scroll lock)
const modalState = { stack: [], lastFocus: null, drawerFocus: null };
const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const MODAL_CLOSERS = {
    'video-modal': () => closeVideoModal(),
    'enroll-modal': () => closeEnrollModal(),
    'auth-modal': () => closeAuthModal(),
    'certificate-modal': () => closeCertificateModal()
};

function visibleFocusables(root) {
    return Array.from(root.querySelectorAll(FOCUSABLE_SELECTOR)).filter(el => el.offsetParent !== null || el === document.activeElement);
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (!modalState.stack.length) modalState.lastFocus = document.activeElement;
    modal.classList.remove('hidden');
    if (!modalState.stack.includes(id)) modalState.stack.push(id);
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => {
        const items = visibleFocusables(modal);
        const preferred = items.find(el => /^(INPUT|SELECT)$/.test(el.tagName) && el.type !== 'radio') || items[0];
        preferred?.focus();
    });
}

function closeModal(id) {
    document.getElementById(id)?.classList.add('hidden');
    modalState.stack = modalState.stack.filter(x => x !== id);
    if (!modalState.stack.length) {
        document.body.classList.remove('modal-open');
        const prev = modalState.lastFocus;
        modalState.lastFocus = null;
        if (prev && document.contains(prev) && typeof prev.focus === 'function') prev.focus();
    }
}

function handleGlobalKeydown(e) {
    const topId = modalState.stack[modalState.stack.length - 1];
    if (e.key === 'Escape') {
        if (topId) { (MODAL_CLOSERS[topId] || (() => closeModal(topId)))(); return; }
        if (isDrawerOpen()) { closeMobileDrawer(); return; }
        return;
    }
    if (e.key === 'Tab') {
        const root = topId ? document.getElementById(topId) : (isDrawerOpen() ? document.getElementById('mobile-drawer') : null);
        if (!root) return;
        const items = visibleFocusables(root);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (!root.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
}

// 12. RIGHT SIDE PANEL TOGGLE (home page)
function initSidePanel() {
    const panel = document.getElementById('right-side-panel');
    const buttons = document.querySelectorAll('[data-panel-toggle]');
    if (!panel || !buttons.length) return;

    const apply = open => {
        panel.classList.toggle('hidden', !open);
        buttons.forEach(btn => {
            btn.setAttribute('aria-expanded', String(open));
            btn.setAttribute('aria-label', open ? 'Hide quick panel' : 'Show quick panel');
            btn.title = open ? 'Hide quick panel' : 'Show quick panel';
            btn.classList.toggle('panel-on', open);
        });
    };

    apply(safeGet(STORAGE_KEYS.PANEL) !== 'closed');

    buttons.forEach(btn => btn.addEventListener('click', () => {
        const willOpen = panel.classList.contains('hidden');
        apply(willOpen);
        safeSet(STORAGE_KEYS.PANEL, willOpen ? 'open' : 'closed');
        if (willOpen && window.innerWidth < 1280) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
}

// 13. BOOT
document.addEventListener('DOMContentLoaded', () => {
    if (safeGet(STORAGE_KEYS.THEME) === 'dark') applyTheme(true);
    applyTranslations(getLang());

    document.getElementById('mobile-toggle')?.addEventListener('click', toggleMobileDrawer);
    document.getElementById('drawer-backdrop')?.addEventListener('click', closeMobileDrawer);
    document.querySelectorAll('#mobile-drawer nav a').forEach(a => a.addEventListener('click', closeMobileDrawer));
    initSidePanel();
    initReduceMotion();
    initPasswordToggle();

    document.addEventListener('keydown', handleGlobalKeydown);
    document.addEventListener('click', e => {
        const el = e.target;
        if (el instanceof HTMLElement && el.getAttribute('role') === 'dialog' && modalState.stack.includes(el.id)) {
            (MODAL_CLOSERS[el.id] || (() => closeModal(el.id)))();
        }
    });

    renderAuthUI();
    renderCourses();
    renderDashboard();
    initParticles();
    bindInteractiveHoverEffects();
    initMotionController();
});


// ---- Google / Apple sign-in ----
// Google is REAL when firebase-config.js is filled in (see README). Otherwise, and for Apple,
// the clearly-labelled demo form is used (saved on this device only, nothing sent anywhere).
let socialProvider = 'Google';

function firebaseIsConfigured() {
    const c = window.SKILLUP_FIREBASE;
    return !!(c && c.apiKey && c.authDomain && c.projectId);
}

function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
        const el = document.createElement('script');
        el.src = src; el.onload = resolve; el.onerror = () => reject(new Error('load'));
        document.head.appendChild(el);
    });
}

async function signInWithGoogleReal() {
    const errEl = document.getElementById('auth-error-msg');
    const fail = msg => { if (errEl) { errEl.textContent = msg; errEl.classList.remove('hidden'); } };
    errEl?.classList.add('hidden');
    try {
        const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
        await loadScriptOnce(base + 'firebase-app-compat.js');
        await loadScriptOnce(base + 'firebase-auth-compat.js');
        if (!firebase.apps.length) firebase.initializeApp(window.SKILLUP_FIREBASE);
        const { user } = await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider());
        const email = (user.email || '').toLowerCase();
        if (!email) { fail('Google did not share an email address. Please use email sign-in.'); return; }
        const name = (user.displayName || email.split('@')[0]).slice(0, 80);
        const users = getUsers();
        let record = users.find(u => u.email.toLowerCase() === email);
        if (!record) {
            const guest = getGuestState();
            record = { name, email, provider: 'Google', savedCourseIds: guest.savedCourseIds, completedCourseIds: guest.completedCourseIds };
            users.push(record);
            saveUsers(users);
        }
        setCurrentUser({ name: record.name, email: record.email });
        closeAuthModal();
        showToast(`Signed in with Google. Welcome, ${record.name}!`);
    } catch (err) {
        const code = err && err.code;
        if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return;
        if (code === 'auth/unauthorized-domain') fail('This website address is not allowed yet. Add it under Authentication > Settings > Authorized domains in Firebase.');
        else if (code === 'auth/popup-blocked') fail('Your browser blocked the sign-in pop-up. Allow pop-ups for this site and try again.');
        else if (code === 'auth/operation-not-supported-in-this-environment') fail('Google sign-in needs the site to be opened from a web address (http/https), not as a local file.');
        else fail('Google sign-in could not be completed. Please try again or use email.');
    }
}

function openSocialAuth(provider) {
    if (provider === 'Google' && firebaseIsConfigured()) { signInWithGoogleReal(); return; }
    socialProvider = provider;
    const q = id => document.getElementById(id);
    q('social-title').textContent = `Continue with ${provider}`;
    q('social-email').placeholder = provider === 'Apple' ? 'you@icloud.com' : 'you@gmail.com';
    ['social-auth-box', 'auth-form', 'auth-modal-title', 'auth-modal-subtitle'].forEach(id => q(id)?.classList.add('hidden'));
    q('social-form').classList.remove('hidden');
    q('social-name').focus();
}

function closeSocialAuth() {
    const q = id => document.getElementById(id);
    q('social-form')?.classList.add('hidden');
    ['social-auth-box', 'auth-form', 'auth-modal-title', 'auth-modal-subtitle'].forEach(id => q(id)?.classList.remove('hidden'));
}

function handleSocialSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('social-name').value.trim().slice(0, 80);
    const email = document.getElementById('social-email').value.trim().toLowerCase();
    if (!name || !email) return;
    const users = getUsers();
    let user = users.find(u => u.email.toLowerCase() === email);
    if (!user) {
        const guest = getGuestState();
        user = { name, email, provider: socialProvider, savedCourseIds: guest.savedCourseIds, completedCourseIds: guest.completedCourseIds };
        users.push(user);
        saveUsers(users);
    }
    setCurrentUser({ name: user.name, email: user.email });
    closeAuthModal();
    e.target.reset();
    closeSocialAuth();
    showToast(`Signed in with ${socialProvider}. Welcome, ${user.name}!`);
}

// ---- Contact form ----
async function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const val = id => (document.getElementById(id)?.value || '').trim();
    const payload = { type: 'contact', name: val('contact-name'), email: val('contact-email'), subject: val('contact-subject'), message: val('contact-message'), submittedAt: new Date().toISOString() };
    if (CONFIG.CONTACT_ENDPOINT) {
        try {
            await postJson(CONFIG.CONTACT_ENDPOINT, payload);
            form.reset();
            showToast(`Thank you, ${payload.name}! Your message was sent.`);
        } catch {
            showToast(`Could not send your message. Please email ${CONFIG.ADMISSIONS_EMAIL}.`);
        }
        return;
    }
    openMailDraft(payload.subject || 'Message from the SkillUp website', `Hello SkillUp Academy,\n\n${payload.message}\n\nName: ${payload.name}\nEmail: ${payload.email}`);
    form.reset();
    showToast('Your email app is opening with your message. Press Send to finish.');
}

// ---- Password show/hide in the sign-in form ----
function initPasswordToggle() {
    const btn = document.getElementById('auth-pw-toggle');
    const input = document.getElementById('auth-password');
    if (!btn || !input) return;
    btn.addEventListener('click', () => {
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.setAttribute('aria-pressed', String(show));
        btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        btn.firstElementChild.className = show ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
    });
}
