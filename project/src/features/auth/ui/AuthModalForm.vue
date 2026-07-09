<template>
  <form class="form" @submit.prevent="handleSignIn">
    <div class="form__inputs">
      <CustomInput
        ref="emailInput"
        v-model="localData.email"
        placeholder="Электронная почта"
        type="email"
      />
      <CustomInput
        ref="passwordInput"
        v-model="localData.password"
        placeholder="Пароль"
        type="password"
      />
    </div>

    <CustomButton class="form__sign-btn" type="submit" :full-width="true">
      Войти
    </CustomButton>

    <CustomButton
      type="button"
      variant="ghost"
      :full-width="true"
      @click="form.switchForm"
    >
      Регистрация
    </CustomButton>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import CustomButton from "@/shared/CustomButton/CustomButton.vue";
import CustomInput from "@/shared/CustomInput/CustomInput.vue";
import { useAuthStore } from "@/stores/auth";
import { useFormStore } from "@/stores/form";
import type { ILogin } from "@/stores/types/user.types";

const form = useFormStore();
const auth = useAuthStore();

const emailInput = ref();
const passwordInput = ref();

const localData = ref<ILogin>({
  email: "",
  password: "",
});

const handleSignIn = async () => {
  const isEmailValid = emailInput.value.validateModel();
  const isPasswordValid = passwordInput.value.validateModel();

  if (!isEmailValid || !isPasswordValid) {
    return;
  }

  await auth.login(localData.value);
};
</script>

<style scoped lang="scss">
.form {
  width: 100%;

  &__inputs {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin: 0 0 24px;
  }

  &__sign-btn {
    margin: 0 0 24px;
  }
}
</style>
