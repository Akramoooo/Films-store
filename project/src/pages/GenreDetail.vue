<template>
  <div class="genre-detail">
    <div class="container">
      <CustomBlock class="genre-block">
        <template #header>
          <div class="custom__grid-header">
            <router-link class="custom__grid-link" to="/genres">
              <svg class="custom__grid-icon">
                <use href="/images/sprite.svg#icon-arrow"></use>
              </svg>
            </router-link>
            <h2 class="custom__grid-title">{{ localGenre?.title }}</h2>
          </div>
        </template>

        <template #cards>
          <ul class="custom__grid-list">
            <li
              v-for="item in localMovies"
              :key="item.id"
              class="custom__grid-item"
            >
              <Card
                class="custom__grid-card"
                :image="item.posterUrl"
                :id="item.id"
              />
            </li>
          </ul>
        </template>

        <template #footer v-if="!isTotalLoaded">
          <CustomButton class="genre-block__button" @click="getMoreMovies()"
            >Показать еще</CustomButton
          >
        </template>
      </CustomBlock>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GenreType } from "@/constants";
import Card from "@/entities/Card/Card.vue";
import CustomBlock from "@/shared/CustomBlock.vue";
import { useMovieStore } from "@/stores/movie";
import type { IFormattedGenre, IMovie } from "@/stores/types/movie.types";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import CustomButton from "@/shared/CustomButton/CustomButton.vue";
import { storeToRefs } from "pinia";
import { usePagination } from "@/composables/usePagination";

const movieStore = useMovieStore();

const {
  items: localMovies,
  isLoading,
  isTotalLoaded,
  loadMore: getMoreMovies,
  resetPagination,
} = usePagination<IMovie>((page) => movieStore.getMovies(page, genreType));

const localGenre = ref<IFormattedGenre>();

const route = useRoute();
const genreType = route.params.type as GenreType;

onMounted(async () => {
  Promise.all([
    movieStore.getGenreInfo(genreType),
    movieStore.getMovies(0, genreType),
  ])
    .then(([genre, movies]) => {
      localGenre.value = genre;
      localMovies.value = movies;
    })
    .catch((error) => {
      console.log(error);
    });
});
</script>

<style scoped lang="scss">
.genre-block {
  padding: 64px 0 0;

  &__button {
    display: flex;
    justify-self: center;

    @include vp-767 {
      background-color: $color-purple;
      font-size: 18px;
      line-height: 24px;
      width: 100%;
    }
  }
}
.custom__grid {
  &-header {
    display: flex;
    align-items: center;
  }

  &-link {
    display: flex;
    margin: 0 16px 0 0;
  }

  &-icon {
    width: 40px;
    height: 40px;
  }
  &-title {
    font-weight: 700;
    font-size: 40px;
    line-height: 48px;
    margin: 0;

    @include vp-767 {
      font-size: 24px;
      line-height: 32px;
    }
  }

  &-list {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 24px;
    list-style: none;
    padding: 0;
    margin: 0;
    counter-reset: item-counter;

    @media (max-width: 1360px) {
      grid-template-columns: repeat(4, 1fr);
    }

    @include vp-1023 {
      grid-template-columns: repeat(3, 1fr);
      flex-wrap: nowrap;
      gap: 40px;
    }

    @include vp-767 {
      grid-template-columns: 1fr;
      justify-items: center;
    }
  }

  &-item {
    transition: transform 0.3s ease;
    flex-shrink: 0;
    max-width: 224px;
    height: 336px;

    &:hover {
      transform: scale(1.03);
      transition: transform 0.3s ease;
    }
  }
}
</style>
