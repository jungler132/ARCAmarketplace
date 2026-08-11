import bcrypt from "bcryptjs";
import { prisma } from "./db.js";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=90`;

/** Проверенные Unsplash-фото (ротация) */
const PHOTOS = [
  "photo-1595777457583-95e059d581b8",
  "photo-1515372039744-b8f02a3ae446",
  "photo-1566174053879-31528523f8ae",
  "photo-1572804013309-59a88b7e92f1",
  "photo-1496747611176-843222e1e57c",
  "photo-1585487000160-6ebcfceb0d03",
  "photo-1539008835657-9e8e9680c956",
  "photo-1509631179647-0177331693ae",
  "photo-1612336307429-8a898d10e223",
  "photo-1596783074918-c84cb06531ca",
  "photo-1524504388940-b1c1722653e1",
  "photo-1581044777550-4cfa60707c03",
  "photo-1529139574466-a303027c1d8b",
  "photo-1539109136881-3be0616acf4b",
  "photo-1495385794356-15371f348c31",
  "photo-1502716119720-b23a93e5fe1b",
  "photo-1475180098004-ca77a66827be",
  "photo-1517841905240-472988babdf9",
  "photo-1469334031218-e382a71b716b",
  "photo-1529626455594-4ff0802cfb7e",
  "photo-1488426862026-3ee34a7d66df",
  "photo-1490481651871-ab68de25d43d",
  "photo-1583391733956-3750e0ff4e8b",
  "photo-1567401893414-76b7b1e5a7a5",
  "photo-1583496661160-fb5886a0aaaa",
  "photo-1594633313593-bab3825d0caf",
  "photo-1551163943-3f6a855d1153",
  "photo-1594938298603-c8148c4dae35",
  "photo-1594633312681-425c7b97ccd1",
  "photo-1610030469983-98e550d6193c",
  "photo-1617019114583-affb34d1b3cd",
  "photo-1564257631407-4deb1f99d992",
  "photo-1483985988355-763728e1935b",
  "photo-1543163521-1bf539c55dd2",
  "photo-1515347619252-60a4bf4fff4f",
  "photo-1608256246200-53e635b5b65f",
];

type SeedItem = {
  name: string;
  brand: string;
  category: string;
  size: string;
  color: string;
  price: number;
  inStock: boolean;
  description: string;
  material: string;
  tags: string[];
  imageUrl: string;
  storeKey: string;
};

function pickPhoto(i: number) {
  return img(PHOTOS[i % PHOTOS.length]);
}

const clothes: SeedItem[] = [
  // —— Платья ——
  {
    name: "Шёлковое мини на бретелях",
    brand: "Арка",
    category: "платье",
    size: "S",
    color: "шампань",
    price: 89,
    inStock: true,
    material: "100% шёлк",
    tags: ["мини", "шёлк", "вечер", "бестселлер"],
    description:
      "Шёлковое мини на тонких бретелях — лёгкое, скользящее по телу. Силуэт подчёркивает фигуру без жёсткой конструкции. Идеально для вечера с босоножками или ботфортами.",
    imageUrl: pickPhoto(0),
    storeKey: "arca",
  },
  {
    name: "Чёрное облегающее мини",
    brand: "Зара",
    category: "платье",
    size: "M",
    color: "чёрный",
    price: 59.99,
    inStock: true,
    material: "95% вискоза, 5% эластан",
    tags: ["мини", "облегающее", "маленькое чёрное", "клуб"],
    description:
      "Классическое облегающее чёрное мини. Стрейч-ткань держит форму и не сковывает движение. Днём — с пиджаком, ночью — соло.",
    imageUrl: pickPhoto(1),
    storeKey: "arca",
  },
  {
    name: "Красное коктейльное мини",
    brand: "Манго",
    category: "платье",
    size: "S",
    color: "красный",
    price: 74.5,
    inStock: true,
    material: "Полиэстер с подкладкой",
    tags: ["мини", "коктейль", "красный", "вечер"],
    description:
      "Яркое коктейльное мини для особых выходов. Насыщенный красный, длина выше колена — акцент вечера без лишних деталей.",
    imageUrl: pickPhoto(2),
    storeKey: "nocturne",
  },
  {
    name: "Атласное платье с открытой спиной",
    brand: "Арка",
    category: "платье",
    size: "XS",
    color: "бордовый",
    price: 112,
    inStock: true,
    material: "Атлас на подкладке",
    tags: ["мини", "открытая спина", "атлас", "дерзкое"],
    description:
      "Атласное платье с глубоким вырезом на спине и высоким боковым разрезом. Ткань ловит свет — силуэт смелый, но собранный.",
    imageUrl: pickPhoto(3),
    storeKey: "arca",
  },
  {
    name: "Белое кружевное мини",
    brand: "Эйч-энд-эм",
    category: "платье",
    size: "S",
    color: "белый",
    price: 49.99,
    inStock: true,
    material: "Кружево + хлопковая подкладка",
    tags: ["мини", "кружево", "романтика", "лето"],
    description:
      "Воздушное кружевное мини с лёгкой прозрачностью сверху. Подкладка закрывает всё необходимое — образ женственный.",
    imageUrl: pickPhoto(4),
    storeKey: "lumen",
  },
  {
    name: "Платье в пайетках",
    brand: "Ноктюрн",
    category: "платье",
    size: "M",
    color: "серебро",
    price: 68,
    inStock: true,
    material: "Пайетки на стрейч-основе",
    tags: ["мини", "пайетки", "клуб", "вечеринка"],
    description:
      "Пайетковое мини для ночных выходов. Плотная посадка, максимум блеска. Надевай с простыми каблуками.",
    imageUrl: pickPhoto(5),
    storeKey: "nocturne",
  },
  {
    name: "Миди с вырезами",
    brand: "Ноктюрн",
    category: "платье",
    size: "S",
    color: "оливковый",
    price: 95,
    inStock: true,
    material: "Джерси с эластаном",
    tags: ["миди", "вырезы", "дерзкое", "вечер"],
    description:
      "Миди с вырезами на талии и мягким декольте. Джерси облегает, но остаётся комфортным.",
    imageUrl: pickPhoto(6),
    storeKey: "nocturne",
  },
  {
    name: "Полупрозрачное сетчатое платье",
    brand: "Арка",
    category: "платье",
    size: "M",
    color: "чёрный",
    price: 128,
    inStock: true,
    material: "Сетка + комплект белья",
    tags: ["мини", "сетка", "прозрачное", "клуб", "дерзкое"],
    description:
      "Полупрозрачное платье из сетки для клубного гардероба. В комплекте базовое бельё в тон.",
    imageUrl: pickPhoto(7),
    storeKey: "nocturne",
  },
  {
    name: "Бандажное мини",
    brand: "Ноктюрн",
    category: "платье",
    size: "XS",
    color: "розовый",
    price: 55,
    inStock: true,
    material: "Бандажный стрейч",
    tags: ["мини", "бандаж", "облегающее", "бестселлер"],
    description:
      "Бандажное мини с плотной посадкой — «вторая кожа». Конструкция подтягивает силуэт и держит форму весь вечер.",
    imageUrl: pickPhoto(8),
    storeKey: "nocturne",
  },
  {
    name: "Платье на запах с цветами",
    brand: "Люмен",
    category: "платье",
    size: "S",
    color: "цветочный",
    price: 148,
    inStock: true,
    material: "Вискоза",
    tags: ["миди", "на запах", "декольте", "романтика"],
    description:
      "Платье-халат на запах с глубоким вырезом. Можно регулировать посадку поясом.",
    imageUrl: pickPhoto(9),
    storeKey: "lumen",
  },
  {
    name: "Изумрудное платье-халтер",
    brand: "Зара",
    category: "платье",
    size: "M",
    color: "изумрудный",
    price: 64,
    inStock: true,
    material: "Полиэстер",
    tags: ["мини", "открытая спина", "лето"],
    description:
      "Халтер с открытой спиной в изумрудном оттенке. Шея и плечи остаются открытыми.",
    imageUrl: pickPhoto(10),
    storeKey: "arca",
  },
  {
    name: "Вишнёвый слип-дресс",
    brand: "Арка",
    category: "платье",
    size: "S",
    color: "вишня",
    price: 92,
    inStock: true,
    material: "Шёлковый сатин",
    tags: ["мини", "слип", "дерзкое", "вечер"],
    description:
      "Вишнёвый слип в сатиновом блеске. Минимум деталей — максимум эффекта.",
    imageUrl: pickPhoto(11),
    storeKey: "arca",
  },
  {
    name: "Слоновая кость — вечернее мини",
    brand: "Манго",
    category: "платье",
    size: "XS",
    color: "слоновая кость",
    price: 79,
    inStock: true,
    material: "Креп",
    tags: ["мини", "вечер", "светлое", "элегантное"],
    description:
      "Светлое вечернее мини из крепа. Чистые линии, аккуратная длина.",
    imageUrl: pickPhoto(12),
    storeKey: "lumen",
  },
  {
    name: "Бархатное мини винного цвета",
    brand: "Эйч-энд-эм",
    category: "платье",
    size: "M",
    color: "винный",
    price: 69,
    inStock: true,
    material: "Бархат",
    tags: ["мини", "бархат", "вечеринка", "осень"],
    description:
      "Бархатное мини винного оттенка. Тёплый, «дорогой» look для осенних вечеров.",
    imageUrl: pickPhoto(13),
    storeKey: "velvet",
  },
  {
    name: "Золотое атласное мини без спины",
    brand: "Арка",
    category: "платье",
    size: "S",
    color: "золотой",
    price: 135,
    inStock: true,
    material: "Атлас",
    tags: ["мини", "без спины", "атлас", "дерзкое", "вечер"],
    description:
      "Золотистое атласное мини с полностью открытой спиной. Сильный акцент вечера.",
    imageUrl: pickPhoto(14),
    storeKey: "arca",
  },
  {
    name: "Маленькое чёрное на тонких лямках",
    brand: "Зара",
    category: "платье",
    size: "S",
    color: "чёрный",
    price: 58,
    inStock: true,
    material: "Креп с эластаном",
    tags: ["мини", "маленькое чёрное", "бестселлер"],
    description:
      "Маленькое чёрное на тонких лямках — база гардероба на годы.",
    imageUrl: pickPhoto(15),
    storeKey: "arca",
  },
  {
    name: "Розовое мини со сборками",
    brand: "Ноктюрн",
    category: "платье",
    size: "M",
    color: "розовый",
    price: 52,
    inStock: true,
    material: "Стрейч-джерси",
    tags: ["мини", "сборки", "дерзкое"],
    description:
      "Розовое мини со сборками по бокам. Драпировка визуально сужает талию.",
    imageUrl: pickPhoto(16),
    storeKey: "nocturne",
  },
  {
    name: "Глянцевое облегающее мини",
    brand: "Ноктюрн",
    category: "платье",
    size: "XS",
    color: "чёрный",
    price: 118,
    inStock: true,
    material: "Глянцевый стрейч",
    tags: ["мини", "глянец", "клуб", "дерзкое"],
    description:
      "Глянцевое облегающее мини с эффектом латекса — комфортнее настоящего.",
    imageUrl: pickPhoto(17),
    storeKey: "nocturne",
  },

  // —— Топы ——
  {
    name: "Кружевной бюстье-топ",
    brand: "Вельвет",
    category: "топ",
    size: "S",
    color: "бирюзовый",
    price: 54,
    inStock: true,
    material: "Кружево + эластан",
    tags: ["бюстье", "кружево", "декольте", "дерзкое"],
    description:
      "Кружевной бюстье-топ с поддержкой. Соло с юбкой или под пиджак.",
    imageUrl: pickPhoto(18),
    storeKey: "velvet",
  },
  {
    name: "Атласный корсет",
    brand: "Арка",
    category: "топ",
    size: "XS",
    color: "пудровый",
    price: 79,
    inStock: true,
    material: "Атлас, кости, шнуровка",
    tags: ["корсет", "атлас", "талия", "вечер"],
    description:
      "Атласный корсет со шнуровкой сзади. Мягко собирает талию.",
    imageUrl: pickPhoto(19),
    storeKey: "arca",
  },
  {
    name: "Кроп-топ из сетки",
    brand: "Зара",
    category: "топ",
    size: "M",
    color: "нюд",
    price: 29.99,
    inStock: true,
    material: "Полупрозрачная сетка",
    tags: ["кроп", "сетка", "слой", "клуб"],
    description:
      "Кроп из сетки нюд. Поверх бралетта или как слой под пиджак.",
    imageUrl: pickPhoto(20),
    storeKey: "nocturne",
  },
  {
    name: "Боди с глубоким вырезом",
    brand: "Эйч-энд-эм",
    category: "топ",
    size: "S",
    color: "чёрный",
    price: 34.99,
    inStock: true,
    material: "Микрофибра + эластан",
    tags: ["боди", "вырез", "облегающее", "дерзкое"],
    description:
      "Боди с глубоким V-вырезом. Не мнётся, сидит чисто под юбками и брюками.",
    imageUrl: pickPhoto(21),
    storeKey: "lumen",
  },
  {
    name: "Блуза с открытыми плечами",
    brand: "Манго",
    category: "топ",
    size: "M",
    color: "белый",
    price: 39.99,
    inStock: true,
    material: "Шифон",
    tags: ["открытые плечи", "романтика", "лето"],
    description:
      "Лёгкая блуза с открытыми плечами. Днём с джинсами, вечером с атласной юбкой.",
    imageUrl: pickPhoto(22),
    storeKey: "lumen",
  },
  {
    name: "Кроп на завязках",
    brand: "Арка",
    category: "топ",
    size: "S",
    color: "красный",
    price: 42,
    inStock: true,
    material: "Сатин",
    tags: ["кроп", "завязки", "красный", "дерзкое"],
    description:
      "Кроп на завязках — регулируешь глубину выреза сама.",
    imageUrl: pickPhoto(23),
    storeKey: "arca",
  },

  // —— Юбки ——
  {
    name: "Кожаная мини-юбка",
    brand: "Манго",
    category: "юбка",
    size: "S",
    color: "чёрный",
    price: 69,
    inStock: true,
    material: "Эко-кожа",
    tags: ["мини", "кожа", "молния", "клуб"],
    description:
      "Кожаная мини с молнией спереди. Сочетай с тонкими топами и ботфортами.",
    imageUrl: pickPhoto(24),
    storeKey: "nocturne",
  },
  {
    name: "Плиссированная теннисная юбка",
    brand: "Найк",
    category: "юбка",
    size: "M",
    color: "белый",
    price: 45,
    inStock: true,
    material: "Полиэстер",
    tags: ["мини", "плиссе", "спортивный шик", "лето"],
    description:
      "Короткая плиссированная юбка. Легко двигается, визуально удлиняет ноги.",
    imageUrl: pickPhoto(25),
    storeKey: "pulse",
  },
  {
    name: "Атласная юбка с разрезом",
    brand: "Арка",
    category: "юбка",
    size: "S",
    color: "шампань",
    price: 58,
    inStock: true,
    material: "Атлас",
    tags: ["миди", "атлас", "разрез", "вечер"],
    description:
      "Атласная юбка на бедрах с боковым разрезом. Идеальная пара к бюстье.",
    imageUrl: pickPhoto(26),
    storeKey: "arca",
  },
  {
    name: "Комплект: микро-юбка и кроп",
    brand: "Ноктюрн",
    category: "юбка",
    size: "S",
    color: "чёрный",
    price: 72,
    inStock: true,
    material: "Стрейч-комплект",
    tags: ["микро", "комплект", "клуб", "дерзкое", "бестселлер"],
    description:
      "Микро-юбка + кроп в одном цвете. Готовый клубный сет.",
    imageUrl: pickPhoto(27),
    storeKey: "nocturne",
  },
  {
    name: "Джинсовая мини-юбка",
    brand: "Левайс",
    category: "юбка",
    size: "M",
    color: "синий",
    price: 48,
    inStock: true,
    material: "Деним",
    tags: ["мини", "деним", "повседневное", "база"],
    description:
      "Джинсовая мини — повседневная база. С кропами, рубашками и боди.",
    imageUrl: pickPhoto(28),
    storeKey: "pulse",
  },

  // —— Бельё ——
  {
    name: "Кружевной комплект бралетт",
    brand: "Вельвет",
    category: "бельё",
    size: "S",
    color: "красный",
    price: 62,
    inStock: true,
    material: "Кружево",
    tags: ["бельё", "комплект", "кружево", "подарок"],
    description:
      "Бралетт и стринги. Мягкая поддержка без жёстких косточек.",
    imageUrl: pickPhoto(29),
    storeKey: "velvet",
  },
  {
    name: "Шёлковый халат и комбинация",
    brand: "Арка",
    category: "бельё",
    size: "M",
    color: "айвори",
    price: 98,
    inStock: true,
    material: "Шёлк",
    tags: ["бельё", "халат", "шёлк", "домашнее"],
    description:
      "Шёлковый халат и комбинация. Для дома и особых утр.",
    imageUrl: pickPhoto(30),
    storeKey: "velvet",
  },
  {
    name: "Кружевное боди-тедди",
    brand: "Вельвет",
    category: "бельё",
    size: "S",
    color: "чёрный",
    price: 145,
    inStock: true,
    material: "Кружево + сетка",
    tags: ["бельё", "тедди", "прозрачное", "дерзкое", "люкс"],
    description:
      "Полупрозрачное кружевное боди. Для особых случаев или как слой под открытое платье.",
    imageUrl: pickPhoto(31),
    storeKey: "velvet",
  },
  {
    name: "Кружевной пуш-ап бюстгальтер",
    brand: "Вельвет",
    category: "бельё",
    size: "75B",
    color: "чёрный",
    price: 48,
    inStock: true,
    material: "Кружево, чашки пуш-ап",
    tags: ["бельё", "пуш-ап", "кружево", "база"],
    description:
      "Кружевной пуш-ап с мягким подъёмом. Удобен под глубокие вырезы.",
    imageUrl: pickPhoto(32),
    storeKey: "velvet",
  },

  // —— Обувь ——
  {
    name: "Классические шпильки нюд",
    brand: "Стив Мэдден",
    category: "каблуки",
    size: "38",
    color: "нюд",
    price: 89,
    inStock: true,
    material: "Эко-кожа, шпилька 10 см",
    tags: ["каблук", "нюд", "вечер", "бестселлер"],
    description:
      "Нюд-шпильки визуально удлиняют ноги. Подходят почти к любому мини.",
    imageUrl: pickPhoto(33),
    storeKey: "velvet",
  },
  {
    name: "Босоножки на ремешках",
    brand: "Зара",
    category: "каблуки",
    size: "37",
    color: "чёрный",
    price: 49.99,
    inStock: true,
    material: "Эко-кожа",
    tags: ["каблук", "ремешки", "лето", "клуб"],
    description:
      "Босоножки на тонких ремешках. Ремешки регулируются.",
    imageUrl: pickPhoto(34),
    storeKey: "pulse",
  },
  {
    name: "Ботфорты выше колена",
    brand: "Арка",
    category: "сапоги",
    size: "39",
    color: "чёрный",
    price: 159,
    inStock: true,
    material: "Матовая эко-кожа",
    tags: ["ботфорты", "выше колена", "осень", "дерзкое"],
    description:
      "Ботфорты выше колена. С мини-платьем или юбкой — готовый модный кадр.",
    imageUrl: pickPhoto(35),
    storeKey: "arca",
  },
  {
    name: "Красные туфли-лодочки",
    brand: "Стив Мэдден",
    category: "каблуки",
    size: "38",
    color: "красный",
    price: 95,
    inStock: true,
    material: "Эко-кожа",
    tags: ["каблук", "красный", "акцент", "вечер"],
    description:
      "Красные лодочки — акцент к чёрному платью.",
    imageUrl: pickPhoto(33),
    storeKey: "velvet",
  },
  {
    name: "Мюли на прозрачном каблуке",
    brand: "Зара",
    category: "каблуки",
    size: "37",
    color: "прозрачный",
    price: 59,
    inStock: false,
    material: "ПВХ + эко-кожа",
    tags: ["каблук", "мюли", "прозрачный", "клуб"],
    description:
      "Мюли на прозрачном каблуке. Сейчас временно нет в наличии.",
    imageUrl: pickPhoto(34),
    storeKey: "pulse",
  },
];

/** Генерация доп. позиций до ~100+ */
function buildExtra(): SeedItem[] {
  const extras: SeedItem[] = [];

  const dressNames = [
    ["Мини с квадратным вырезом", "чёрный", "мини", "вечер"],
    ["Платье-комбинация длины миди", "бежевый", "миди", "шёлк"],
    ["Короткое платье с разрезом", "красный", "мини", "дерзкое"],
    ["Платье с открытыми плечами", "белый", "лето", "романтика"],
    ["Асимметричное мини", "серебро", "мини", "клуб"],
    ["Платье с корсетным верхом", "бордовый", "корсет", "вечер"],
    ["Сатиновое платье на запах", "изумрудный", "атлас", "вечер"],
    ["Кружевное платье длины мини", "чёрный", "кружево", "дерзкое"],
    ["Платье с американской проймой", "синий", "мини", "лето"],
    ["Платье с объёмными рукавами", "белый", "романтика", "вечер"],
    ["Облегающее платье в рубчик", "серый", "облегающее", "база"],
    ["Платье с пайетками длины мини", "золотой", "пайетки", "вечеринка"],
    ["Платье с вырезом капелька", "чёрный", "декольте", "вечер"],
    ["Летнее шифоновое мини", "жёлтый", "лето", "лёгкое"],
    ["Платье с баской", "розовый", "мини", "романтичное"],
    ["Платье с драпировкой на бедре", "чёрный", "драпировка", "клуб"],
    ["Платье с открытой спиной миди", "синий", "открытая спина", "вечер"],
    ["Трикотажное облегающее мини", "молочный", "облегающее", "база"],
    ["Платье с металлическим блеском", "серебро", "блеск", "клуб"],
    ["Платье с разрезом до бедра", "красный", "разрез", "дерзкое"],
    ["Коктейльное платье с бантом", "чёрный", "коктейль", "вечер"],
    ["Платье из органзы", "пудровый", "воздушное", "романтика"],
    ["Платье с высоким воротом и разрезом", "чёрный", "разрез", "вечер"],
    ["Короткое платье в горох", "белый", "мини", "лето"],
    ["Платье с бахромой", "золотой", "вечеринка", "клуб"],
    ["Платье с корсетом и юбкой-солнце", "красный", "корсет", "романтика"],
    ["Мини с прозрачными рукавами", "чёрный", "прозрачное", "клуб"],
    ["Платье с запахом и поясом", "хаки", "на запах", "повседневное"],
    ["Вечернее платье с блёстками", "синий", "вечер", "блеск"],
    ["Платье с юбкой плиссе", "лавандовый", "плиссе", "лето"],
  ];

  const topNames = [
    ["Топ с открытой спиной", "чёрный", "топ", "дерзкое"],
    ["Укороченный топ с чашечками", "бежевый", "кроп", "бельё-лук"],
    ["Топ на одно плечо", "белый", "асимметрия", "лето"],
    ["Топ с глубоким декольте", "красный", "декольте", "вечер"],
    ["Топ из атласа на бретелях", "шампань", "атлас", "вечер"],
    ["Сетчатый топ с длинным рукавом", "чёрный", "сетка", "клуб"],
    ["Топ-бандо", "белый", "бандо", "лето"],
    ["Топ со шнуровкой спереди", "чёрный", "шнуровка", "дерзкое"],
    ["Топ с объёмными рукавами-фонариками", "розовый", "романтика", "лето"],
    ["Топ из кружева без бретелей", "чёрный", "кружево", "вечер"],
    ["Топ с металлическими кольцами", "серебро", "акцент", "клуб"],
    ["Топ-майка в рубчик укороченная", "белый", "база", "повседневное"],
  ];

  const skirtNames = [
    ["Юбка-карандаш длины мини", "чёрный", "мини", "офис-вечер"],
    ["Юбка с разрезом спереди", "красный", "разрез", "дерзкое"],
    ["Юбка из атласа миди", "изумрудный", "атлас", "вечер"],
    ["Юбка с запахом", "бежевый", "на запах", "лето"],
    ["Юбка с оборками", "белый", "оборки", "романтика"],
    ["Юбка из эко-кожи миди", "чёрный", "кожа", "осень"],
    ["Юбка с высокой посадкой", "синий", "деним", "база"],
    ["Юбка-трапеция мини", "розовый", "мини", "лето"],
    ["Юбка с прозрачной вставкой", "чёрный", "прозрачное", "клуб"],
    ["Юбка с пайетками", "серебро", "пайетки", "вечеринка"],
  ];

  const lingerieNames = [
    ["Комплект кружевного белья нюд", "нюд", "комплект", "база"],
    ["Боди с глубоким вырезом", "чёрный", "боди", "дерзкое"],
    ["Бюстгальтер балконет", "красный", "балконет", "вечер"],
    ["Комбинация из шёлка", "айвори", "шёлк", "домашнее"],
    ["Комплект с поясом для чулок", "чёрный", "пояс", "дерзкое"],
    ["Бралетт с цветочным кружевом", "белый", "бралетт", "романтика"],
    ["Боди с застёжкой спереди", "бордовый", "боди", "вечер"],
    ["Комплект в сеточку", "чёрный", "сетка", "клуб"],
  ];

  const heelNames = [
    ["Босоножки с тонким ремешком на щиколотке", "чёрный", "каблук", "вечер"],
    ["Туфли с открытым носом", "бежевый", "каблук", "лето"],
    ["Шпильки с платформой", "чёрный", "платформа", "клуб"],
    ["Босоножки с перекрёстными ремешками", "золотой", "каблук", "вечер"],
    ["Туфли с прозрачной вставкой", "прозрачный", "каблук", "клуб"],
    ["Босоножки на квадратном каблуке", "белый", "каблук", "лето"],
    ["Шпильки цвета металлик", "серебро", "каблук", "вечеринка"],
    ["Туфли с острым носом", "красный", "каблук", "акцент"],
  ];

  const bootNames = [
    ["Ботфорты на устойчивом каблуке", "чёрный", "ботфорты", "осень"],
    ["Сапоги до колена из эко-замши", "бежевый", "сапоги", "осень"],
    ["Ботфорты со шнуровкой", "чёрный", "шнуровка", "дерзкое"],
    ["Сапоги на шпильке", "коричневый", "сапоги", "вечер"],
    ["Ботфорты с открытым носом", "чёрный", "лето-вечер", "клуб"],
    ["Сапоги-казаки удлинённые", "чёрный", "казаки", "повседневное"],
  ];

  const brands = ["Арка", "Зара", "Манго", "Ноктюрн", "Вельвет", "Люмен", "Пульс"];
  const stores = ["arca", "nocturne", "velvet", "lumen", "pulse"] as const;
  const sizes = ["XS", "S", "M", "L"];

  let i = 0;
  const pushGroup = (
    items: string[][],
    category: string,
    material: string,
    priceBase: number,
  ) => {
    for (const [name, color, ...tagRest] of items) {
      const storeKey = stores[i % stores.length];
      extras.push({
        name,
        brand: brands[i % brands.length],
        category,
        size: category === "каблуки" || category === "сапоги"
          ? String(36 + (i % 5))
          : sizes[i % sizes.length],
        color,
        price: Number((priceBase + (i % 7) * 7.5 + (i % 3) * 3).toFixed(2)),
        inStock: i % 11 !== 0,
        material,
        tags: [category === "платье" ? "платье" : category, ...tagRest],
        description: `${name} — ${color} цвет, продуманная посадка и аккуратные швы. Подходит для образа «${tagRest[0] ?? "на каждый день"}». Состав: ${material.toLowerCase()}.`,
        imageUrl: pickPhoto(i + 5),
        storeKey,
      });
      i += 1;
    }
  };

  pushGroup(dressNames, "платье", "Смесовая ткань с эластаном", 62);
  pushGroup(topNames, "топ", "Стрейч-трикотаж", 34);
  pushGroup(skirtNames, "юбка", "Плотный стрейч / эко-кожа", 48);
  pushGroup(lingerieNames, "бельё", "Кружево и микрофибра", 55);
  pushGroup(heelNames, "каблуки", "Эко-кожа", 72);
  pushGroup(bootNames, "сапоги", "Эко-кожа / эко-замша", 129);

  return extras;
}

async function seed() {
  await prisma.product.deleteMany();
  await prisma.store.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash("demo1234", 10);

  const users = await Promise.all([
    prisma.user.create({
      data: { email: "mila@arca.shop", name: "Мила Петрова", password },
    }),
    prisma.user.create({
      data: { email: "sofi@nocturne.shop", name: "Софи Нуар", password },
    }),
    prisma.user.create({
      data: { email: "lena@velvet.shop", name: "Лена Вельвет", password },
    }),
    prisma.user.create({
      data: { email: "anya@lumen.shop", name: "Аня Светлова", password },
    }),
    prisma.user.create({
      data: { email: "kira@pulse.shop", name: "Кира Пульс", password },
    }),
  ]);

  const storeDefs = [
    {
      key: "arca",
      name: "Ателье Арка",
      slug: "atelie-arka",
      description: "Кураторские мини, атлас и вечерние силуэты.",
      ownerId: users[0].id,
    },
    {
      key: "nocturne",
      name: "Ноктюрн Клуб",
      slug: "noktyurn-klub",
      description: "Клубные образы, сетка, бандаж и дерзкие детали.",
      ownerId: users[1].id,
    },
    {
      key: "velvet",
      name: "Комната Вельвет",
      slug: "komnata-velvet",
      description: "Бельё, кружево и каблуки для особых вечеров.",
      ownerId: users[2].id,
    },
    {
      key: "lumen",
      name: "Люмен",
      slug: "lyumen",
      description: "Светлые романтичные платья и мягкий шифон.",
      ownerId: users[3].id,
    },
    {
      key: "pulse",
      name: "Пульс",
      slug: "puls",
      description: "Спортивный шик, деним, каблуки и повседневная база.",
      ownerId: users[4].id,
    },
  ];

  const storeMap: Record<string, number> = {};
  for (const s of storeDefs) {
    const created = await prisma.store.create({
      data: {
        name: s.name,
        slug: s.slug,
        description: s.description,
        ownerId: s.ownerId,
      },
    });
    storeMap[s.key] = created.id;
  }

  const all = [...clothes, ...buildExtra()];

  for (const item of all) {
    const { tags, storeKey, ...rest } = item;
    await prisma.product.create({
      data: {
        ...rest,
        tags: JSON.stringify(tags),
        storeId: storeMap[storeKey] ?? storeMap.arca,
      },
    });
  }

  console.log(`Сиды: ${all.length} товаров, ${storeDefs.length} магазинов`);
  console.log("Логины: mila@arca.shop, sofi@nocturne.shop, lena@velvet.shop, anya@lumen.shop, kira@pulse.shop");
  console.log("Пароль: demo1234");
}

seed()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
