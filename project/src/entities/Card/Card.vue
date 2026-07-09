<template>
  <div class="card" @click="handleClick">
    <SmartImage class="card__image" :src="image" />
  </div>
</template>

<script setup lang="ts">
import SmartImage from "@/shared/SmartImage.vue";
import type { IMovie } from "@/stores/types/movie.types";
import { useRouter } from "vue-router";

interface Props {
  id: IMovie["id"];
  image: IMovie["posterUrl"] | null;
}

const props = defineProps<Props>();

const router = useRouter();

const handleClick = () => router.push(`/movie/${props.id}`);
</script>

<style lang="scss" scoped>
.card {
  cursor: pointer;
  height: 100%;
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0px 0px 80px 0px rgba(255, 255, 255, 0.33);
  border-radius: 16px;
  overflow: hidden;

  &__image {
    height: 100%;
    width: 100%;
  }
}
</style>
