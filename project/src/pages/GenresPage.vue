<template>
  <div class="genres-page">
    <section class="genres">
      <div class="container">
        <CustomBlock>
          <template #header>
            <h2 class="custom__grid-title">Жанры фильмов</h2>
          </template>

          <template #cards>
            <ul class="custom__grid-list">
              <li
                v-for="(item, index) in formattedGenres"
                :key="index"
                class="custom__grid-item"
              >
                <GenreCard class="custom__grid-card" :genre="item" />
              </li>
            </ul>
          </template>
        </CustomBlock>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { storeToRefs } from "pinia";
import { useMovieStore } from "@/stores/movie";
import CustomBlock from "@/shared/CustomBlock.vue";
import GenreCard from "@/entities/GenreCard/GenreCard.vue";
const movieStore = useMovieStore();
const { formattedGenres } = storeToRefs(movieStore);

onMounted(async () => {
  if (movieStore.genres.length === 0) {
    await movieStore.getGenres();
  }
});
</script>

<style scoped lang="scss">
.genres {
  padding: 64px 0 0;
}
.custom__grid {
  &-title {
    font-weight: 700;
    font-size: 40px;
    line-height: 48px;
    margin: 0 0 24px;

    @include vp-767 {
      font-size: 24px;
      line-height: 32px;
      margin: 0 0 40px;
    }
  }

  &-list {
    display: grid;
    grid-template-columns: repeat(4, minmax(210px, 290px));
    gap: 24px;
    list-style: none;
    padding: 0;
    margin: 0;
    counter-reset: item-counter;

    @media (max-width: 1080px) {
      grid-template-columns: repeat(3, minmax(210px, 290px));
    }

    @media (max-width: 800px) {
      grid-template-columns: repeat(2, minmax(210px, 290px));
    }

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
    }
  }

  &-item {
    position: relative;
    counter-increment: item-counter;

    transition: transform 0.3s ease;
    flex-shrink: 0;
  }
}
</style>
