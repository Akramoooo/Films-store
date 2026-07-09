<template>
  <div class="movie-page">
    <WallPaper v-if="!isLoading" :movie="movie" :hide-intro-buttons="true" />
    <MovieInfo v-if="movie" :movie="movie" />
  </div>
</template>

<script setup lang="ts">
import MovieInfo from "@/entities/Movie/MovieInfo.vue";
import { useMovieStore } from "@/stores/movie";
import type { IMovie } from "@/stores/types/movie.types";
import WallPaper from "@/widgets/Wallpaper/WallPaper.vue";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";

const movieStore = useMovieStore();
const route = useRoute();

const movie = ref<IMovie>();
const isLoading = ref<boolean>(true);

onMounted(async () => {
  const movieId = Number(route.params.id);

  if (isNaN(movieId)) {
    console.error("Невалидный ID фильма в URL");
    return;
  }

  try {
    movie.value = await movieStore.getMovie(movieId);
  } catch (error) {
    console.error(error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped lang="scss"></style>
