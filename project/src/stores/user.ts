import { defineStore, storeToRefs } from "pinia";
import type { ILogin, IRegister, IUser } from "./types/user.types";
import { ref } from "vue";
import { serverApi } from "@/server/api";
import { useFavoriteStore } from "./favorite";

export const useUserStore = defineStore("user", () => {
  const isAuthorized = ref<boolean>(false);
  const userData = ref<IUser | null>(null);
  const favorite = useFavoriteStore();
  const api = serverApi();

  const getUserData = async () => {
    const url = `/profile`;

    try {
      const res = await api.get(url);

      userData.value = res.data as IUser;

      if (res.data?.favorites) {
        favorite.setFavorites(res.data.favorites);
      }

      isAuthorized.value = true;
      return true;
    } catch (error) {
      console.error("Ошибка авторизации/сессии:", error);
      clearUserData();
      return false;
    }
  };

  const setUserData = (data: IUser) => {
    userData.value = data;
  };

  const setAuthorize = (value: boolean) => {
    isAuthorized.value = value;
  };

  const clearUserData = () => {
    userData.value = null;
    isAuthorized.value = false;
    favorite.setFavorites([]);
  };

  const initUser = async () => {
    await getUserData();
  };

  return {
    userData,
    getUserData,
    setUserData,
    clearUserData,
    initUser,
    setAuthorize,
    isAuthorized,
  };
});
