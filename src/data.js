// Зураг солих бол public/ хавтсанд зургаа хийгээд img: "/zurag.jpg" гэж бичнэ
export const img = (tag, n) => `https://loremflickr.com/700/700/${tag}?lock=${n}`;

export const categories = ["Бүгд", "Гоёл чимэглэл", "Эсгий урлал", "Гэр ахуй"];

export const products = [
  { id: 1, name: "Мөнгөн ээмэг", cat: "Гоёл чимэглэл", price: 85000, img: img("earrings", 3), desc: "Гараар давтаж хийсэн, уламжлалт угалзтай ээмэг." },
  { id: 2, name: "Сувдан хүзүүний зүүлт", cat: "Гоёл чимэглэл", price: 62000, img: img("necklace", 5), desc: "Нэг бүрчлэн хэлхсэн зүүлт." },
  { id: 3, name: "Сүлжмэл бугуйвч", cat: "Гоёл чимэглэл", price: 18000, img: img("bracelet", 7), desc: "Өнгийн утсаар сүлжсэн, хэмжээ тохируулдаг." },
  { id: 4, name: "Эсгий углааш", cat: "Эсгий урлал", price: 35000, img: img("felt", 2), desc: "Цэвэр хонины ноосоор хийсэн дулаан углааш." },
  { id: 5, name: "Эсгий тоглоом", cat: "Эсгий урлал", price: 22000, img: img("felt,toy", 4), desc: "Хүүхдэд ээлтэй, гараар оёсон тоглоом." },
  { id: 6, name: "Шавар аяга", cat: "Гэр ахуй", price: 28000, img: img("pottery", 6), desc: "Дугуй дээр урласан, паалантай аяга." },
  { id: 7, name: "Үнэрт лаа", cat: "Гэр ахуй", price: 24000, img: img("candle", 8), desc: "Байгалийн лаваар цутгасан лаа." },
  { id: 8, name: "Сүлжмэл сагс", cat: "Гэр ахуй", price: 40000, img: img("basket", 9), desc: "Гараар сүлжсэн бат бөх сагс." },
];

export const money = (n) => n.toLocaleString("en-US") + "₮";
