import { useModalStore } from "@/stores/modal";
import { useUserStore } from "@/stores/user";
import { computed } from "vue";
import { useRouter } from "vue-router";

export interface IRouteItem {
  id: number;
  path: string;
  title: string;
  icon?: string;
  mobileIcon?: string;
  action?: () => void;
}

export const useRoutes = () => {
  const user = useUserStore();
  const router = useRouter();
  const modal = useModalStore();

  const routes = computed<IRouteItem[]>(() => {
    return [
      {
        id: 1,
        path: "/",
        title: "Главная",
        icon: "home",
        mobileIcon: "home-mob",
      },
      {
        id: 2,
        path: "/genres",
        title: "Жанры",
        icon: "genres-desk",
        mobileIcon: "genre",
      },
      user.isAuthorized
        ? {
            id: 3,
            path: "/profile",
            title: user.userData?.surname || "Профиль",
            action: () => router.push("/profile"),
            icon: "profile-desk",
            mobileIcon: "user",
          }
        : {
            id: 3,
            path: "",
            title: "Войти",
            action: () => modal.openModal(),
            icon: "avatar-desk",
            mobileIcon: "user",
          },
    ];
  });

  return { routes };
};
