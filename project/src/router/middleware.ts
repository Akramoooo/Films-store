import { useMovieStore } from "@/stores/movie";
import { useUserStore } from "@/stores/user";
import type { RouteLocationNormalized } from "vue-router";

export const GenreMiddleware = async (to: RouteLocationNormalized) => {
  if (to.meta.checkGenre) {
    const genreParam = to.params.type;

    if (typeof genreParam !== "string") {
      return { path: "/" };
    }

    const movieStore = useMovieStore();

    const isGenreExists = await movieStore.isGenreExists(genreParam);

    if (!isGenreExists) {
      return { path: "/" };
    }
  }
};

export const MovieMiddleware = (to: RouteLocationNormalized) => {
  if (to.meta.checkMovie) {
    const movie = to.params.movie;

    if (typeof movie !== "string") {
      return { path: "/" };
    }

    const movieStore = useMovieStore();
  }
};

export const UserMiddleWare = (to: RouteLocationNormalized) => {
  if (to.meta.checkUser) {
    const user = useUserStore();

    if (!user.isAuthorized && user.userData === null) {
      return { path: "/" };
    }
  }
};
