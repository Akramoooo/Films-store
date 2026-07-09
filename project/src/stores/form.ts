import { shallowRef } from "vue";
import { defineStore } from "pinia";
import AuthModalForm from "@/features/auth/ui/AuthModalForm.vue";
import RegModalForm from "@/features/auth/ui/RegModalForm.vue";

export const useFormStore = defineStore("form", () => {
  const currentForm = shallowRef(AuthModalForm);

  const switchForm = () => {
    currentForm.value =
      currentForm.value === AuthModalForm ? RegModalForm : AuthModalForm;
  };

  const setAuthForm = () => {
    currentForm.value = AuthModalForm;
  };
  const setRegForm = () => {
    currentForm.value = RegModalForm;
  };

  return { currentForm, switchForm, setAuthForm, setRegForm };
});
