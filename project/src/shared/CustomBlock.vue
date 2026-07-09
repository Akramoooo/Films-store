<template>
  <div class="custom-block">
    <div class="custom-block__wrapper">
      <div class="custom-block__header">
        <slot name="header" />
      </div>

      <slot name="cards" />

      <div class="custom-block__footer">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.custom-block {
  margin: 0 0 120px;

  @include vp-767 {
    margin: 0 0 32px;
  }
  &__header {
    margin: 0 0 64px;

    @include vp-767 {
      margin: 0 0 40px;
    }
  }

  &__footer {
    margin: 64px 0 0;
  }
}
</style>
