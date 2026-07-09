<template>
  <section class="wallpaper">
    <div class="container">
      <div class="wallpaper__wrapper">
        <WallPaperContent
          v-if="movie"
          :content="movie"
          :hideIntroButtons="hideIntroButtons"
          @trailer="goToTrailer"
        />
        <SmartImage
          class="wallpaper__image"
          :src="movie?.posterUrl"
          :alt="movie?.originalTitle"
        />
      </div>
    </div>

    <TrailerModal
      v-model="isOpen"
      :videoUrl="movie!.trailerUrl"
      :title="movie!.title"
    />
  </section>
</template>

<script setup lang="ts">
import SmartImage from "@/shared/SmartImage.vue";
import type { IMovie } from "@/stores/types/movie.types";
import WallPaperContent from "./WallPaperContent.vue";
import TrailerModal from "@/entities/Movie/TrailerModal.vue";
import { ref } from "vue";
import { useScrollLock } from "@/composables/useScrollLock";

interface Props {
  movie?: IMovie;
  hideIntroButtons?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  hideIntroButtons: false,
});

const scroll = useScrollLock();

const isOpen = ref<boolean>(false);

const goToTrailer = () => {
  scroll.lockScroll();
  isOpen.value = true;
};
</script>

<style scoped lang="scss">
.wallpaper {
  padding: 32px 0 0;
  margin: 0 0 40px;

  @include vp-1023 {
    padding: 0;
    margin: 0 0 24px;
  }

  &__wrapper {
    display: grid;
    grid-template-columns: minmax(400px, 600px) minmax(450px, 680px);
    min-height: 550px;
    align-items: center;

    @media (max-width: 950px) {
      grid-template-columns: 1fr;
      justify-items: center;
    }
  }

  &__image {
    border-radius: 16px;
    max-width: 680px;
    width: 100%;
    max-height: 552px;

    @media (max-width: 950px) {
      grid-row: 1;
      max-height: 400px;
      margin: 0 0 24px;
    }
  }
}
</style>
