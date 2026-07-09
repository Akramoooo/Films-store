<template>
  <div class="profile-page">
    <div class="container">
      <h2 class="profile-page__title">Мой аккаунт</h2>

      <CustomSelect
        :items="routes"
        v-model="selectedPointId"
        :paste-after="3"
      />

      <CustomBlock class="custom__grid" v-if="selectedPointId === 1">
        <template #cards>
          <ul class="custom__grid-list">
            <li
              v-for="item in favoriteMovies"
              :key="item.id"
              class="custom__grid-item"
            >
              <button
                class="custom__grid-item__close-btn"
                @click="favorite.removeFromFavorites(item.id)"
              >
                <svg width="24" height="24">
                  <use href="/images/sprite.svg#icon-close"></use>
                </svg>
              </button>
              <Card
                class="custom__grid-card"
                :image="item.posterUrl"
                :id="item.id"
              />
            </li>
          </ul>
        </template>
      </CustomBlock>

      <SettingsBlock v-else />
    </div>
  </div>
</template>

<script setup lang="ts">
import CustomBlock from "@/shared/CustomBlock.vue";
import CustomSelect from "@/shared/CustomSelect.vue";
import { useFavoriteStore } from "@/stores/favorite";
import { computed, onMounted, ref } from "vue";
import Card from "@/entities/Card/Card.vue";
import { storeToRefs } from "pinia";
import SettingsBlock from "@/entities/Settings/SettingsBlock.vue";

const favorite = useFavoriteStore();
const { favoriteMovies } = storeToRefs(favorite);

const selectedPointId = ref<number>(1);

const routes = computed(() => {
  return [
    { id: 1, title: "Избранное", icon: "heart" },
    { id: 2, title: "Настройки", icon: "user" },
  ];
});

onMounted(async () => {
  await favorite.getFavoriteMovies();
});
</script>

<style scoped lang="scss">
.profile-page {
  padding: 64px 0 0;
  &__title {
    font-weight: 700;
    font-size: 48px;
    line-height: 56px;
    margin: 0 0 64px;

    @include vp-767 {
      margin: 0 0 40px;
      font-size: 24px;
      line-height: 32px;
    }
  }
}

.custom__grid {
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
      gap: 40px;

      &::-webkit-scrollbar {
        display: none;
      }
    }
  }

  &-item {
    position: relative;
    max-width: 224px;
    height: 336px;
    transition: transform 0.3s ease;
    flex-shrink: 0;

    &__close-btn {
      display: none;
      position: absolute;
      top: -20px;
      right: -20px;
      cursor: pointer;
      padding: 8px;
      border-radius: 30px;
      background-color: $color-white;
      border: none;
    }

    &:hover {
      transform: scale(1.03);
      transition: transform 0.3s ease;

      .custom__grid-card {
        border: 1px solid $color-white;
      }
      .custom__grid-item__close-btn {
        display: flex;
      }
    }
  }
}
</style>
