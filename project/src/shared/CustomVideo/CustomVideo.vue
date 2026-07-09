<template>
  <div class="custom-video">
    <div class="video-container">
      <div ref="playerTarget"></div>
    </div>
    <div class="custom-video__button" @click="togglePlay">
      <svg class="custom-video__icon" width="40" height="40">
        <use :href="`/images/sprite.svg#icon-${currentIcon}`"></use>
      </svg>
    </div>

    <h2 class="custom-video__title">{{ title }}</h2>
  </div>
</template>

<script setup lang="ts">
import { usePlayer } from "@vue-youtube/core";
import { computed, ref } from "vue";

interface Props {
  videoUrl: string;
  title: string;
}

const props = defineProps<Props>();

const playerTarget = ref<HTMLDivElement | null>(null);
const isPlaying = ref<boolean>(false);

const currentIcon = computed(() => {
  return isPlaying.value ? "pause" : "play";
});

const videoId = computed(() => {
  if (!props.videoUrl) return "";
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = props.videoUrl.match(regExp);
  return match && match[2]?.length === 11 ? match[2] : props.videoUrl;
});

const { instance, onStateChange } = usePlayer(videoId, playerTarget, {
  playerVars: {
    controls: 0,
    disablekb: 0,
    modestbranding: 0,
    rel: 0,
    autoplay: 1,
  },
});

onStateChange((event) => {
  if (event.data === 1) isPlaying.value = true;
  if (event.data === 2) isPlaying.value = false;
  if (event.data === 0) isPlaying.value = false;
});

const togglePlay = () => {
  if (!instance.value) return;

  if (isPlaying.value) {
    instance.value.pauseVideo();
  } else {
    instance.value.playVideo();
  }
};
</script>

<style scoped lang="scss">
.custom-video {
  max-width: 960px;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 1px solid $color-white-50;
  position: relative;
  background-color: #000;
  overflow: hidden;
  position: relative;

  &:hover {
    .custom-video__button {
      opacity: 1;
    }

    .custom-video__title {
      opacity: 1;
    }
  }

  .video-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;

    :deep(iframe) {
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
  }

  &__thumbnail {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 2;
    pointer-events: none;
  }

  &__button {
    user-select: none;
    cursor: pointer;
    background-color: $color-white;
    color: $color-night-shade;
    display: flex;
    opacity: 0;
    border-radius: 40px;
    padding: 20px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    z-index: 3;

    svg {
      fill: currentColor;
    }
  }

  &__title {
    position: absolute;
    padding: 24px 40px;
    font-size: 24px;
    line-height: 32px;
    font-weight: 700;
    background-color: $color-night-shade;
    bottom: 24px;
    margin: 0 20px;
    opacity: 0;
    width: 100%;
    z-index: 3;
  }
}
</style>
