import {
  Scissors,
  Brush,
  SprayCan,
  Sparkles,
  Crown,
  Flame,
} from "lucide-react";

export const CALENDLY_URL = "https://calendly.com/your-barbershop/appointment";

export const services = [
  {
    icon: Scissors,
    nameEn: "Classic Haircut",
    nameAr: "قصة كلاسيكية",
    descEn: "Precision cut with hot towel and styling",
    descAr: "قصة دقيقة مع منشفة ساخنة وتصفيف",
    price: "$35",
    priceAr: "٣٥$",
    duration: "45 min",
    durationAr: "٤٥ دقيقة",
  },
  {
    icon: Crown,
    nameEn: "Royal Fade",
    nameAr: "فيد ملكي",
    descEn: "Skin fade with detailed lineup and design",
    descAr: "فيد مع تحديد دقيق وتصميم",
    price: "$45",
    priceAr: "٤٥$",
    duration: "60 min",
    durationAr: "٦٠ دقيقة",
  },
  {
    icon: Brush,
    nameEn: "Beard Sculpting",
    nameAr: "نحت اللحية",
    descEn: "Shape, trim, and hot towel treatment",
    descAr: "تشكيل وقص وعلاج بالمنشفة الساخنة",
    price: "$30",
    priceAr: "٣٠$",
    duration: "30 min",
    durationAr: "٣٠ دقيقة",
  },
  {
    icon: SprayCan,
    nameEn: "Hair Coloring",
    nameAr: "صبغ الشعر",
    descEn: "Premium dye with nourishing treatment",
    descAr: "صبغة فاخرة مع علاج مغذي",
    price: "$60",
    priceAr: "٦٠$",
    duration: "90 min",
    durationAr: "٩٠ دقيقة",
  },
  {
    icon: Sparkles,
    nameEn: "Deluxe Facial",
    nameAr: "فيشل فاخر",
    descEn: "Deep cleanse, exfoliation, and moisturizing",
    descAr: "تنظيف عميق وتقشير وترطيب",
    price: "$50",
    priceAr: "٥٠$",
    duration: "60 min",
    durationAr: "٦٠ دقيقة",
  },
  {
    icon: Flame,
    nameEn: "The Full Royal",
    nameAr: "الباقة الملكية",
    descEn: "Haircut, beard, facial — the complete experience",
    descAr: "قصة شعر ولحية وفيشل — التجربة الكاملة",
    price: "$99",
    priceAr: "٩٩$",
    duration: "120 min",
    durationAr: "١٢٠ دقيقة",
  },
];

export const portfolioItems = [
  {
    titleEn: "Clean Fade",
    titleAr: "فيد نظيف",
    category: "Fade",
  },
  {
    titleEn: "Classic Pompadour",
    titleAr: "بومبادور كلاسيكي",
    category: "Classic",
  },
  {
    titleEn: "Beard Design",
    titleAr: "تصميم لحية",
    category: "Beard",
  },
  {
    titleEn: "Textured Crop",
    titleAr: "كروب محاكي",
    category: "Modern",
  },
  {
    titleEn: "Slick Back",
    titleAr: "سليك باك",
    category: "Classic",
  },
  {
    titleEn: "Buzz Cut Art",
    titleAr: "فن الباز كت",
    category: "Creative",
  },
];

export const testimonials = [
  {
    nameEn: "James Mitchell",
    nameAr: "جيمس ميتشل",
    roleEn: "Business Executive",
    roleAr: "مدير أعمال",
    textEn:
      "The Royal Cut is hands down the best barbershop I've ever been to. The attention to detail is unmatched, and I always leave feeling like a million bucks.",
    textAr:
      "ذا رويال كت هو أفضل صالون حلاقة زرته على الإطلاق. الاهتمام بالتفاصيل لا مثيل له، وأغادر دائمًا وأنا أشعر بالتميز.",
    rating: 5,
  },
  {
    nameEn: "Omar Hassan",
    nameAr: "عمر حسن",
    roleEn: "Software Engineer",
    roleAr: "مهندس برمجيات",
    textEn:
      "I've been coming here for over two years now. The consistency is remarkable — every cut is as perfect as the first. The atmosphere is incredible too.",
    textAr:
      "أتردد على هذا المكان منذ أكثر من عامين. الاتساق رائع — كل قصة مثالية كالأولى. الأجواء رائعة أيضًا.",
    rating: 5,
  },
  {
    nameEn: "David Kim",
    nameAr: "ديفيد كيم",
    roleEn: "Creative Director",
    roleAr: "مدير إبداعي",
    textEn:
      "As someone who's particular about their appearance, finding The Royal Cut was a game-changer. They understand exactly what I want every single time.",
    textAr:
      "كشخص يهتم بمظهره، كان اكتشاف ذا رويال كت نقطة تحول. يفهمون بالضبط ما أريده في كل مرة.",
    rating: 5,
  },
];

export const stats = [
  { value: "15+", keyEn: "experience", keyAr: "experience" },
  { value: "5000+", keyEn: "clients", keyAr: "clients" },
  { value: "12", keyEn: "awards", keyAr: "awards" },
  { value: "4.9", keyEn: "rating", keyAr: "rating" },
];
