export const RATING_COLORS = [
  { modificator: "gold", high: 10, low: 8.6 },
  { modificator: "green", high: 8.5, low: 7.5 },
  { modificator: "gray", high: 7.4, low: 4.2 },
  { modificator: "red", high: 4.1, low: 0 },
] as const;

export const SOCIAL_MEDIA: Record<string, string>[] = [
  { icon: "vk", href: "https://vk.com/byakramooo" },
  { icon: "youtube", href: "#" },
  { icon: "ok", href: "#" },
  { icon: "tg", href: "#" },
] as const;

export const Languages: Record<string, string> = {
  ru: "Русский",
  en: "Английский",
  de: "Немецкий",
  fr: "Французский",
  es: "Испанский",
  it: "Итальянский",
  zh: "Китайский",
  ja: "Японский",
};

export const GENRES_IMAGES = {
  action: { title: "Экшен", image: "image-action.jpg" },
  adventure: { title: "Приключения", image: "image-adventure.jpg" },
  animation: { title: "Мультфильм", image: "image-animation.jpg" },
  comedy: { title: "Комедия", image: "image-comedy.jpg" },
  crime: { title: "Криминал", image: "image-crime.jpg" },
  documentary: { title: "Документальный", image: "image-documentary.jpg" },
  drama: { title: "Драма", image: "image-drama.jpg" },
  family: { title: "Семейный", image: "image-family.jpg" },
  fantasy: { title: "Фэнтези", image: "image-fantasy.jpg" },
  history: { title: "Исторический", image: "image-history.jpg" },
  horror: { title: "Ужасы", image: "image-horror.jpg" },
  music: { title: "Музыка", image: "image-music.jpg" },
  mystery: { title: "Детектив", image: "image-mystery.jpg" },
  romance: { title: "Мелодрама", image: "image-romance.jpg" },
  scifi: { title: "Фантастика", image: "image-scifi.jpg" },
  "stand-up": { title: "Стендап", image: "image-standup.jpg" },
  thriller: { title: "Триллер", image: "image-thriller.jpg" },
  "tv-movie": { title: "Телефильм", image: "image-tv-movie.jpg" },
  war: { title: "Военный", image: "image-war.jpg" },
  western: { title: "Вестерн", image: "image-western.jpg" },
} as const;

export type GenreType = keyof typeof GENRES_IMAGES;
