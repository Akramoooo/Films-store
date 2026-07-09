<template>
  <div class="search-block">
    <ul class="search-block__list">
      <SearchCard
        v-for="item in items"
        :key="item.id"
        :movie="item"
        @clicked="() => $emit('clicked')"
      />
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { IMovie } from "@/stores/types/movie.types";
import SearchCard from "./SearchCard.vue";

interface Props {
  items: IMovie[];
}

const emit = defineEmits(["clicked"]);

const props = defineProps<Props>();
</script>

<style scoped lang="scss">
.search-block {
  background-color: $color-gunmetal;
  position: absolute;
  top: 64px;
  right: 0;
  padding: 8px;
  border-radius: 8px;
  max-width: 560px;
  width: 100%;

  &__list {
    padding: 0;
    margin: 0;
    list-style: none;

    @media (max-width: 375px) {
      display: flex;
      overflow: auto;
    }
  }
}
</style>
