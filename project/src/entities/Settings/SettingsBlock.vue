<template>
  <section class="settings-block">
    <ul class="settings-block__list">
      <li
        class="settings-block__item"
        v-for="(item, index) in settingItems"
        :key="index"
      >
        <div class="settings-block__circle">
          <svg
            class="settings-block__circle-icon"
            width="24"
            height="24"
            aria-hidden="true"
            v-if="item.isCircleIcon"
          >
            <use :href="`/images/sprite.svg#icon-${item.circle}`"></use>
          </svg>
          <span v-else>{{ item.circle }}</span>
        </div>
        <div class="settings-block__inner">
          <h4 class="settings-block__title">{{ item.title }}</h4>
          <p class="settings-block__content">
            {{ item.content }}
          </p>
        </div>
      </li>
    </ul>

    <CustomButton class="settings-block__button" @click="auth.logout"
      >Выйти из аккаунта</CustomButton
    >
  </section>
</template>

<script setup>
import CustomButton from "@/shared/CustomButton/CustomButton.vue";
import { useAuthStore } from "@/stores/auth";
import { useUserStore } from "@/stores/user";
import { computed } from "vue";

const auth = useAuthStore();
const user = useUserStore();

const settingItems = computed(() => {
  return [
    {
      circle: formatUserIcon,
      title: "Имя Фамилия",
      content: userInfo,
    },
    {
      isCircleIcon: true,
      circle: "email",
      title: "Электронная почта",
      content: user.userData.email,
    },
  ];
});

const formatUserIcon = computed(() => {
  return user.userData.name.at(0) + user.userData.surname.at(0);
});

const userInfo = computed(() => {
  return user.userData.name + " " + user.userData.surname;
});
</script>

<style lang="scss" scoped>
.settings-block {
  padding: 64px 0 0;

  &__list {
    padding: 0;
    margin: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 40px;
    margin: 0 0 64px;
  }

  &__item {
    display: flex;
    align-items: center;
  }

  &__circle {
    display: flex;
    justify-content: center;
    flex-shrink: 0;
    align-items: center;
    background-color: $color-white-50;
    width: 60px;
    height: 60px;
    border-radius: 30px;
    margin: 0 16px 0 0;
    font-size: 24px;
    line-height: 32px;
    font-weight: 700;
  }

  &__title {
    font-weight: 400;
    font-size: 18px;
    line-height: 24px;
    margin: 0 0 4px;

    @include vp-767 {
      font-size: 14px;
      line-height: 20px;
    }
  }

  &__content {
    display: flex;
    flex-wrap: wrap;
    font-weight: 700;
    font-size: 24px;
    line-height: 32px;
    margin: 0;
    word-break: break-word;

    @include vp-767 {
      font-size: 18px;
      line-height: 24px;
    }
  }

  &__button {
    @include vp-767 {
      width: 100%;
    }
  }
}
</style>
