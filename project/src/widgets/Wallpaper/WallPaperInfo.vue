<template>
  <div class="wallpaper__info">
    <Rating class="wallpaper__info-rating" :rating="rating" />
    <p class="wallpaper__info-year">{{ releaseYear }}</p>
    <p class="wallpaper__info-genre">{{ genres.toString() }}</p>
    <p class="wallpaper__info-time">{{ formattedTime }}</p>
  </div>
</template>

<script setup lang="ts">
import Rating from "@/shared/Rating.vue";
import type { IMovie } from "@/stores/types/movie.types";
import { useRuntimeFormatter } from "@/utils/runtime";
import { computed } from "vue";

interface Props {
  rating: IMovie["tmdbRating"];
  releaseYear: IMovie["releaseYear"];
  genres: IMovie["genres"];
  runtime: IMovie["runtime"];
}

const props = defineProps<Props>();

const formattedTime = computed(() => {
  return useRuntimeFormatter(props.runtime);
});
</script>

<style scoped lang="scss">
.wallpaper__info {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  column-gap: 16px;
  margin: 0 0 16px;

  @include vp-767 {
    margin: 0 0 12px;
  }

  &-year,
  &-genre,
  &-time {
    color: $color-white-50;

    @include vp-767 {
      font-size: 14px;
      line-height: 20px;
    }
  }
}
</style>
