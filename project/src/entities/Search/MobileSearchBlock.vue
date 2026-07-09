<template>
  <div class="mobile-search">
    <div class="mobile-search__header">
      <div class="mobile-search__input-wrapper">
        <CustomSearch v-model="searchInput" />
      </div>
    </div>
    <div class="mobile-search__content" @click="$emit('close')">
      <ul
        v-if="searchMovies.length > 0 && searchInput"
        class="mobile-search__list"
        @click.stop
      >
        <SearchCard
          v-for="item in searchMovies"
          :key="item.id"
          :movie="item"
          @clicked="handleCardClick"
        />
      </ul>

      <div
        v-else-if="searchInput && !searchMovies.length"
        class="mobile-search__empty"
        @click.stop
      >
        Ничего не найдено
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import CustomSearch from "@/entities/Search/CustomSearch.vue";
import SearchCard from "./SearchCard.vue";
import { useMovieStore } from "@/stores/movie";
import { debounce } from "@/utils/debounce";
import type { IMovie } from "@/stores/types/movie.types";

const emit = defineEmits(["close"]);

const movieStore = useMovieStore();
const searchInput = ref<string>("");
const searchMovies = ref<IMovie[]>([]);

const debouncedFetchMovies = debounce(async (query: string) => {
  searchMovies.value = await movieStore.getMovies(1, null, query, 5);
}, 500);

watch(searchInput, (newVal) => {
  if (!newVal) {
    searchMovies.value = [];
    return;
  }
  debouncedFetchMovies(newVal);
});

const handleCardClick = () => {
  searchMovies.value = [];
  searchInput.value = "";
  emit("close");
};
</script>

<style scoped lang="scss">
.mobile-search {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: $color-night-shade;

  z-index: 2000;
  display: flex;
  flex-direction: column;
  padding: 0;
  box-sizing: border-box;

  &__header {
    display: flex;
    align-items: center;
    padding: 20px 16px 8px;
    margin: 0;
    width: 100%;
    box-sizing: border-box;
  }

  &__input-wrapper {
    width: 100%;
  }

  &__content {
    flex-grow: 1;
    overflow-y: auto;
    width: 100%;
    padding: 0 16px 20px;
    box-sizing: border-box;
    background-color: transparent;
  }

  &__list {
    padding: 0;
    margin: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-radius: 8px;
    background-color: $color-gunmetal;
    overflow: hidden;

    @media (max-width: 375px) {
      flex-direction: row;
      overflow: auto;
    }
  }

  &__empty {
    color: $color-white-50;
    text-align: center;
    font-size: 18px;
    margin: 40px 0 0;
    padding: 16px;
    border-radius: 8px;
    background-color: $color-gunmetal;
  }
}
</style>
