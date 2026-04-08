import {
  Scissors,
  Brush,
  SprayCan,
  Sparkles,
  Baby,
  UserRound,
  Droplets,
  Flame,
  CircleDot,
} from "lucide-react";

export const BOOKING_URL =
  "https://book.squareup.com/appointments/zwbr1g6n4yqqbv/location/LS8MEAR40C3ZA/services";

export const LOGO_URL =
  "https://seller-brand-assets-f.squarecdn.com/MLRT7G4Q6SMHJ/9708dcdb08813e418eadb69b5a96c591.png?height=250";

export const SOCIAL = {
  instagram: "https://www.instagram.com/Nourcuts1",
  facebook:
    "https://www.facebook.com/profile.php?id=100063522522232",
  whatsapp: "https://wa.me/15194947872",
};

export const services = [
  {
    icon: Scissors,
    nameEn: "Haircut",
    nameAr: "قص شعر",
    descEn: "Precision styles & fades",
    descAr: "قصات دقيقة وفيد احترافي",
    price: "$34.99",
    priceAr: "٣٤.٩٩$",
  },
  {
    icon: Brush,
    nameEn: "Beard Trim",
    nameAr: "تحديد لحية",
    descEn: "Shaping & line-ups",
    descAr: "تحديد وتشكيل اللحية بدقة",
    price: "$29.99",
    priceAr: "٢٩.٩٩$",
  },
  {
    icon: Flame,
    nameEn: "Haircut & Beard Combo",
    nameAr: "باقة الحلاقة واللحية",
    descEn: "The full experience",
    descAr: "التجربة الكاملة",
    price: "$44.99",
    priceAr: "٤٤.٩٩$",
  },
  {
    icon: Sparkles,
    nameEn: "Facial Treatment",
    nameAr: "تنظيف بشرة",
    descEn: "Hot towel & exfoliation",
    descAr: "فوطة ساخنة وتقشير",
    price: "$29.99",
    priceAr: "٢٩.٩٩$",
  },
  {
    icon: SprayCan,
    nameEn: "Hot Towel Shave",
    nameAr: "حلاقة بالموس وفوطة ساخنة",
    descEn: "Straight razor finish",
    descAr: "حلاقة بالموس الكلاسيكي",
    price: "$29.99",
    priceAr: "٢٩.٩٩$",
  },
  {
    icon: Droplets,
    nameEn: "Shampoo & Styling",
    nameAr: "غسيل وتسريح",
    descEn: "Premium wash, condition, and style",
    descAr: "غسيل فاخر وبلسم وتصفيف",
    price: "$19.99",
    priceAr: "١٩.٩٩$",
  },
  {
    icon: Baby,
    nameEn: "Kids Haircut",
    nameAr: "حلاقة أطفال",
    descEn: "Gentle and fun haircuts for kids",
    descAr: "قصات شعر لطيفة وممتعة للأطفال",
    price: "$24.99",
    priceAr: "٢٤.٩٩$",
  },
  {
    icon: UserRound,
    nameEn: "Senior Haircut",
    nameAr: "حلاقة كبار السن",
    descEn: "Comfortable and classic cuts for seniors",
    descAr: "قصات مريحة وكلاسيكية لكبار السن",
    price: "$24.99",
    priceAr: "٢٤.٩٩$",
  },
  {
    icon: CircleDot,
    nameEn: "Wax Hair Removal",
    nameAr: "إزالة شعر بالشمع",
    descEn: "Brows, nose, ears, face",
    descAr: "حواجب، أنف، أذن، وجه",
    price: "$19.99",
    priceAr: "١٩.٩٩$",
  },
];

const BASE = import.meta.env.BASE_URL + "gallery/";

export const portfolioItems = [
  {
    titleEn: "Clean Fade",
    titleAr: "فيد نظيف",
    category: "Fade",
    image: BASE + "fade.PNG",
  },
  {
    titleEn: "Beard Sculpting",
    titleAr: "نحت اللحية",
    category: "Beard",
    image: BASE + "beard.PNG",
  },
  {
    titleEn: "Textured Crop",
    titleAr: "كروب عصري",
    category: "Modern",
    image: BASE + "03AF06C9-B6CC-4871-AE28-E144EE7C4F23.PNG",
  },
  {
    titleEn: "Skin Fade",
    titleAr: "سكن فيد",
    category: "Fade",
    image: BASE + "32581060-9C8D-41B9-8C81-7E7BE32EAEBF.JPG",
  },
  {
    titleEn: "Slick Back",
    titleAr: "سليك باك",
    category: "Classic",
    image: BASE + "33EACEF7-8BF2-4D26-94B7-0F330E0AB95C.PNG",
  },
  {
    titleEn: "Facial Treatment",
    titleAr: "علاج البشرة",
    category: "Grooming",
    image: BASE + "6417DE48-7B12-4B7A-BDC1-9C33C3E8F649.PNG",
  },
  {
    titleEn: "Line Design",
    titleAr: "تصميم خطوط",
    category: "Creative",
    image: BASE + "F9443C5D-C732-46B9-B643-2F0F125C16DA.PNG",
  },
];

export const testimonials = [
  {
    nameEn: "James Mitchell",
    nameAr: "جيمس ميتشل",
    roleEn: "Business Executive",
    roleAr: "مدير أعمال",
    textEn:
      "Nour Cuts is hands down the best barbershop I've ever been to. The attention to detail is unmatched, and I always leave feeling like a million bucks.",
    textAr:
      "نور كتس هو أفضل صالون حلاقة زرته على الإطلاق. الاهتمام بالتفاصيل لا مثيل له، وأغادر دائمًا وأنا أشعر بالتميز.",
    rating: 5,
  },
  {
    nameEn: "Omar Hassan",
    nameAr: "عمر حسن",
    roleEn: "Software Engineer",
    roleAr: "مهندس برمجيات",
    textEn:
      "I've been coming here for over a year now. The consistency is remarkable — every cut is as perfect as the first. The atmosphere is incredible too.",
    textAr:
      "أتردد على هذا المكان منذ أكثر من عام. الاتساق رائع — كل قصة مثالية كالأولى. الأجواء رائعة أيضًا.",
    rating: 5,
  },
  {
    nameEn: "David Kim",
    nameAr: "ديفيد كيم",
    roleEn: "Creative Director",
    roleAr: "مدير إبداعي",
    textEn:
      "As someone who's particular about their appearance, finding Nour Cuts was a game-changer. They understand exactly what I want every single time.",
    textAr:
      "كشخص يهتم بمظهره، كان اكتشاف نور كتس نقطة تحول. يفهمون بالضبط ما أريده في كل مرة.",
    rating: 5,
  },
];
