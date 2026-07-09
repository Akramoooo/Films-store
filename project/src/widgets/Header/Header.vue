<template>
  <header class="header">
    <div class="container">
      <div class="header__wrapper">
        <RouterLink to="/" class="header__logo-link">
          <AppLogo />
        </RouterLink>

        <HeaderContent />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import AppLogo from "@/shared/AppLogo.vue";
import HeaderContent from "./HeaderContent.vue";
import { ref } from "vue";
</script>

<style scoped lang="scss">
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  backdrop-filter: blur(20px);
  padding: 24px 0;

  z-index: 10;

  @include vp-767 {
    padding: 16px 0;
  }

  &__wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__logo-link {
    margin: 0 80px 0 0;

    @include vp-1023 {
      margin: 0 20px 0 0;
    }
  }
}
</style>
