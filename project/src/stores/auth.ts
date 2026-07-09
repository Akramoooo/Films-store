import { defineStore } from "pinia";
import type { ILogin, IRegister } from "./types/user.types";
import { ref } from "vue";
import { serverApi } from "@/server/api";
import { useUserStore } from "./user";
import { useFavoriteStore } from "./favorite";
import { useModalStore } from "./modal";
import { useToast } from "vue-toastification";
import { useRouter } from "vue-router";

export const useAuthStore = defineStore("auth", () => {
  const api = serverApi();
  const user = useUserStore();
  const favorite = useFavoriteStore();
  const modal = useModalStore();
  const toast = useToast();
  const router = useRouter();

  const login = async (authData: ILogin) => {
    const url = `/auth/login`;
    try {
      await api.post(url, {
        email: authData.email,
        password: authData.password,
      });

      await user.getUserData();
      modal.closeModal();
      toast.success("Вход выполнен успешно");
    } catch (error) {
      console.error("Ошибка при входе:", error);
      toast.warning("Ошибка при входе");
    }
  };

  const register = async (regData: IRegister) => {
    const url = `/user`;
    try {
      const { password, ...cleanUserData } = regData;
      await api.post(url, { ...cleanUserData, password });

      return true;
    } catch (error) {
      console.error("Ошибка при регистрации:", error);
      toast.warning("Произошла ошибка");
      throw error;
    }
  };

  const logout = async () => {
    const url = `/auth/logout`;
    try {
      await api.get(url);

      router.push("/");
    } catch (error) {
      console.error("Ошибка сервера при логауте:", error);
    } finally {
      reset();
    }
  };

  const reset = () => {
    user.clearUserData();
    favorite.clearFavorites();
    user.setAuthorize(false);
  };

  return { login, register, logout, reset };
});
