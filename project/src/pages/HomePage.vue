<template>
  <div class="home-page">
    <WallPaper v-if="randomMovie" :movie="randomMovie" />

    <div class="container">
      <CustomBlock class="custom__grid">
        <template #header>
          <h2 class="custom__grid-title">Топ 10 фильмов</h2>
        </template>

        <template #cards>
          <ul class="custom__grid-list">
            <li
              v-for="item in topMovies"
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
      </CustomBlock>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useMovieStore } from "@/stores/movie";
import Card from "@/entities/Card/Card.vue";
import WallPaper from "@/widgets/Wallpaper/WallPaper.vue";
import CustomBlock from "@/shared/CustomBlock.vue";

const movieStore = useMovieStore();
const { randomMovie, topMovies } = storeToRefs(movieStore);

onMounted(async () => {
  await movieStore.getRandomMovie();

  if (movieStore.topMovies.length === 0) {
    await movieStore.getTopMovies();
  }
});
</script>

<style scoped lang="scss">
.custom__grid {
  &-title {
    font-weight: 700;
    font-size: 40px;
    line-height: 48px;
    margin: 0 0 24px;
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

    @media (max-width: 1150px) {
      display: flex;
      flex-wrap: nowrap;
      overflow-x: auto;
      padding: 80px 30px;
      margin: -80px -30px;
      gap: 40px;

      &::-webkit-scrollbar {
        display: none;
      }
    }
  }

  &-item {
    position: relative;
    counter-increment: item-counter;
    max-height: 336px;
    max-width: 224px;
    transition: transform 0.3s ease;
    flex-shrink: 0;

    &:hover {
      transform: scale(1.03);
      transition: transform 0.3s ease;
    }

    &::before {
      content: counter(item-counter);
      position: absolute;
      top: -12px;
      left: -12px;

      padding: 8px 24px;
      border-radius: 50px;
      background-color: $color-white;
      color: $color-purple;
      font-size: 24px;
      line-height: 32px;
      font-weight: 700;
    }
  }
}
</style>
