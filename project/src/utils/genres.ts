import { GENRES_IMAGES, type GenreType } from "@/constants";

export const formatGenres = (genres: GenreType[]) => {
  return genres.map((genre) => {
    const genreData = GENRES_IMAGES[genre];

    return {
      type: genre,
      title: genreData.title,
      image: genreData.image,
    };
  });
};

