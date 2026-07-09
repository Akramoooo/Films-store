<template>
  <div
    class="header-nav"
    :class="{ 'header-nav--search-open': isMobileSearchOpen }"
  >
    <template v-for="item in routes" :key="item.id">
      <div v-if="item.id === 3" class="header-nav__search-wrapper">
        <button
          type="button"
          class="header-nav__search-trigger"
          @click="isMobileSearchOpen = true"
        >
          <svg width="24" height="24">
            <use href="/images/sprite.svg#icon-search"></use>
          </svg>
        </button>

        <div class="header-nav__search-container">
          <CustomSearch
            v-model="searchInput"
            @close-mobile="closeMobileSearch"
          />

          <SearchBlock
            v-if="searchMovies.length > 0 && searchInput"
            :items="searchMovies"
            @clicked="resetSearchData"
          />
        </div>
      </div>

      <button
        class="header-nav__item"
        :class="{
          'header-nav__item--selected': selectedRouteId === item.id,
          'header-nav__item--home': item.id === 1,
        }"
        @click="handleRouteClick(item)"
      >
        <svg
          v-if="item.icon"
          class="header-nav__item-icon header-nav__item-icon--desktop"
          width="24"
          height="24"
        >
          <use :href="`/images/sprite.svg#icon-${item.icon}`"></use>
        </svg>

        <svg
          v-if="item.mobileIcon"
          class="header-nav__item-icon header-nav__item-icon--mobile"
          width="24"
          height="24"
        >
          <use :href="`/images/sprite.svg#icon-${item.mobileIcon}`"></use>
        </svg>

        <span class="header-nav__item-title">
          {{ item.title }}
        </span>
      </button>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import type { IMovie } from "@/stores/types/movie.types";
import { useRoutes, type IRouteItem } from "./routes";
import { useMovieStore } from "@/stores/movie";
import { debounce } from "@/utils/debounce";
import CustomSearch from "@/entities/Search/CustomSearch.vue";
import SearchBlock from "@/entities/Search/SearchBlock.vue";

const route = useRoute();
const router = useRouter();
const movieStore = useMovieStore();

const headerRoutes = useRoutes();
const { routes } = headerRoutes;

const searchInput = ref<string>("");
const searchMovies = ref<IMovie[]>([]);
const selectedRouteId = ref<number>(1);

const isMobileSearchOpen = ref<boolean>(false);

const resetSearchData = () => {
  searchMovies.value = [];
};

const closeMobileSearch = () => {
  isMobileSearchOpen.value = false;
  searchInput.value = "";
  resetSearchData();
};

const handleRouteClick = (item: IRouteItem) => {
  if (item.action) {
    item.action();
  } else if (item.path) {
    router.push(item.path);
  }
  selectedRouteId.value = item.id;
};

const syncRoute = () => {
  const current = routes.value.find((r) => r.path === route.path);
  if (current) {
    selectedRouteId.value = current.id;
  } else {
    selectedRouteId.value = 0;
  }
};

watch(
  () => route.path,
  () => {
    syncRoute();
    closeMobileSearch();
  },
);

const debouncedFetchMovies = debounce(async (query: string) => {
  searchMovies.value = await movieStore.getMovies(1, null, query, 5);
}, 500);

watch(searchInput, (newVal) => {
  debouncedFetchMovies(newVal);
});

onMounted(() => {
  syncRoute();
});
</script>

<style scoped lang="scss">
.header-nav {
  display: flex;
  gap: 40px;
  align-items: center;
  flex-grow: 1;

  @include vp-1023 {
    gap: 24px;
    justify-content: flex-end;
  }

  &--search-open {
    @media (max-width: 650px) {
      position: static;

      .header-nav__search-wrapper {
        position: absolute;
        top: 50%;
        left: 0;
        transform: translateY(-50%);
        width: 100%;
        z-index: 10;
        padding: 0 16px;
      }

      .header-nav__search-container {
        display: flex;
        width: 100%;
        background-color: inherit;
      }
    }
  }

  &__search-wrapper {
    position: relative;
    width: 100%;
    flex-grow: 1;

    @include vp-1023 {
      flex-grow: 0;
      max-width: 450px;
      width: 100%;
    }

    @media (max-width: 650px) {
      max-width: none;
      width: auto;
    }
  }

  &__search-trigger {
    display: none;
    background: transparent;
    border: none;
    cursor: pointer;
    color: $color-white;
    padding: 8px;

    @media (max-width: 650px) {
      display: block;

      .header-nav--search-open & {
        display: none;
      }
    }
  }

  &__search-container {
    display: flex;
    align-items: center;
    width: 100%;
    gap: 12px;

    @media (max-width: 650px) {
      display: none;
    }
  }

  &__item {
    display: flex;
    align-items: center;
    font-family: $ff-play;
    cursor: pointer;
    border: none;
    background-color: inherit;
    font-weight: 400;
    font-size: 24px;
    line-height: 32px;
    color: $color-white;
    position: relative;
    padding: 8px 0;
    border-bottom: 2px solid transparent;
    white-space: nowrap;
    transition:
      border-color 0.2s ease,
      color 0.2s ease;

    &:hover {
      color: rgba($color-white, 0.8);
    }

    &--selected {
      border-bottom: 2px solid $color-pink;
    }

    @include vp-1023 {
      &:not(:has(.header-nav__item-icon--mobile)) {
        display: none !important;
      }
    }

    &--home {
      @include vp-1023 {
        display: none !important;
      }
    }

    &-icon {
      display: none !important;

      @include vp-1023 {
        &--desktop {
          display: none !important;
        }
        &--mobile {
          display: block !important;
          margin-right: 4px;
        }
      }
    }

    &-title {
      @include vp-1023 {
        display: none;
      }
    }
  }
}
</style>
