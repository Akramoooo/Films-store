<template>
  <ul class="socials-list">
    <li
      v-for="(social, index) in SOCIAL_MEDIA"
      :key="index"
      class="socials-list__item"
    >
      <a
        class="socials-list__link"
        :href="social.href"
        target="_blank"
        rel="noopener"
      >
        <svg
          class="socials-list__icon"
          width="36"
          height="36"
          aria-hidden="true"
        >
          <use :href="`/images/sprite.svg#icon-${social.icon}`"></use>
        </svg>
      </a>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { SOCIAL_MEDIA } from "@/constants";
</script>

<style scoped lang="scss">
.socials-list {
  padding: 0;
  margin: 0;
  list-style: none;
  display: flex;
  gap: 24px;
}
</style>
