<template>
  <form v-if="!successRegister" class="form" @submit.prevent="handleClick">
    <h2 class="form__title">Регистрация</h2>
    <div class="form__inputs">
      <CustomInput
        ref="emailInput"
        v-model="localData.email"
        placeholder="Электронная почта"
        type="email"
      />
      <CustomInput
        ref="nameInput"
        v-model="localData.name"
        placeholder="Имя"
        icon="icon-user"
      />
      <CustomInput
        ref="surnameInput"
        v-model="localData.surname"
        placeholder="Фамилия"
        icon="icon-user"
      />
      <CustomInput
        ref="passwordInput"
        v-model="localData.password"
        placeholder="Пароль"
        type="password"
      />
      <CustomInput
        ref="confirmPassInput"
        v-model="confirmPass"
        placeholder="Подтвердите пароль"
        type="password"
      />
    </div>

    <CustomButton class="form__sign-btn" type="submit" :full-width="true">
      Создать аккаунт
    </CustomButton>

    <CustomButton
      type="button"
      variant="ghost"
      :full-width="true"
      @click="form.switchForm"
    >
      У меня есть аккаунт
    </CustomButton>
  </form>

  <div v-if="successRegister" class="success-block">
    <h3 class="success-block__title">Регистрация завершена</h3>
    <p class="success-block__text">
      Используйте вашу электронную почту для входа
    </p>
    <CustomButton
      class="success-block__button"
      type="button"
      :full-width="true"
      @click="form.setAuthForm"
    >
      Войти
    </CustomButton>
  </div>
</template>

<script setup lang="ts">
import CustomButton from "@/shared/CustomButton/CustomButton.vue";
import CustomInput from "@/shared/CustomInput/CustomInput.vue";
import { useAuthStore } from "@/stores/auth";
import { useFormStore } from "@/stores/form";
import { type IRegister } from "@/stores/types/user.types";
import { ref } from "vue";

const form = useFormStore();
const auth = useAuthStore();

const localData = ref<IRegister>({
  email: "",
  name: "",
  surname: "",
  password: "",
});

const successRegister = ref<boolean>(false);

const emailInput = ref();
const nameInput = ref();
const surnameInput = ref();
const passwordInput = ref();
const confirmPassInput = ref();

const confirmPass = ref<string>("");

const handleClick = async () => {
  const isEmailValid = emailInput.value.validateModel();
  const isNameValid = nameInput.value.validateModel();
  const isSurnameValid = surnameInput.value.validateModel();
  const isPasswordValid = passwordInput.value.validateModel();
  const isConfirmValid = confirmPassInput.value.validateModel();

  const isPasswordMatch = localData.value.password === confirmPass.value;

  if (
    !isEmailValid ||
    !isNameValid ||
    !isSurnameValid ||
    !isPasswordValid ||
    !isConfirmValid ||
    !isPasswordMatch
  ) {
    return;
  }

  const res = await auth.register(localData.value);

  if (res) {
    successRegister.value = true;
  }
};
</script>

<style scoped lang="scss">
.form {
  width: 100%;

  &__title {
    color: $color-black;
    text-align: center;
    margin: 0 0 24px;
    font-size: 24px;
    line-height: 32px;
  }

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

.success-block {
  &__title {
    color: $color-black;
    text-align: center;
    margin: 0 0 24px;
    font-size: 24px;
    line-height: 32px;
    font-weight: 700;
  }

  &__text {
    color: $color-black;
    text-align: center;
    margin: 0 0 24px;
    font-size: 18px;
    line-height: 24px;
    font-weight: 400;
  }
}
</style>
