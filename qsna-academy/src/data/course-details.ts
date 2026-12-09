import type { CourseDetail } from "@/types";

export const courseDetails: CourseDetail[] = [
  {
    slug: "noorani-qaida",
    description:
      "A step-by-step foundation in Arabic letters, pronunciation and connected Quranic reading for children and adult beginners.",
    overview:
      "Noorani Qaida introduces the Arabic alphabet through guided one-to-one practice. Students learn letter shapes, articulation points, short and long vowels, and the rules that connect letters into words and short Quranic passages.",
    audience:
      "Children, adult beginners, new Muslims and anyone who wants to begin Quran reading from the very beginning.",
    outcomes: [
      "Recognise and pronounce all Arabic letters with correct articulation",
      "Join letters and read short vowel marks accurately",
      "Apply Sukoon, Tanween, Shaddah and basic Madd rules",
      "Move from single letters to short Quranic words and verses",
    ],
    modules: [
      {
        title: "Module 1: Arabic Alphabet and Makharij",
        description: "Letter recognition and the correct point of articulation for each sound.",
      },
      {
        title: "Module 2: Joined Letters and Short Vowels",
        description: "Letter forms at the beginning, middle and end of words, with Fatha, Kasra and Damma.",
      },
      {
        title: "Module 3: Sukoon, Tanween and Soft Letters",
        description: "Reading Jazm, Nunation and the letters of Leen with teacher correction.",
      },
      {
        title: "Module 4: Shaddah, Madd and Fluency Practice",
        description: "Doubled letters, elongation and the transition to short Quranic passages.",
      },
    ],
    texts: ["Noorani Qaida (standard edition)"],
    prerequisites: "None. Suitable for absolute beginners.",
    certificate: "Academy certificate in foundational Quran recitation after teacher assessment.",
    duration: "2-3 months (flexible)",
    level: "Beginner",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "quran-reading-nazra",
    description:
      "Build confident, fluent Quran reading directly from the Mushaf with steady teacher correction and daily practice.",
    overview:
      "This course is for learners who know the Arabic letters and are ready to read continuous Quranic text. Lessons strengthen pronunciation, rhythm, breath control and correct stopping while reading selected Surahs directly from the Mushaf.",
    audience:
      "Students who know the alphabet but need help reading complete verses smoothly and independently.",
    outcomes: [
      "Read from the standard Quranic script with growing confidence",
      "Maintain a steady reading rhythm and reduce hesitation",
      "Apply common stopping signs and starting rules correctly",
      "Recite Juz Amma and selected passages with teacher guidance",
    ],
    modules: [
      {
        title: "Module 1: Short Surahs of Juz Amma",
        description: "Reading from Surah An-Nas onwards with focused correction and repetition.",
      },
      {
        title: "Module 2: Longer Verses and Reading Rhythm",
        description: "Syllable connection, breath control and smoother recitation of longer passages.",
      },
      {
        title: "Module 3: Stopping Signs and Starting Rules",
        description: "Waqf, Ibtida and verse markers applied in guided reading.",
      },
      {
        title: "Module 4: Independent Mushaf Reading",
        description: "Building the confidence to read selected chapters without constant prompting.",
      },
    ],
    texts: ["The Holy Quran (standard Mushaf)"],
    prerequisites: "Completion of Noorani Qaida or equivalent basic reading ability.",
    certificate: "Certificate of Quranic reading proficiency after teacher assessment.",
    duration: "3-4 months",
    level: "Beginner",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "tajweed-ul-quran",
    description:
      "A structured study of Tajweed theory and practice for fluent readers who want accurate, polished recitation.",
    overview:
      "Students study the classical rules of Tajweed with one-to-one practical drill. The course covers articulation, letter characteristics, nasal and assimilation rules, the science of Madd, and the rules of stopping and starting.",
    audience:
      "Fluent Quran readers who want to move beyond basic reading and master formal Tajweed.",
    outcomes: [
      "Explain core Tajweed rules using traditional terminology",
      "Distinguish permanent and conditional letter characteristics",
      "Apply the different categories of Madd with correct timing",
      "Recite with greater accuracy and remove common hidden errors",
    ],
    modules: [
      {
        title: "Module 1: Advanced Makharij and Sifaat",
        description: "Detailed articulation zones and the characteristics of Arabic letters.",
      },
      {
        title: "Module 2: Nun, Meem and Lam Rules",
        description: "Idgham, Iqlab, Ikhfa, Ghunnah and the Lam of Allah.",
      },
      {
        title: "Module 3: The Science of Madd",
        description: "Asli, Far'i, Muttasil, Munfasil, Lazim and Leen with precise timing.",
      },
      {
        title: "Module 4: Waqf and Ibtida",
        description: "Stopping and starting according to meaning, grammar and recitation marks.",
      },
    ],
    texts: ["Tuhfat al-Atfal by Imam al-Jamzuri", "Al-Muqaddimah al-Jazariyyah"],
    prerequisites: "Fluent Quran reading.",
    certificate: "Certificate of intermediate Tajweed mastery.",
    duration: "4-5 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "hifz-ul-quran",
    description:
      "A personalised Quran memorisation programme with daily lessons, recent revision and long-term retention.",
    overview:
      "Students follow an individual memorisation plan with regular teacher listening. The course balances new memorisation, recent revision and cumulative review so that memorised portions remain strong over time.",
    audience:
      "Committed children and adults who want to memorise selected Surahs or the complete Quran.",
    outcomes: [
      "Memorise selected portions or the full Quran at a manageable pace",
      "Maintain a consistent daily revision routine",
      "Recite memorised passages with Tajweed awareness",
      "Develop focus, discipline and a lasting connection with the Quran",
    ],
    modules: [
      {
        title: "Module 1: Foundation Memorisation",
        description: "Short Surahs, retention habits and a pace suited to the student.",
      },
      {
        title: "Module 2: New Lesson (Sabaq)",
        description: "Regular new portions with direct teacher listening and correction.",
      },
      {
        title: "Module 3: Recent Revision (Sabaqi)",
        description: "Strengthening the current Juz alongside new memorisation.",
      },
      {
        title: "Module 4: Long-Term Retention and Review",
        description: "Cumulative Mushaf review and preparation for final assessment.",
      },
    ],
    texts: ["The Holy Quran (standard 13-line or 15-line Mushaf)"],
    prerequisites: "Fluent reading with basic Tajweed.",
    certificate: "Certificate of Quranic memorisation after final examination.",
    duration: "12-36 months (individual pace)",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "quran-translation",
    description:
      "Understand selected Quranic passages through word-by-word and contextual translation study.",
    overview:
      "Students connect with the meaning of the Quran through vocabulary, root words and passage context. The course focuses on short Surahs, daily prayer recitations and selected passages so that recitation becomes more meaningful.",
    audience:
      "Students who can recite the Quran and want to understand its message without depending entirely on a translation.",
    outcomes: [
      "Translate short Surahs and daily prayer recitations accurately",
      "Recognise frequently repeated Quranic vocabulary",
      "Connect passages to their context and central message",
      "Bring greater understanding and focus to daily prayer",
    ],
    modules: [
      {
        title: "Module 1: Prayer Recitations and Surah Al-Fatihah",
        description: "Word-by-word study of daily prayer phrases and the opening chapter.",
      },
      {
        title: "Module 2: Juz Amma Comprehension",
        description: "Translation and vocabulary study of the final 37 Surahs.",
      },
      {
        title: "Module 3: Selected Major Surahs",
        description: "Contextual translation of Surahs such as Yasin, Al-Mulk and Al-Kahf.",
      },
      {
        title: "Module 4: Thematic Passages of Guidance",
        description: "Ayat al-Kursi, moral commands and legal passages studied in context.",
      },
    ],
    texts: ["Word-by-word Quranic lexicon", "Tafsir Usmani selected translations"],
    prerequisites: "Basic Quran reading ability.",
    certificate: "Certificate in Quranic comprehension.",
    duration: "6-9 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "tafseer-ul-quran",
    description:
      "An advanced study of classical Quranic commentary, legal rulings, creed and linguistic analysis.",
    overview:
      "This course guides students through selected passages using major works of Tafsir. Students examine language, context, legal deductions and theological discussions while learning to compare classical scholarly positions.",
    audience:
      "Advanced Islamic studies students, teachers and learners preparing for deeper scholarly study.",
    outcomes: [
      "Read and analyse classical Arabic Tafsir material",
      "Extract legal and ethical lessons from Quranic passages",
      "Connect language, context and theology in interpretation",
      "Compare classical opinions with academic balance",
    ],
    modules: [
      {
        title: "Module 1: Selected Passages from Surah Al-Baqarah",
        description: "Covenants, legislation, fasting and Ayat al-Kursi.",
      },
      {
        title: "Module 2: Verses of Legal Rulings",
        description: "How jurists derive rulings from Quranic text.",
      },
      {
        title: "Module 3: Surah Maryam and Prophetic Narratives",
        description: "Comparative exegesis of mercy, prophecy and moral lessons.",
      },
      {
        title: "Module 4: Classical Exegesis of Juz Amma",
        description: "Eschatology, signs of creation and spiritual reflection.",
      },
    ],
    texts: ["Tafsir Ibn Kathir", "Tafsir al-Jalalayn", "Selected classical Tafsir treatises"],
    prerequisites: "Arabic reading ability and intermediate Tafsir foundations.",
    certificate: "Advanced certificate in classical Tafsir.",
    duration: "9-12 months",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "quranic-sciences-uloom-ul-quran",
    description:
      "Study the classical sciences of the Quran, including revelation, preservation, Qira'at and I'jaz.",
    overview:
      "Students explore the major themes of Ulum al-Quran: revelation, the seven Ahruf, canonical Qira'at, manuscript history, Quranic orthography and the literary miracle of the Quran.",
    audience:
      "Serious students of Islamic scholarship and researchers who want a structured study of Quranic sciences.",
    outcomes: [
      "Explain the seven Ahruf and the canonical Qira'at",
      "Understand the historical preservation and orthography of the Mushaf",
      "Describe the classical doctrine of I'jaz al-Quran",
      "Use the technical vocabulary of major Quranic sciences works",
    ],
    modules: [
      {
        title: "Module 1: Revelation, Ahruf and Qira'at",
        description: "Classical discussions on revelation, variants and authentic chains.",
      },
      {
        title: "Module 2: Mushaf History and Orthography",
        description: "Rasm, diacritics, vocalisation and manuscript preservation.",
      },
      {
        title: "Module 3: Literary Inimitability",
        description: "Linguistic, legislative and unseen dimensions of the Quran's miracle.",
      },
      {
        title: "Module 4: Special Quranic Disciplines",
        description: "Muhkam and Mutashabih, Gharib al-Quran and related topics.",
      },
    ],
    texts: ["Al-Itqan fi Ulum al-Quran by Imam al-Suyuti", "Manahil al-Irfan"],
    prerequisites: "Advanced Arabic reading and introductory Tafsir.",
    certificate: "Certificate in advanced Quranic sciences.",
    duration: "5-6 months",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "quranic-arabic",
    description:
      "Learn Arabic grammar and sentence analysis through direct study of Quranic examples.",
    overview:
      "This course connects Arabic grammar to the Quran. Students study case endings, nominal and verbal sentences, root patterns and rhetorical features by analysing selected verses.",
    audience:
      "Students who want to study Arabic specifically for understanding the Quran.",
    outcomes: [
      "Parse Quranic sentences using classical grammatical terms",
      "Identify subjects, objects and possessive structures",
      "Recognise roots and word patterns in Quranic vocabulary",
      "Appreciate the grammar and word choice behind Quranic expression",
    ],
    modules: [
      {
        title: "Module 1: Nouns, Case Endings and Sentence Types",
        description: "Marfu', Mansub and Majrur markers in Quranic examples.",
      },
      {
        title: "Module 2: Verbs and Derived Forms",
        description: "Verb patterns and the subtle changes they bring to meaning.",
      },
      {
        title: "Module 3: Quranic Sentence Analysis",
        description: "Detailed grammatical breakdown of Al-Fatihah and short Surahs.",
      },
      {
        title: "Module 4: Quranic Idioms and Stylistic Patterns",
        description: "Oaths, rhetorical questions and emphasis in Quranic language.",
      },
    ],
    texts: ["Quranic Language Made Easy", "Selected I'rab al-Quran works"],
    prerequisites: "Basic Arabic reading and foundational vocabulary.",
    certificate: "Certificate in Quranic Arabic syntax.",
    duration: "6-8 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "prophetic-hadith-studies",
    description:
      "A foundational introduction to Hadith, its preservation, authority and place in Islamic life.",
    overview:
      "Students learn what Hadith is, how the Sunnah was preserved, how early collections developed and why Prophetic traditions remain central to Islamic understanding and practice.",
    audience:
      "Beginners, new Muslims and learners who want a clear introduction to the Prophetic tradition.",
    outcomes: [
      "Define Hadith, Sunnah, Isnad and Matn",
      "Understand how narrations were preserved and compiled",
      "Explain the authority of Hadith in law and guidance",
      "Distinguish authentic traditions from unreliable reports",
    ],
    modules: [
      {
        title: "Module 1: Definition and Status of Hadith",
        description: "The Prophet's role as teacher, guide and lawgiver.",
      },
      {
        title: "Module 2: Preservation Among the Companions",
        description: "Memorisation, writing and transmission in the early community.",
      },
      {
        title: "Module 3: The Age of Compilation",
        description: "Musnads, Musannafs and the emergence of the Sahih collections.",
      },
      {
        title: "Module 4: Selected Hadith and Daily Practice",
        description: "Short narrations on intention, character and everyday conduct.",
      },
    ],
    texts: ["An Introduction to the Hadith Literature", "Selected early traditions"],
    prerequisites: "None.",
    certificate: "Certificate in Hadith foundations.",
    duration: "2-3 months",
    level: "Beginner",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "forty-hadith-imam-nawawi",
    description:
      "Study Imam al-Nawawi's forty-two foundational Hadith and the principles they teach.",
    overview:
      "This course reads the famous collection of Imam al-Nawawi with explanation of language, context and lessons. Students study central teachings on faith, worship, character and the purpose of Islamic practice.",
    audience:
      "All students who want a trusted foundational overview of Islamic teachings through Hadith.",
    outcomes: [
      "Understand the commentary and lessons of all forty-two narrations",
      "Identify legal and spiritual principles in each Hadith",
      "Learn key Arabic vocabulary and expressions from the text",
      "Apply Prophetic guidance to contemporary situations",
    ],
    modules: [
      {
        title: "Module 1: Foundations of Faith and Islam",
        description: "Intention, the Hadith of Jibril, pillars of Islam and halal/haram.",
      },
      {
        title: "Module 2: Personal Ethics and Speech",
        description: "Leaving doubt, Ihsan, controlling anger and modesty.",
      },
      {
        title: "Module 3: Righteous Living and Social Justice",
        description: "Steadfastness, charity, oppression and detachment from worldly excess.",
      },
      {
        title: "Module 4: Divine Love and Forgiveness",
        description: "Brotherhood, harmlessness, sanctity of life and Allah's mercy.",
      },
    ],
    texts: ["Al-Arba'in al-Nawawiyyah with classical commentaries"],
    prerequisites: "None. Open to all students.",
    certificate: "Certificate of study in Al-Arba'in al-Nawawiyyah.",
    duration: "4-5 months",
    level: "Beginner",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "riyad-us-saliheen",
    description:
      "Study Imam al-Nawawi's Riyad al-Salihin for character, worship and moral refinement.",
    overview:
      "Riyad al-Salihin gathers authentic Hadith around sincerity, repentance, patience, truthfulness and upright conduct. Students read and discuss these narrations to build a practical framework for character and worship.",
    audience:
      "Students seeking personal growth and moral guidance through primary Prophetic texts.",
    outcomes: [
      "Study authentic Hadith on character and devotion",
      "Understand the context and lessons of each chapter",
      "Build habits of patience, repentance and trust in Allah",
      "Apply Prophetic guidance to family and social life",
    ],
    modules: [
      {
        title: "Module 1: Inner States",
        description: "Sincerity, repentance, patience and truthfulness.",
      },
      {
        title: "Module 2: Devotional Etiquettes",
        description: "Prayer, Dhikr, Quran recitation and fasting.",
      },
      {
        title: "Module 3: Social and Family Rights",
        description: "Parents, kinship, neighbours and care for the vulnerable.",
      },
      {
        title: "Module 4: Everyday Etiquettes",
        description: "Hospitality, travel, clothing and speech.",
      },
    ],
    texts: ["Riyad al-Salihin by Imam al-Nawawi"],
    prerequisites: "Introductory Hadith or Islamic studies.",
    certificate: "Certificate in Prophetic character and etiquette.",
    duration: "6-9 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "shamail-al-tirmidhi",
    description:
      "A devotional study of Imam al-Tirmidhi's Shama'il on the character and daily life of the Prophet Muhammad ﷺ.",
    overview:
      "Students read the classical Shama'il collection to learn about the Prophet's appearance, manners, habits and worship. The course aims to deepen love for the Prophet ﷺ and make his daily example easier to follow.",
    audience:
      "Believers who want to know the Prophet ﷺ more closely and bring his Sunnah into daily life.",
    outcomes: [
      "Understand authentic descriptions of the Prophet's appearance and character",
      "Learn his gentleness, humility and conduct in daily life",
      "Apply Prophetic habits in eating, dress, speech and hospitality",
      "Strengthen love and connection through Salawat and study",
    ],
    modules: [
      {
        title: "Module 1: Description and Seal of Prophethood",
        description: "His noble countenance, hair, stature, fragrance and physical description.",
      },
      {
        title: "Module 2: Clothing, Grooming and Personal Items",
        description: "Prophetic clothing, footwear, ring, turban and daily belongings.",
      },
      {
        title: "Module 3: Manners of Living and Speech",
        description: "Sitting, walking, speaking, laughing, eating and hospitality.",
      },
      {
        title: "Module 4: Worship, Humility and Final Days",
        description: "Night prayer, tears, modesty and the legacy left to the Ummah.",
      },
    ],
    texts: ["Al-Shama'il al-Muhammadiyyah by Imam al-Tirmidhi"],
    prerequisites: "None.",
    certificate: "Certificate in Prophetic attributes and character.",
    duration: "3 months",
    level: "Beginner",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "hadith-sciences-uloom-ul-hadith",
    description:
      "An advanced study of Hadith sciences through the classical framework of Ibn al-Salah.",
    overview:
      "This course examines the principles used to classify, authenticate and study Hadith. Students study narration categories, hidden defects, narrator biographies and the methods scholars used to preserve the Sunnah.",
    audience:
      "Advanced seminary students, researchers and learners preparing for scholarly work in Hadith.",
    outcomes: [
      "Understand the major branches of Hadith science",
      "Analyse chain defects and conflicting narrations",
      "Use the terminology of early Hadith critics",
      "Evaluate narrations with multiple chains and variants",
    ],
    modules: [
      {
        title: "Module 1: Categories of Accepted Traditions",
        description: "Sahih and Hasan criteria and early scholarly variations.",
      },
      {
        title: "Module 2: Categories of Rejected Narrations",
        description: "Hidden defects, narrator bias and anomalous reports.",
      },
      {
        title: "Module 3: Narrator Biographies and Generations",
        description: "Tabaqat, Companions, Mukhadramun and narrator identification.",
      },
      {
        title: "Module 4: Transmission and Scholarly Etiquette",
        description: "Modes of receiving and transmitting Hadith and manuscript conventions.",
      },
    ],
    texts: ["Muqaddimat Ibn al-Salah", "Nukhbat al-Fikar by Ibn Hajar al-Asqalani"],
    prerequisites: "Intermediate Hadith studies and Arabic proficiency.",
    certificate: "Advanced certificate in Ulum al-Hadith.",
    duration: "6-8 months",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "fiqh-of-worship",
    description:
      "A complete study of the rulings of purification, prayer, fasting, zakat and hajj.",
    overview:
      "This course brings the five acts of worship together in one structured programme. Students study validity, common mistakes and practical applications while learning the wisdom behind each ruling.",
    audience:
      "Intermediate students who want a single, organised course on worship-related Fiqh.",
    outcomes: [
      "Explain the conditions and validity of the five pillars of worship",
      "Correct common mistakes in personal and family worship",
      "Understand the wisdom and purpose behind legal rulings",
      "Give sound basic guidance to family and community members",
    ],
    modules: [
      {
        title: "Module 1: Purification and Ablution",
        description: "Medical devices, bandages, prosthetics and practical hygiene questions.",
      },
      {
        title: "Module 2: Prayer and Missed Prayers",
        description: "Complete prayer rules, Qada and prayer during travel or treatment.",
      },
      {
        title: "Module 3: Fasting and Medical Questions",
        description: "Dialysis, insulin, endoscopy and contemporary fasting issues.",
      },
      {
        title: "Module 4: Zakat and Pilgrimage",
        description: "Wealth calculation, estate zakat and practical Hajj arrangements.",
      },
    ],
    texts: ["Al-Fiqh al-Muyassar", "Selected Fiqh al-Ibadat manuals"],
    prerequisites: "Foundational Fiqh.",
    certificate: "Certificate in comprehensive Fiqh of worship.",
    duration: "4-5 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "islamic-transactions",
    description:
      "Study Islamic commercial law and its application to sales, partnerships, leasing and modern business.",
    overview:
      "This course covers the main contract categories in Islamic law and applies them to contemporary commerce. Students examine profit and loss sharing, leasing, debt, e-commerce and common Riba concerns.",
    audience:
      "Business owners, finance professionals, accountants and learners of Islamic commercial law.",
    outcomes: [
      "Analyse modern contracts through classical Fiqh categories",
      "Structure Shariah-compliant partnerships and profit-sharing arrangements",
      "Identify Riba and risk issues in contemporary finance",
      "Understand ethical standards for commercial agreements",
    ],
    modules: [
      {
        title: "Module 1: Sales and Contract Options",
        description: "Conditions of sale, price, warranty and return rights.",
      },
      {
        title: "Module 2: Partnerships and Capital",
        description: "Musharakah, Mudarabah and profit/loss sharing.",
      },
      {
        title: "Module 3: Leasing and Employment",
        description: "Ijarah, service agreements and maintenance responsibilities.",
      },
      {
        title: "Module 4: Modern Commercial Issues",
        description: "Credit cards, e-commerce, dropshipping, cryptocurrency and fintech.",
      },
    ],
    texts: ["Fiqh al-Mu'amalat", "Selected contemporary commercial fatwas"],
    prerequisites: "Basic Fiqh or introduction to business transactions.",
    certificate: "Certificate in Islamic contract law.",
    duration: "5-6 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "mukhtasar-al-quduri",
    description:
      "A guided reading of Mukhtasar al-Quduri, a foundational Hanafi Fiqh text.",
    overview:
      "Students read the concise rulings of al-Quduri and learn how the text organises worship, transactions, family law and disputes. Teacher explanation connects the classical wording to practical understanding.",
    audience:
      "Seminary students and dedicated learners who want structured study of classical Hanafi Fiqh.",
    outcomes: [
      "Read and navigate the classical Arabic text of al-Quduri",
      "Understand worship and transaction rulings in Hanafi Fiqh",
      "Connect rulings to early juristic reasoning",
      "Build a foundation for advanced texts such as Al-Hidayah",
    ],
    modules: [
      {
        title: "Module 1: Worship from Taharah to Hajj",
        description: "A review of worship through al-Quduri's classical wording.",
      },
      {
        title: "Module 2: Marriage, Divorce and Custody",
        description: "Family contracts, guardianship, divorce and related rights.",
      },
      {
        title: "Module 3: Commercial Law",
        description: "Sales, partnerships, agency and leasing.",
      },
      {
        title: "Module 4: Civil Matters and Dietary Rulings",
        description: "Oaths, slaughter, halal consumption and dispute resolution.",
      },
    ],
    texts: ["Mukhtasar al-Quduri by Imam Ahmad al-Quduri"],
    prerequisites: "Introductory Fiqh and intermediate Arabic.",
    certificate: "Intermediate certificate in classical Hanafi Fiqh.",
    duration: "9-12 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "al-hidayah",
    description:
      "An advanced textual study of Al-Hidayah, with legal reasoning and comparative Fiqh analysis.",
    overview:
      "Al-Hidayah is a major work of Hanafi law that explains rulings together with their evidence and reasoning. Students read selected sections and examine how the author compares and defends legal positions.",
    audience:
      "Advanced seminary students, trainee Muftis and learners of classical legal texts.",
    outcomes: [
      "Read and parse the advanced Arabic of Al-Hidayah",
      "Understand comparative legal reasoning between schools",
      "Trace rulings to Quranic and Hadith evidence",
      "Appreciate the structure and depth of Hanafi legal literature",
    ],
    modules: [
      {
        title: "Module 1: Purification and Prayer",
        description: "Evidence and reasoning behind worship-related rulings.",
      },
      {
        title: "Module 2: Marriage and Family Law",
        description: "Comparative discussions on guardianship, marriage and divorce.",
      },
      {
        title: "Module 3: Commercial Reasoning",
        description: "Ownership, risk, sale conditions and financial liability.",
      },
      {
        title: "Module 4: Courts and Judicial Procedure",
        description: "Testimony, judicial ethics and burden of proof.",
      },
    ],
    texts: ["Al-Hidayah Sharh Bidayat al-Mubtadi by Imam al-Marghinani"],
    prerequisites: "Mukhtasar al-Quduri and advanced Arabic.",
    certificate: "Advanced certificate in classical Hanafi jurisprudence.",
    duration: "9-12 months",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "principles-of-islamic-jurisprudence",
    description:
      "Study Usul al-Fiqh: how Islamic legal rulings are derived, interpreted and applied.",
    overview:
      "This course introduces the methodology behind Islamic law. Students study textual commands, consensus, analogy, legal maxims and the ways jurists move from primary sources to practical rulings.",
    audience:
      "Advanced law students, aspiring Muftis and researchers in Islamic legal methodology.",
    outcomes: [
      "Understand how commands and prohibitions shape legal rulings",
      "Explain the conditions and role of scholarly consensus",
      "Analyse analogical reasoning and its effective cause",
      "Compare major approaches to Usul al-Fiqh",
    ],
    modules: [
      {
        title: "Module 1: Language and Legal Meaning",
        description: "General, specific, ambiguous and clear Quranic wording.",
      },
      {
        title: "Module 2: Textual Implications",
        description: "Explicit, implicit, indicative and required meanings of texts.",
      },
      {
        title: "Module 3: Consensus and Analogy",
        description: "Ijma', Qiyas and the pillars of legal reasoning.",
      },
      {
        title: "Module 4: Supplementary Sources",
        description: "Istihsan, Maslahah, Urf and blocking harmful means.",
      },
    ],
    texts: ["Al-Wajiz fi Usul al-Fiqh by Dr. Wahbah al-Zuhayli", "Mabadi' al-Usul"],
    prerequisites: "Intermediate Fiqh and Arabic syntax.",
    certificate: "Certificate in principles of Islamic jurisprudence.",
    duration: "6-8 months",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "contemporary-fiqh-issues",
    description:
      "Apply classical legal principles to modern medicine, technology, finance and minority life.",
    overview:
      "Students examine how contemporary scholars address new questions through established legal methodology. Topics include bioethics, digital assets, artificial intelligence, finance and the Fiqh of Muslim minorities.",
    audience:
      "Professionals, scholars, doctors and students who face modern ethical questions.",
    outcomes: [
      "Understand how contemporary Fiqh councils issue collective rulings",
      "Analyse medical and bioethical questions",
      "Evaluate digital assets and modern commerce through Shariah principles",
      "Apply Islamic guidance to life in non-Muslim majority societies",
    ],
    modules: [
      {
        title: "Module 1: Collective Ijtihad and Fiqh Academies",
        description: "How international councils research and issue contemporary fatwas.",
      },
      {
        title: "Module 2: Bioethics and Medicine",
        description: "End-of-life care, IVF, surrogacy, organ donation and cosmetic procedures.",
      },
      {
        title: "Module 3: Digital Economy and Technology",
        description: "Cryptocurrency, copyright, algorithmic trading and AI responsibility.",
      },
      {
        title: "Module 4: Fiqh of Minorities",
        description: "Voting, civil law, mortgages and civic participation.",
      },
    ],
    texts: [
      "Resolutions of the International Islamic Fiqh Academy",
      "Selected contemporary fatwas",
    ],
    prerequisites: "Intermediate Fiqh and Usul foundations.",
    certificate: "Certificate in contemporary Islamic jurisprudence.",
    duration: "5-6 months",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "islamic-beliefs-aqeedah",
    description:
      "A clear introduction to the core beliefs of Islam according to Ahl al-Sunnah wal-Jama'ah.",
    overview:
      "This course explains the six articles of faith with evidence and traditional commentary. Students study Tawhid, prophecy, the unseen, the afterlife and Divine decree in a way that builds firm understanding.",
    audience:
      "Adult beginners, new Muslims, youth and anyone seeking structured study of Islamic creed.",
    outcomes: [
      "Explain the six pillars of Iman with scriptural evidence",
      "Understand correct Tawhid and what contradicts it",
      "Build confidence in faith through sound theological foundations",
      "Respond to common modern confusions about belief and destiny",
    ],
    modules: [
      {
        title: "Module 1: Iman and Islam",
        description: "Faith, speech, action and the importance of orthodox creed.",
      },
      {
        title: "Module 2: Belief in Allah and Tawhid",
        description: "Lordship, worship, names and attributes without anthropomorphism.",
      },
      {
        title: "Module 3: Angels, Books and Messengers",
        description: "The unseen realm, prophecy and the finality of Muhammad ﷺ.",
      },
      {
        title: "Module 4: The Afterlife and Qadar",
        description: "Barzakh, resurrection, Paradise, Hellfire and Divine decree.",
      },
    ],
    texts: ["Bad' al-Amali by Imam al-Ushi", "Selected Aqa'id primers"],
    prerequisites: "None. Open to all students.",
    certificate: "Certificate in foundational Islamic beliefs.",
    duration: "3 months",
    level: "Beginner",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "aqeedah-al-tahawiyyah",
    description:
      "A classical study of Imam al-Tahawi's creed and mainstream Sunni theological positions.",
    overview:
      "Students read Al-Aqeedah al-Tahawiyyah with explanation of its articles on Allah's attributes, prophecy, the unseen, faith and the Companions. The course presents the text as a balanced summary of early Sunni belief.",
    audience:
      "Intermediate students, teachers and believers seeking rigorous study of classical creed.",
    outcomes: [
      "Understand the text and meaning of al-Tahawiyyah",
      "Explain Sunni positions on transcendence and divine attributes",
      "Balance textual submission with reasoned understanding",
      "Recognise historical deviations from mainstream Sunni creed",
    ],
    modules: [
      {
        title: "Module 1: Divine Unity and Transcendence",
        description: "Allah's eternity, uniqueness and freedom from likeness.",
      },
      {
        title: "Module 2: Prophethood and the Quran",
        description: "Miracles, the Prophet ﷺ, divine speech and the Mi'raj.",
      },
      {
        title: "Module 3: The Unseen and the Hereafter",
        description: "The Throne, angels, intercession, the Basin and the afterlife.",
      },
      {
        title: "Module 4: Faith, Sin and the Companions",
        description: "Iman, major sins, obedience to rulers and love of the Sahabah.",
      },
    ],
    texts: ["Matn al-Aqeedah al-Tahawiyyah", "Selected sharh commentaries"],
    prerequisites: "Foundational Islamic beliefs or equivalent study.",
    certificate: "Certificate in classical Sunni theology (Tahawiyyah).",
    duration: "4 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "arabic-morphology-sarf",
    description:
      "Learn Arabic word formation, root patterns, verb scales and derived nouns.",
    overview:
      "Sarf explains how Arabic builds words from roots. Students study verb conjugation, the ten verb forms, participles and noun patterns so they can recognise and derive meaning more independently.",
    audience:
      "Students who want to understand Arabic vocabulary and conjugate verbs across tenses.",
    outcomes: [
      "Conjugate past, present and imperative verbs",
      "Recognise the ten augmented verb forms and their meanings",
      "Form active and passive participles and nouns of place",
      "Use roots and dictionaries to work out word meanings",
    ],
    modules: [
      {
        title: "Module 1: Roots and Basic Verb Conjugation",
        description: "Past, present, negative and imperative forms.",
      },
      {
        title: "Module 2: The Six Basic Verb Patterns",
        description: "Core triliteral verb forms and their vowel patterns.",
      },
      {
        title: "Module 3: Augmented Verb Forms",
        description: "Forms II to X and the meaning changes they add.",
      },
      {
        title: "Module 4: Irregular Verbs and Dictionary Use",
        description: "Weak, doubled and Hamzated roots with classical dictionary practice.",
      },
    ],
    texts: ["Ilm al-Seeghah", "Tashil al-Sarf"],
    prerequisites: "Basic Arabic reading and introductory grammar.",
    certificate: "Certificate in Arabic morphology (Sarf).",
    duration: "4-5 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "arabic-syntax-nahw",
    description:
      "Study Arabic sentence structure, case endings and the rules that govern classical texts.",
    overview:
      "Nahw develops the ability to read Arabic with grammatical awareness. Students learn parts of speech, sentence types, case endings and the governing factors that determine how words are parsed.",
    audience:
      "Students who want to read classical Islamic texts and understand Quranic sentence structure.",
    outcomes: [
      "Identify subjects, predicates, subjects of verbs and objects",
      "Choose the correct case ending for words in a sentence",
      "Parse simple and intermediate classical Arabic sentences",
      "Read Arabic texts with fewer grammatical errors",
    ],
    modules: [
      {
        title: "Module 1: Parts of Speech and Sentence Types",
        description: "Nouns, verbs, particles and nominal vs verbal sentences.",
      },
      {
        title: "Module 2: Nominative Nouns",
        description: "Subjects, predicates, doers and their substitutes.",
      },
      {
        title: "Module 3: Accusative Nouns",
        description: "Objects, circumstantial accusatives, specification and exceptions.",
      },
      {
        title: "Module 4: Genitive Nouns and Followers",
        description: "Prepositions, Idafah, adjectives, conjunctions and appositives.",
      },
    ],
    texts: ["Al-Ajurrumiyyah", "Tashil al-Nahw"],
    prerequisites: "Basic Arabic reading and foundational vocabulary.",
    certificate: "Certificate in Arabic syntax (Nahw).",
    duration: "5-6 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "conversational-arabic",
    description:
      "Develop practical Arabic speaking skills for everyday conversations and real-life situations.",
    overview:
      "This course uses guided conversation, repetition and correction to build speaking confidence. Students practise introductions, shopping, travel, directions and everyday storytelling in live one-to-one sessions.",
    audience:
      "Students who want to speak Arabic practically and communicate in Arabic-speaking environments.",
    outcomes: [
      "Hold simple conversations with greater confidence",
      "Ask for information, directions and prices",
      "Express preferences, opinions and daily activities",
      "Understand spoken Arabic at a moderate pace",
    ],
    modules: [
      {
        title: "Module 1: Introductions and Small Talk",
        description: "Greetings, family, health and everyday exchanges.",
      },
      {
        title: "Module 2: Market and Food",
        description: "Shopping, bargaining, polite requests and restaurant dialogues.",
      },
      {
        title: "Module 3: Travel and Directions",
        description: "Airports, hotels, transport and asking for help.",
      },
      {
        title: "Module 4: Everyday Situations and Storytelling",
        description: "Hobbies, weekends and narrating simple events.",
      },
    ],
    texts: ["Al-Arabiyyah Bayna Yadayk (conversational chapters)", "Situational dialogues"],
    prerequisites: "Basic Arabic reading and introductory vocabulary.",
    certificate: "Certificate in spoken Arabic fluency.",
    duration: "3-4 months",
    level: "Beginner",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "basic-arabic-grammar-language",
    description:
      "A beginner introduction to Arabic grammar: parts of speech, simple sentences, pronouns and case endings.",
    overview:
      "This course gives new learners the grammar foundations needed to read simple Arabic. Students study nouns, verbs and particles, nominal and verbal sentences, pronouns and basic case endings through guided practice.",
    audience:
      "Absolute beginners and learners who want a clear foundation before intermediate Nahw.",
    outcomes: [
      "Identify the three parts of speech in simple Arabic sentences",
      "Form basic nominal and verbal sentences",
      "Recognise gender, number, definiteness and common pronouns",
      "Apply introductory case endings with teacher support",
    ],
    modules: [
      {
        title: "Module 1: Parts of Speech and Sentence Types",
        description: "Nouns, verbs, particles and the difference between nominal and verbal sentences.",
      },
      {
        title: "Module 2: Nouns, Gender and Number",
        description: "Masculine and feminine nouns, singular, dual and plural forms.",
      },
      {
        title: "Module 3: Nominal Sentences and Pronouns",
        description: "Subject and predicate, personal pronouns and simple descriptive sentences.",
      },
      {
        title: "Module 4: Introduction to Case Endings",
        description: "Basic nominative, accusative and genitive markers in guided examples.",
      },
    ],
    texts: ["Al-Ajurrumiyyah (selected beginner sections)", "Tashil al-Nahw (introductory chapters)"],
    prerequisites: "None.",
    certificate: "Certificate in foundational Arabic grammar.",
    duration: "3 months",
    level: "Beginner",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "quranic-arabic-grammar",
    description:
      "Learn Arabic grammar through Quranic examples, with a focus on sentence analysis and vocabulary.",
    overview:
      "This course applies Arabic grammar directly to the Quran. Students study case endings, verb patterns, sentence types and high-frequency Quranic vocabulary through guided analysis of selected verses.",
    audience:
      "Students who want grammar study that is grounded in the Quran rather than abstract examples.",
    outcomes: [
      "Identify basic grammatical structures in Quranic verses",
      "Understand case endings and their effect on meaning",
      "Recognise roots and common Quranic word patterns",
      "Read selected verses with greater grammatical awareness",
    ],
    modules: [
      {
        title: "Module 1: Quranic Nouns and Case Endings",
        description: "Nominative, accusative and genitive nouns in Quranic examples.",
      },
      {
        title: "Module 2: Quranic Verbs and Patterns",
        description: "Verb forms and meaning changes in selected verses.",
      },
      {
        title: "Module 3: Sentence Analysis in Short Surahs",
        description: "Guided parsing of Al-Fatihah and Juz Amma passages.",
      },
      {
        title: "Module 4: Quranic Vocabulary and Style",
        description: "High-frequency words, emphasis and rhetorical patterns.",
      },
    ],
    texts: ["Quranic Language Made Easy", "Selected I'rab al-Quran works"],
    prerequisites: "Basic Arabic reading and vocabulary.",
    certificate: "Certificate in Quranic Arabic grammar.",
    duration: "6-8 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "arabic-language",
    description:
      "Improve overall Arabic reading, writing and communication through a balanced language programme.",
    overview:
      "This course combines reading, writing, vocabulary and speaking practice. Students work on core language skills while building the confidence to use Arabic in study and daily communication.",
    audience:
      "Learners who want a general Arabic programme rather than a single-skill course.",
    outcomes: [
      "Read voweled Arabic with greater fluency",
      "Write simple Arabic sentences with correct spelling",
      "Build practical vocabulary for everyday use",
      "Communicate in basic Arabic with confidence",
    ],
    modules: [
      {
        title: "Module 1: Reading and Pronunciation",
        description: "Letters, vowels and reading short passages aloud.",
      },
      {
        title: "Module 2: Writing and Spelling",
        description: "Joining letters, spelling rules and simple written exercises.",
      },
      {
        title: "Module 3: Vocabulary and Sentence Building",
        description: "Everyday words, phrases and basic sentence construction.",
      },
      {
        title: "Module 4: Listening and Conversation",
        description: "Guided listening and speaking practice for daily situations.",
      },
    ],
    texts: ["Arabic for Absolute Beginners primer", "Selected reading and writing exercises"],
    prerequisites: "None.",
    certificate: "Certificate in foundational Arabic language.",
    duration: "3-4 months",
    level: "Beginner",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "memorization-of-prophetic-hadith",
    description:
      "Build a structured memorisation routine for selected Prophetic Hadith, with meaning, accuracy and revision.",
    overview:
      "Students memorise authentic Hadith in a planned sequence, learning the wording, narrator, meaning and practical lesson for each narration. Lessons combine new memorisation with regular revision so that selected texts are retained and understood.",
    audience:
      "Students who want to memorise Hadith accurately and apply them in daily life, including beginners with basic reading ability.",
    outcomes: [
      "Memorise selected authentic Hadith with accurate Arabic wording",
      "Understand the meaning and context of each narration",
      "Identify key narrators and basic transmission details",
      "Build a reliable revision routine and apply the lessons in practice",
    ],
    modules: [
      {
        title: "Module 1: Foundations of Hadith Memorisation",
        description: "Accurate reading, repetition techniques and understanding before memorisation.",
      },
      {
        title: "Module 2: Short Narrations on Intention and Character",
        description: "Memorising concise Hadith on intention, honesty, manners and daily conduct.",
      },
      {
        title: "Module 3: Thematic Memorisation",
        description: "Selected narrations on worship, family, social rights and personal ethics.",
      },
      {
        title: "Module 4: Revision, Recitation and Assessment",
        description: "Cumulative revision, oral testing and strengthening weak portions.",
      },
    ],
    texts: ["Selected authentic Hadith collections", "Riyad al-Salihin (selected chapters)"],
    prerequisites: "Basic Quran reading ability.",
    certificate: "Certificate in Hadith memorisation after teacher assessment.",
    duration: "3-4 months",
    level: "Beginner",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "kanz-al-daqaiq",
    description:
      "Study Kanz al-Daqaiq, a concise Hanafi Fiqh text, with explanation of its major rulings and legal language.",
    overview:
      "Kanz al-Daqaiq is a compact but comprehensive Hanafi matn. Students read its chapters in sequence, learn its terminology and examine how concise legal rulings are structured across worship, family law, transactions and judicial matters.",
    audience:
      "Intermediate and advanced students who have studied foundational Hanafi Fiqh and want direct engagement with a classical matn.",
    outcomes: [
      "Read and understand the core text of Kanz al-Daqaiq",
      "Explain major Hanafi rulings across worship and transactions",
      "Recognise the legal terminology used in classical Fiqh manuals",
      "Build a strong base for advanced commentaries and comparative study",
    ],
    modules: [
      {
        title: "Module 1: Worship and Purification",
        description: "Taharah, prayer, zakat, fasting and hajj according to the matn.",
      },
      {
        title: "Module 2: Family Law",
        description: "Marriage, divorce, custody and related family rights.",
      },
      {
        title: "Module 3: Transactions and Oaths",
        description: "Sales, partnerships, financial dealings and binding oaths.",
      },
      {
        title: "Module 4: Judicial Matters and Penalties",
        description: "Court rulings, testimony, inheritance and legal penalties.",
      },
    ],
    texts: [
      "Kanz al-Daqaiq by Imam Abu al-Barakat al-Nasafi",
      "Selected classical commentaries",
    ],
    prerequisites: "Mukhtasar al-Quduri or equivalent Hanafi Fiqh; intermediate Arabic.",
    certificate: "Certificate in classical Hanafi Fiqh (Kanz al-Daqaiq).",
    duration: "9-12 months",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "sharh-al-wiqayah",
    description:
      "An advanced reading of Sharh al-Wiqayah with Hanafi legal reasoning, evidence and commentary.",
    overview:
      "This course studies Sharh al-Wiqayah, a detailed commentary on a concise Hanafi legal text. Students work through selected chapters line by line, examining rulings, proofs, objections and the reasoning behind each position.",
    audience:
      "Advanced Fiqh students, trainee Muftis and readers who have completed foundational Hanafi matn studies.",
    outcomes: [
      "Read and parse advanced Hanafi legal commentary",
      "Understand how rulings are proved and defended",
      "Compare positions within Hanafi law and related reasoning",
      "Prepare for deeper textual study and independent research",
    ],
    modules: [
      {
        title: "Module 1: Worship and Purification",
        description: "Selected chapters on Taharah, prayer, zakat, fasting and hajj.",
      },
      {
        title: "Module 2: Marriage, Divorce and Family Rights",
        description: "Legal commentary on marriage contracts, divorce, custody and maintenance.",
      },
      {
        title: "Module 3: Commercial and Financial Transactions",
        description: "Sales, partnerships, leasing, debt and related contractual issues.",
      },
      {
        title: "Module 4: Judicial Procedure and Penalties",
        description: "Testimony, court ethics, disputes and prescribed penalties.",
      },
    ],
    texts: [
      "Wiqayat al-Riwayah (classical Hanafi matn)",
      "Sharh al-Wiqayah (classical commentary)",
    ],
    prerequisites: "Kanz al-Daqaiq or Mukhtasar al-Quduri and advanced Arabic.",
    certificate: "Advanced certificate in Hanafi legal commentary.",
    duration: "9-12 months",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "hidayat-al-nahw",
    description:
      "A clear primer in Arabic syntax covering parts of speech, sentence structure and basic case endings.",
    overview:
      "Hidayat al-Nahw introduces Arabic grammar in a gradual sequence. Students learn the parts of speech, nominal and verbal sentences, the main case categories and the particles that affect word endings.",
    audience:
      "Students who have completed basic Arabic reading and want a structured introduction to Nahw.",
    outcomes: [
      "Identify the parts of speech and sentence types",
      "Understand the main nominative, accusative and genitive categories",
      "Parse simple Arabic sentences with correct case endings",
      "Prepare for intermediate and advanced Nahw texts",
    ],
    modules: [
      {
        title: "Module 1: Words and Sentence Types",
        description: "Nouns, verbs, particles and the structure of nominal and verbal sentences.",
      },
      {
        title: "Module 2: Nominative Nouns",
        description: "Subjects, predicates, doers and their substitutes.",
      },
      {
        title: "Module 3: Accusative Nouns",
        description: "Objects, circumstantial expressions and related accusative structures.",
      },
      {
        title: "Module 4: Genitive Nouns and Followers",
        description: "Prepositions, Idafah, adjectives, conjunctions and appositives.",
      },
    ],
    texts: ["Hidayat al-Nahw (classical primer)", "Selected beginner commentaries"],
    prerequisites: "Basic Arabic reading and introductory grammar.",
    certificate: "Certificate in foundational Arabic syntax.",
    duration: "3-4 months",
    level: "Intermediate",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "al-kafiyah",
    description:
      "An advanced study of Ibn al-Hajib's Al-Kafiyah, covering detailed Arabic syntax and grammatical analysis.",
    overview:
      "Al-Kafiyah is a major classical Nahw text known for its precision and depth. Students study its chapters on inflection, governing agents, sentence analysis and the particles that shape Arabic meaning.",
    audience:
      "Advanced Arabic students who have completed a foundational Nahw text and are ready for classical grammatical analysis.",
    outcomes: [
      "Read and analyse advanced Arabic grammatical text",
      "Understand governing agents and inflection in detail",
      "Parse complex sentences with confidence",
      "Prepare for the commentary tradition, including Sharh Mulla Jami",
    ],
    modules: [
      {
        title: "Module 1: Introduction to Grammar and Inflection",
        description: "Definitions, word categories and the principles of grammatical change.",
      },
      {
        title: "Module 2: Governing Agents and Nominative Structures",
        description: "Subjects, predicates, verbal agents and related nominative categories.",
      },
      {
        title: "Module 3: Accusative and Genitive Structures",
        description: "Objects, exceptions, prepositions, Idafah and dependent nouns.",
      },
      {
        title: "Module 4: Verbs, Particles and Advanced Analysis",
        description: "Verb structures, particles, conditional sentences and complex parsing.",
      },
    ],
    texts: ["Al-Kafiyah fi al-Nahw by Ibn al-Hajib", "Selected classical commentaries"],
    prerequisites: "Hidayat al-Nahw or equivalent intermediate Nahw; Arabic morphology.",
    certificate: "Certificate in advanced Arabic syntax (Al-Kafiyah).",
    duration: "9-12 months",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
  {
    slug: "sharh-mulla-jami",
    description:
      "A commentary-level study of Al-Kafiyah through Mulla Jami's Sharh, with detailed grammatical analysis.",
    overview:
      "Sharh Mulla Jami is a well-known commentary on Ibn al-Hajib's Al-Kafiyah. Students read the commentary closely, examining grammatical definitions, evidences, objections and the reasoning behind each rule.",
    audience:
      "Advanced Nahw students, teachers and researchers who have completed Al-Kafiyah or equivalent study.",
    outcomes: [
      "Read and follow the commentary on Al-Kafiyah",
      "Understand grammatical evidence and scholarly debate",
      "Analyse complex sentence structures with precision",
      "Develop the skills needed for independent study of classical Nahw works",
    ],
    modules: [
      {
        title: "Module 1: Commentary Method and Grammatical Definitions",
        description: "How Mulla Jami explains the text, defines terms and presents evidence.",
      },
      {
        title: "Module 2: Nominative Structures and Governing Agents",
        description: "Close reading of selected chapters on nominative nouns and their agents.",
      },
      {
        title: "Module 3: Accusative and Genitive Structures",
        description: "Detailed analysis of objects, prepositions, Idafah and related discussions.",
      },
      {
        title: "Module 4: Verbs, Particles and Advanced Discussions",
        description: "Selected advanced topics, objections and comparative grammatical positions.",
      },
    ],
    texts: ["Al-Kafiyah by Ibn al-Hajib", "Sharh Mulla Jami by Abd al-Rahman al-Jami"],
    prerequisites: "Al-Kafiyah or equivalent advanced Nahw.",
    certificate: "Advanced certificate in classical Arabic syntax commentary.",
    duration: "9-12 months",
    level: "Advanced",
    format: "1-on-1 online",
    language: "English and Urdu, with Arabic terminology",
  },
];

export const courseTeachers: Record<string, string> = {
  "noorani-qaida": "ustadha-hafsa-anwar",
  "quran-reading-nazra": "ubaid-ur-rehman",
  "tajweed-ul-quran": "hammad-ullah",
  "hifz-ul-quran": "hammad-ullah",
  "quran-translation": "ubaid-ur-rehman",
  "tafseer-ul-quran": "hammad-ullah",
  "quranic-sciences-uloom-ul-quran": "hammad-ullah",
  "quranic-arabic": "quran-tajweed-instructor",
  "prophetic-hadith-studies": "ubaid-ur-rehman",
  "forty-hadith-imam-nawawi": "ubaid-ur-rehman",
  "riyad-us-saliheen": "ubaid-ur-rehman",
  "shamail-al-tirmidhi": "hammad-ullah",
  "memorization-of-prophetic-hadith": "ubaid-ur-rehman",
  "hadith-sciences-uloom-ul-hadith": "ubaid-ur-rehman",
  "fiqh-of-worship": "ubaid-ur-rehman",
  "islamic-transactions": "hammad-ullah",
  "mukhtasar-al-quduri": "hammad-ullah",
  "kanz-al-daqaiq": "hammad-ullah",
  "al-hidayah": "hammad-ullah",
  "sharh-al-wiqayah": "hammad-ullah",
  "principles-of-islamic-jurisprudence": "hammad-ullah",
  "contemporary-fiqh-issues": "hammad-ullah",
  "islamic-beliefs-aqeedah": "ubaid-ur-rehman",
  "aqeedah-al-tahawiyyah": "hammad-ullah",
  "arabic-morphology-sarf": "quran-tajweed-instructor",
  "arabic-syntax-nahw": "quran-tajweed-instructor",
  "hidayat-al-nahw": "quran-tajweed-instructor",
  "al-kafiyah": "quran-tajweed-instructor",
  "sharh-mulla-jami": "quran-tajweed-instructor",
  "basic-arabic-grammar-language": "ubaid-ur-rehman",
  "quranic-arabic-grammar": "quran-tajweed-instructor",
  "conversational-arabic": "ubaid-ur-rehman",
  "arabic-language": "ubaid-ur-rehman",
};
