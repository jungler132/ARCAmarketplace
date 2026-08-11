/** Общие русские словари для UI */

export const CATEGORIES = [
  { value: "", label: "Все" },
  { value: "платье", label: "Платья" },
  { value: "топ", label: "Топы" },
  { value: "юбка", label: "Юбки" },
  { value: "бельё", label: "Бельё" },
  { value: "каблуки", label: "Каблуки" },
  { value: "сапоги", label: "Сапоги" },
] as const;

export const CATEGORY_OPTIONS = [
  "платье",
  "топ",
  "юбка",
  "бельё",
  "каблуки",
  "сапоги",
] as const;

export const QUICK_TAGS = [
  "мини",
  "дерзкое",
  "вечер",
  "клуб",
  "бестселлер",
  "кружево",
] as const;
