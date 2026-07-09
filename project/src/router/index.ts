import GenreDetail from "@/pages/GenreDetail.vue";
import GenresPage from "@/pages/GenresPage.vue";
import HomePage from "@/pages/HomePage.vue";
import { createRouter, createWebHistory } from "vue-router";
import { GenreMiddleware, UserMiddleWare } from "./middleware";
import MoviePage from "@/pages/MoviePage.vue";
import ProfilePage from "@/pages/ProfilePage.vue";
import NotFoundPage from "@/pages/NotFoundPage.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: HomePage,
    },
    {
      path: "/genres",
      component: GenresPage,
    },
    {
      path: "/genres/:type",
      component: GenreDetail,
      meta: { checkGenre: true },
    },
    {
      path: "/movie/:id",
      component: MoviePage,
      meta: { checkMovie: true },
    },
    {
      path: "/profile",
      component: ProfilePage,
      meta: { checkUser: true },
    },
    {
      path: "/:pathMatch(.*)*",
      name: "NotFound",
      component: NotFoundPage,
    },
  ],
});

router.beforeEach(async (to, from, next) => {
  const middlewares = [GenreMiddleware, UserMiddleWare];

  for (const middleware of middlewares) {
    const redirect = await middleware(to);
    if (redirect) {
      return next(redirect);
    }
  }

  next();
});

export default router;
