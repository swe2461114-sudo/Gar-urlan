// Зургууд public/images/ хавтсанд байна
export const photo = (file) => `${import.meta.env.BASE_URL}images/${file}`;

// http-ээр эхэлбэл интернэт хаяг, үгүй бол public/images доторх файл
export const link = (src) => (src.startsWith("http") ? src : photo(src));

// Зураг олдохгүй үед харуулах хоосон дүрс
export const fallback =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'><rect width='4' height='3' fill='%23f2b134'/><circle cx='2' cy='1.5' r='.8' fill='%23a8324a'/></svg>";

export const categories = ["Бүгд", "Гоёл чимэглэл", "Эсгий урлал", "Гэр ахуй"];

export const products = [
  { id: 1, name: "Мөнгөн ээмэг", cat: "Гоёл чимэглэл", price: 85000, img: link("https://cdn.shop.mn/uploads/6665edd01ec6bcc4adb4d19ab240c2b1.png"), desc: "Гараар давтаж хийсэн, уламжлалт угалзтай ээмэг." },
  { id: 2, name: "Сувдан хүзүүний зүүлт", cat: "Гоёл чимэглэл", price: 62000, img: link("https://cdnp.cody.mn/spree/images/1136642/large/PTKNLVO3143.png"), desc: "Нэг бүрчлэн хэлхсэн зүүлт." },
  { id: 3, name: "Сүлжмэл бугуйвч", cat: "Гоёл чимэглэл", price: 18000, img: link("https://resource4.sodonsolution.org/unuudur/uploads/soyol_urlag/13.jpg"), desc: "Өнгийн утсаар сүлжсэн, хэмжээ тохируулдаг." },
  { id: 4, name: "Эсгий углааш", cat: "Эсгий урлал", price: 35000, img: link("https://cdnp.cody.mn/spree/images/2927857/large/4-1.jpg?1742780730"), desc: "Цэвэр хонины ноосоор хийсэн дулаан углааш." },
  { id: 5, name: "Эсгий тоглоом", cat: "Эсгий урлал", price: 22000, img: link("https://cdn.zochil.shop/0c15a0a3-1d8b-4881-8b44-bedecbabe2ab_t700.jpg"), desc: "Хүүхдэд ээлтэй, гараар оёсон тоглоом." },
  { id: 6, name: "Шавар аяга", cat: "Гэр ахуй", price: 28000, img: link("https://cdn.greensoft.mn/cache/images/6/4/6/1/f/6461fefbe6d26590b04a66ee5173c77ef5c90ff7.jpg"), desc: "Дугуй дээр урласан, паалантай аяга." },
  { id: 7, name: "Үнэрт лаа", cat: "Гэр ахуй", price: 24000, img: link("https://cdn.greensoft.mn/cache/images/6/4/6/1/f/6461fefbe6d26590b04a66ee5173c77ef5c90ff7.jpg"), desc: "Байгалийн лаваар цутгасан лаа." },
  { id: 8, name: "Сүлжмэл сагс", cat: "Гэр ахуй", price: 40000, img: link("https://cdn.greensoft.mn/cache/images/6/4/6/1/f/6461fefbe6d26590b04a66ee5173c77ef5c90ff7.jpg"), desc: "Гараар сүлжсэн бат бөх сагс." },
];

export const money = (n) => n.toLocaleString("en-US") + "₮";