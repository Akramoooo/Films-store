import { ref, watch } from "vue";
import { defineStore } from "pinia";
import type { IFormattedGenre, IMovie } from "./types/movie.types";
import { serverApi } from "@/server/api";
import { formatGenres } from "@/utils/genres";
import type { GenreType } from "@/constants";

export const useMovieStore = defineStore("movie", () => {
  const api = serverApi();
  const movies = ref<IMovie[]>([]);
  const topMovies = ref<IMovie[]>([]);
  const randomMovie = ref<IMovie>();

  const formattedGenres = ref<IFormattedGenre[]>([]);
  const genres = ref<string[]>([]);

  const isLoading = ref(false);

  const getMovies = async (
    page: number = 1,
    genre: GenreType | null = null,
    title: string | null = null,
    count: number = 10,
  ) => {
    let url = `/movie?page=${page}&count=${count}`;

    if (genre) url = `${url}&genre=${genre}`;

    if (title) url = `${url}&title=${title}`;

    try {
      isLoading.value = true;
      const res = await api.get(url);

      return res.data;
      // movies.value = [...movies.value, ...res.data];
    } catch (error) {
      console.log(error);
    } finally {
      isLoading.value = false;
    }
  };

  const getMovie = async (id: IMovie["id"]) => {
    const url = `/movie/${id}`;

    try {
      const res = await api.get(url);

      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  const getRandomMovie = async () => {
    const url = `/movie/random`;

    try {
      const res = await api.get(url);

      randomMovie.value = res.data;
    } catch (error) {
      console.log(error);
    }
  };

  const getTopMovies = async () => {
    const url = `/movie/top10`;

    try {
      const res = await api.get(url);

      topMovies.value = res.data;
    } catch (error) {
      console.log(error);
    }
  };

  const getGenres = async () => {
    const url = `/movie/genres`;
    try {
      const res = await api.get(url);
      genres.value = res.data;
      formattedGenres.value = formatGenres(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const isGenreExists = async (genre: string): Promise<boolean> => {
    if (genres.value.length === 0) {
      await getGenres();
    }

    return genres.value.includes(genre);
  };

  const getGenreInfo = async (genre: GenreType) => {
    if (formattedGenres.value.length === 0) {
      await getGenres();
    }

    return formattedGenres.value.find((item) => item.type === genre);
  };

  return {
    getMovies,
    getRandomMovie,
    getTopMovies,
    getGenres,
    isGenreExists,
    getGenreInfo,
    getMovie,
    randomMovie,
    genres,
    formattedGenres,
    topMovies,
  };
});
