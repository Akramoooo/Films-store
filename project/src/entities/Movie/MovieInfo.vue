<template>
  <section class="movie-info">
    <div class="container">
      <div class="movie-info__wrapper">
        <h2 class="movie-info__title">О фильме</h2>
        <ul class="movie-info__list">
          <li
            class="movie-info__list-item"
            v-for="item in infoItems"
            :key="item.id"
          >
            <div class="movie-info__row">
              <span class="movie-info__row-key">{{ item.key }}</span>
              <span class="movie-info__row-value">{{ item.value }}</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Languages } from "@/constants";
import type { IMovie } from "@/stores/types/movie.types";
import { formatNumber } from "@/utils/number";

interface Props {
  movie: IMovie;
}
const props = defineProps<Props>();

const infoItems = [
  {
    id: 1,
    key: "Язык оригинала",
    value: Languages[props.movie.language],
  },
  { id: 2, key: "Бюджет", value: `${formatNumber(props.movie.budget)} руб` },
  { id: 3, key: "Выручка", value: `${formatNumber(props.movie.revenue)} руб` },
  { id: 4, key: "Режиссёр", value: props.movie.director || 'Неизвестен' },
  { id: 5, key: "Продакшен", value: props.movie.production || 'Неизвестен ' },
  { id: 6, key: "Награды", value: props.movie.awardsSummary || 'Неизвестен' },
];
</script>

<style scoped lang="scss">
.movie-info {
  @include vp-767 {
    padding: 32px 0;
  }
  &__wrapper {
    max-width: 600px;
  }

  &__title {
    font-size: 40px;
    line-height: 48px;
    font-weight: 700;
    margin: 0 0 64px;

    @include vp-767 {
      font-size: 24px;
      line-height: 32px;
      margin: 0 0 40px;
    }
  }

  &__list {
    padding: 0;
    margin: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 24px;

    @include vp-767 {
      gap: 12px;
    }
  }

  &__row {
    display: flex;

    @include vp-767 {
      flex-direction: column;
      gap: 4px;
    }

    &-key {
      display: flex;
      flex-grow: 1;
      gap: 8px;
      margin: 0 8px 0 0;
      font-size: 18px;
      line-height: 24px;

      @include vp-767 {
        font-size: 14px;
        line-height: 20px;
        color: $color-white-50;
      }

      &::after {
        content: "";
        flex-grow: 1;
        border-bottom: 1px dashed rgba(255, 255, 255, 0.5);
        position: relative;
        bottom: 4px;

        @include vp-767 {
          display: none;
        }
      }
    }

    &-value {
      font-size: 18px;
      line-height: 24px;
    }
  }
}
</style>
