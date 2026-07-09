import { defineStore } from "pinia";
import { ref } from "vue";
import { serverApi } from "@/server/api";
import type { IMovie } from "./types/movie.types";

export const useFavoriteStore = defineStore("favorite", () => {
  const favorites = ref<string[]>([]);

  const favoriteMovies = ref<IMovie[]>([]);
  const api = serverApi();

  const isLoading = ref<boolean>(false);

  const isMovieFavorite = (movieId: number | string) => {
    return favorites.value.includes(movieId.toString());
  };

  const getFavoriteMovies = async () => {
    const url = `/favorites`;
    try {
      isLoading.value = true;
      const res = await api.get(url);
      favoriteMovies.value = res.data;
    } catch (error) {
      console.error("Ошибка при получении избранных фильмов:", error);
    } finally {
      isLoading.value = false;
    }
  };

  const addToFavorites = async (movie: IMovie) => {
    const url = `/favorites`;
    const idStr = movie.id.toString();

    if (isMovieFavorite(idStr)) return;

    try {
      await api.post(url, { id: idStr });
      favorites.value.push(idStr);

      favoriteMovies.value.push(movie);
    } catch (error) {
      console.error("Ошибка при добавлении в избранное:", error);
    }
  };

  const removeFromFavorites = async (movieId: number | string) => {
    const idStr = movieId.toString();
    const url = `/favorites/${idStr}`;

    try {
      await api.delete(url);
      favorites.value = favorites.value.filter((id) => id !== idStr);
      favoriteMovies.value = favoriteMovies.value.filter(
        (movie) => movie.id.toString() !== idStr,
      );
    } catch (error) {
      console.error("Ошибка при удалении из избранного:", error);
    }
  };

  const setFavorites = (items: string[]) => {
    favorites.value = items;
  };

  const clearFavorites = () => {
    favorites.value = [];
  };

  return {
    favorites,
    favoriteMovies,
    isLoading,
    addToFavorites,
    removeFromFavorites,
    setFavorites,
    clearFavorites,
    isMovieFavorite,
    getFavoriteMovies,
  };
});
