<template>
  <button
    class="custom-button"
    :class="[
      `btn-${variant}`,
      { 'btn-full-width': fullWidth },
      { 'btn--small': size === 'small' },
    ]"
    :type="type"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import type { ButtonProps } from "./types";

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: "blue",
  fullWidth: false,
  type: "button",
  size: "standart",
});
</script>

<style scoped lang="scss">
.custom-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: $ff-play;
  font-size: 16px;
  font-weight: 700;
  padding: 16px 48px;
  border-radius: 28px;
  border: 2px solid transparent;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
  user-select: none;

  @include vp-1023 {
    padding: 16px 40px;
  }
}

.btn-full-width {
  display: flex;
  width: 100%;
}

.btn-blue {
  background-color: $color-sky-blue;
  color: $color-white;

  &:hover {
    filter: brightness(1.1);
  }
}

.btn-gunmetal {
  background-color: $color-gunmetal;
  color: $color-white;

  &:hover {
    background-color: rgba(0, 0, 0, 0.6);
  }
}

.btn-ghost {
  background-color: unset;
  padding: 0;
}

.btn-purple {
  background-color: $color-purple;
  color: $color-white;
}

.btn--small {
  padding: 16px 22px;
}
</style>
