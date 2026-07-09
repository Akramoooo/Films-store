<template>
  <div class="custom-search">
    <svg class="custom-search__icon" width="24" height="24" aria-hidden="true">
      <use href="/images/sprite.svg#icon-search"></use>
    </svg>

    <input
      class="custom-search__field"
      type="search"
      v-model="model"
      :placeholder="placeholder"
    />

    <button
      v-if="model.length > 0 || isMobile"
      type="button"
      class="custom-search__clear-btn"
      :class="{ 'custom-search__clear-btn--mobile': isMobile }"
      @click="handleClearClick"
    >
      <svg width="24" height="24" aria-hidden="true">
        <use href="/images/sprite.svg#icon-close"></use>
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

interface Props {
  placeholder?: string;
}

withDefaults(defineProps<Props>(), {
  placeholder: "Поиск",
});

const model = defineModel<string>({ required: true });
const emit = defineEmits(["close-mobile"]);

const isMobile = ref(false);
let mediaQuery: MediaQueryList | null = null;

const updateMatch = (e: MediaQueryListEvent | MediaQueryList) => {
  isMobile.value = e.matches;
};

onMounted(() => {
  mediaQuery = window.matchMedia("(max-width: 650px)");
  isMobile.value = mediaQuery.matches;
  mediaQuery.addEventListener("change", updateMatch);
});

onUnmounted(() => {
  mediaQuery?.removeEventListener("change", updateMatch);
});

const handleClearClick = () => {
  if (isMobile.value) {
    emit("close-mobile");
  } else {
    model.value = "";
  }
};
</script>

<style scoped lang="scss">
.custom-search {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;

  &__field {
    font-family: $ff-play;
    font-weight: 400;
    font-size: 18px;
    line-height: 24px;
    width: 100%;
    padding: 12px 52px;
    border: none;
    outline: none;
    border-radius: 8px;
    background-color: $color-gunmetal;
    color: $color-white;

    &::placeholder {
      color: $color-white-50;
    }

    &::-webkit-search-cancel-button {
      -webkit-appearance: none;
      appearance: none;
    }
  }

  &__icon {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 16px;
    color: $color-night-shade;
    pointer-events: none;
  }

  &__clear-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 16px;
    background: transparent;
    border: none;
    padding: 4px;
    cursor: pointer;
    color: $color-white-50;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s ease;

    &--mobile {
      @media (max-width: 650px) {
        display: flex !important;
      }
    }

    &:hover {
      color: $color-white;
    }

    svg {
      fill: currentColor;
    }
  }
}
</style>
