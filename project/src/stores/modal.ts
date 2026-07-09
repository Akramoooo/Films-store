// @/stores/modal.ts
import { ref } from "vue";
import { defineStore } from "pinia";
import { useScrollLock } from "@/composables/useScrollLock";
import { useFormStore } from "./form";

export const useModalStore = defineStore("modal", () => {
  const scroll = useScrollLock();
  const form = useFormStore();

  const isActive = ref<boolean>(false);

  const openModal = () => {
    isActive.value = true;
    scroll.lockScroll();
  };

  const closeModal = () => {
    isActive.value = false;
    form.setAuthForm();
    scroll.unlockScroll();
  };

  return { isActive, openModal, closeModal };
});
