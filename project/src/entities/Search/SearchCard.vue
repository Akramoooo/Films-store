<template>
  <li class="search-block__list-item" @click="goToCard()">
    <SmartImage
      class="search-block__list-item__image"
      :src="movie.posterUrl"
      :alt="movie.title"
      width="40"
      height="52"
    />

    <div class="search-block__list-item__content">
      <div class="search-block__list-item__inner">
        <Rating
          class="search-block__list-item__rating"
          size="small"
          :rating="movie.tmdbRating"
        />
        <span class="search-block__list-item__release">{{
          movie.releaseYear
        }}</span>
        <span class="search-block__list-item__genre">{{
          movie.genres.toString()
        }}</span>
        <span class="search-block__list-item__runtime">{{
          movie.runtime
        }}</span>
      </div>
      <h3 class="search-block__list-item__title">{{ movie.title }}</h3>
    </div>
  </li>
</template>

<script setup lang="ts">
import Rating from "@/shared/Rating.vue";
import SmartImage from "@/shared/SmartImage.vue";
import type { IMovie } from "@/stores/types/movie.types";
import { useRouter } from "vue-router";

interface Props {
  movie: IMovie;
}

const props = defineProps<Props>();

const emit = defineEmits(["clicked"]);
const router = useRouter();

const goToCard = () => {
  router.push(`/movie/${props.movie.id}`);
  emit("clicked");
};
</script>

<style scoped lang="scss">
.search-block__list-item {
  display: flex;
  padding: 20px 8px;
  border-radius: 6px;
  cursor: pointer;

  @media (max-width: 375px) {
    flex-shrink: 0;
    flex-direction: column;

    max-width: 220px;
    width: 100%;
  }
  &:hover {
    outline: 1px solid $color-white-50;
  }

  &__image {
    margin: 0 16px 0 0;

    width: 40px;
    height: 52px;
    flex-shrink: 0;

    @media (max-width: 375px) {
      width: 158px;
      height: 206px;
      margin: 0 0 16px;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;

    flex-grow: 1;

    @include vp-767 {
      flex-grow: 0;
      width: 100%;
    }
  }

  &__inner {
    margin: 0 0 8px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  &__release,
  &__genre,
  &__runtime {
    font-weight: 400;
    font-size: 14px;
    line-height: 20px;
    color: $color-white-50;
  }

  &__title {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    margin: 0;
    width: 100%;

    white-space: normal;
    word-break: break-word;
    overflow-wrap: break-word;
  }
}
</style>
