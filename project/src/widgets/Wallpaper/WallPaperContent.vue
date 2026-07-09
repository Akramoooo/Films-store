<template>
  <div class="wallpaper__content">
    <div class="wallpaper__inner">
      <WallPaperInfo
        :rating="content.tmdbRating"
        :release-year="content.releaseYear"
        :genres="content.genres"
        :runtime="content.runtime"
      />
      <h2 class="wallpaper__title">{{ content.title }}</h2>
      <p class="wallpaper__plot">
        {{ content.plot }}
      </p>
    </div>

    <div class="wallpaper__actions">
      <CustomButton class="wallpaper__actions-button" @click="onTrailerClick"
        >Трейлер</CustomButton
      >

      <CustomButton
        class="wallpaper__actions-button"
        variant="gunmetal"
        v-if="!hideIntroButtons"
        @click="goToFilm(content.id)"
        >О фильме</CustomButton
      >
      <CustomButton
        class="wallpaper__actions-button"
        size="small"
        variant="gunmetal"
        @click="handleFavClick"
      >
        <svg
          class="wallpaper__icon wallpaper__icon-heart"
          width="24"
          height="24"
        >
          <use :href="`/images/sprite.svg#icon-${currentHeart}`"></use>
        </svg>
      </CustomButton>
      <CustomButton
        class="wallpaper__actions-button"
        @click="movie.getRandomMovie()"
        size="small"
        variant="gunmetal"
        v-if="!hideIntroButtons"
      >
        <svg class="wallpaper__icon" width="24" height="24">
          <use href="/images/sprite.svg#icon-reload"></use>
        </svg>
      </CustomButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import CustomButton from "@/shared/CustomButton/CustomButton.vue";
import WallPaperInfo from "./WallPaperInfo.vue";
import type { IMovie } from "@/stores/types/movie.types";
import { useMovieStore } from "@/stores/movie";
import { useRoute, useRouter } from "vue-router";
import { computed } from "vue";
import { useUserStore } from "@/stores/user";
import { useFavoriteStore } from "@/stores/favorite";
import { useModalStore } from "@/stores/modal";

interface Props {
  content: IMovie;
  hideIntroButtons: boolean;
}
const props = defineProps<Props>();
const router = useRouter();
const movie = useMovieStore();
const user = useUserStore();
const favorite = useFavoriteStore();

const modal = useModalStore();

const emit = defineEmits<{
  (e: "trailer", id: string): void;
}>();

const onTrailerClick = () => {
  emit("trailer", props.content.trailerYouTubeId);
};

const goToFilm = (movieId: number) => {
  router.push(`/movie/${movieId}`);
};

const currentHeart = computed(() => {
  return favorite.isMovieFavorite(props.content.id) ? "heart-filled" : "heart";
});

const handleFavClick = async () => {
  if (!user.isAuthorized) {
    modal.openModal();
    return;
  }

  if (favorite.isMovieFavorite(props.content.id)) {
    await favorite.removeFromFavorites(props.content.id);
    return;
  }

  await favorite.addToFavorites(props.content);
};
</script>

<style lang="scss" scoped>
.wallpaper {
  &__content {
    padding: 0 24px 0 0;

    @include vp-1023 {
      padding: 0;
    }
  }

  &__inner {
    margin: 0 0 60px;
    min-height: 240px;

    @include vp-767 {
      margin: 0 0 32px;
      min-height: 170px;
    }
  }
  &__actions {
    display: flex;
    align-items: stretch;
    flex-wrap: wrap;
    gap: 16px;
    margin: auto 0 0;

    @include vp-767 {
      &-button:first-child {
        flex-grow: 1;
      }
    }
  }

  &__title {
    font-size: 48px;
    line-height: 56px;
    font-weight: 700;
    margin: 0 0 16px;

    @include vp-767 {
      margin: 0 0 12px;
      font-size: 24px;
      line-height: 32px;
    }
  }

  &__plot {
    color: $color-white-50;
    font-size: 24px;
    line-height: 32px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;

    @include vp-767 {
      margin: 0 0 12px;
      font-size: 18px;
      line-height: 24px;
    }
  }
}
</style>
