<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__wrapper">
        <SocialList />
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import SocialList from "@/shared/SocialList.vue";
</script>

<style scoped lang="scss">
.footer {
  margin: auto 0;
  padding: 40px 0 40px;

  @include vp-767 {
    padding: 24px 20px;
  }

  &__wrapper {
    display: flex;
    justify-content: flex-end;

    @include vp-767 {
      justify-content: flex-start;
    }
  }
}
</style>
