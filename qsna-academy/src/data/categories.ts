import type { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "quran-studies",
    slug: "quran-studies",
    name: "Uloom-ul-Quran (Quranic Science)",
    nameUrdu: "قرآن مجید و قرآنی علوم",
    description:
      "Courses on Quran recitation, memorisation, translation, tafsir and Quranic Arabic.",
    ayahId: "quran-studies-ayah",
    hadithId: "quran-studies-hadith",
  },
  {
    id: "hadith-sunnah",
    slug: "hadith-sunnah",
    name: "Uloom-ul-Hadith (Hadith Science)",
    nameUrdu: "احادیث و علوم حدیث",
    description:
      "Courses on Prophetic Hadith, its memorisation and the sciences of Hadith.",
    ayahId: "hadith-sunnah-ayah",
    hadithId: "hadith-sunnah-hadith",
  },
  {
    id: "fiqh-shariah",
    slug: "fiqh-shariah",
    name: "Fiqh & Islamic Jurisprudence",
    nameUrdu: "فقہ و اصول فقہ",
    description:
      "Eight courses on Fiqh, worship, transactions and the classical texts of Islamic jurisprudence.",
    ayahId: "fiqh-shariah-ayah",
    hadithId: "fiqh-shariah-hadith",
  },
  {
    id: "aqeedah",
    slug: "aqeedah",
    name: "Islamic Aqeedah",
    nameUrdu: "اسلامی عقائد",
    description: "Two courses on Islamic beliefs and the classical Aqeedah text of Imam al-Tahawi.",
    ayahId: "aqeedah-ayah",
    hadithId: "aqeedah-hadith",
  },
  {
    id: "arabic-nahw",
    slug: "arabic-nahw",
    name: "Arabic Syntax (Nahw)",
    nameUrdu: "علم النحو",
    description: "Four courses on Arabic syntax (Nahw), from foundations to classical texts.",
    ayahId: "arabic-nahw-ayah",
    hadithId: "arabic-nahw-hadith",
  },
  {
    id: "arabic-language",
    slug: "arabic-language",
    name: "Arabic Language & Grammar",
    nameUrdu: "عربی زبان و گرامر",
    description:
      "Courses on Arabic grammar, morphology, Quranic Arabic and conversational Arabic.",
    ayahId: "arabic-language-ayah",
    hadithId: "arabic-language-hadith",
  },
];
