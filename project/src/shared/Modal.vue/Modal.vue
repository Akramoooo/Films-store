<template>
  <div class="modal">
    <div class="overlay" @click="$emit('close')"></div>

    <div class="modal__wrapper">
      <button class="modal__wrapper-button" @click="$emit('close')">
        <svg width="24" height="24" aria-hidden="true">
          <use href="/images/sprite.svg#icon-close"></use>
        </svg>
      </button>

      <slot name="content"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
defineEmits(["close"]);
</script>

<style scoped lang="scss">
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba($color-night-shade, 0.6);
  z-index: 1;
}

.modal__wrapper {
  position: relative;
  z-index: 2;

  &-button {
    cursor: pointer;
    position: absolute;
    top: 0;
    right: -72px;
    width: 48px;
    height: 48px;
    border-radius: 24px;
    border: none;
    padding: 12px;
    background-color: $color-white;
    display: flex;
    align-items: center;
    justify-content: center;
    svg {
      fill: currentColor;
    }

    @include vp-1023 {
      right: 12px;
      top: 12px;
      z-index: 10;
    }
  }
}
</style>
