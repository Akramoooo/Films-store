<template>
  <div
    class="rating"
    :class="{
      'rating--small': size === 'small',
      [`rating--${ratingColor}`]: ratingColor,
    }"
  >
    <svg class="rating__icon" viewBox="0 0 16 16">
      <use href="/images/sprite.svg#icon-star"></use>
    </svg>
    <p class="rating__number">{{ formattedRating }}</p>
  </div>
</template>

<script setup lang="ts">
import { RATING_COLORS } from "@/constants";
import { computed } from "vue";

interface Props {
  size?: "small" | "standart";
  rating: number;
}

const props = withDefaults(defineProps<Props>(), {
  size: "standart",
});

const formattedRating = computed(() => {
  return String(props.rating.toFixed(1)).replace(".", ",");
});

const ratingColor = computed(() => {
  return RATING_COLORS.find(
    (color) => props.rating <= color.high && props.rating >= color.low,
  )?.modificator;
});
</script>

<style lang="scss" scoped>
.rating {
  display: flex;
  align-items: center;
  gap: 4px;
  justify-content: center;
  width: 70px;
  height: 32px;
  border-radius: 16px;

  &__icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    fill: currentColor;
  }

  &__number {
    font-size: 18px;
    line-height: 24px;
    font-weight: 700;
    line-height: 1;
  }

  &--small {
    padding: 0;
    width: 47px;
    height: 20px;

    .rating__icon {
      width: 10px;
      height: 10px;
    }

    .rating__number {
      font-size: 12px;
      line-height: 16px;
    }
  }

  &--gold {
    background-color: $color-gold;
  }

  &--green {
    background-color: $color-green-success;
  }

  &--gray {
    background-color: $color-muted-gray;
  }

  &--red {
    background-color: $color-danger-red;
  }
}
</style>
