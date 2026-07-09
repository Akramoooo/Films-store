<template>
  <div class="genre-card" @click="handleClick">
    <div class="genre-card__inner">
      <div class="genre-card__image-box">
        <SmartImage
          class="genre-card__image"
          :src="`/images/${genre.image}`"
          :alt="genre.title"
        />
      </div>

      <div class="genre-card__info">
        <h3 class="genre-card__title">{{ genre.title }}</h3>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SmartImage from "@/shared/SmartImage.vue";
import type { IFormattedGenre } from "@/stores/types/movie.types";
import { onMounted } from "vue";
import { useRouter } from "vue-router";

interface Props {
  genre: IFormattedGenre;
}

const router = useRouter();

const props = defineProps<Props>();

const handleClick = () => {
  router.push(`/genres/${props.genre.type}`);
};
</script>

<style scoped lang="scss">
.genre-card {
  height: 304px;
  cursor: pointer;

  border-radius: 24px;

  box-shadow: 0px 0px 80px 0px rgba(255, 255, 255, 0.33);

  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;

  &:hover {
    transform: scale(1.02);
    box-shadow: 0px 0px 90px 0px rgba(255, 255, 255, 0.45);
  }

  &__inner {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;

    overflow: hidden;
    border-radius: 24px;
    border: 1px solid rgba(255, 255, 255, 0.15);
  }

  &__image-box {
    flex-grow: 1;
    position: relative;
    background-color: rgba(10, 11, 11, 1);
  }

  &__image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__info {
    height: 94px;
    background-color: #0d0d0d;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 24px;
  }

  &__title {
    color: #ffffff;
    font-size: 24px;
    font-weight: 700;
    line-height: 32px;
    margin: 0;
    text-align: center;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
