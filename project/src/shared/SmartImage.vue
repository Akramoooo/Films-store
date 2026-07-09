<template>
  <img
    :src="currentSrc"
    :width="width"
    :height="height"
    :alt="alt"
    @error="handleError"
  />
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

interface Props {
  src?: string | null;
  alt?: string;
  fallback?: string;
  width?: string;
  height?: string;
}

const props = withDefaults(defineProps<Props>(), {
  alt: "Image",
  fallback: "/images/default.jpg",
});

const currentSrc = ref(props.src || props.fallback);

watch(
  () => props.src,
  (newSrc) => {
    currentSrc.value = newSrc || props.fallback;
  },
);

const handleError = () => {
  currentSrc.value = props.fallback;
};
</script>

<style scoped>
img {
  max-height: 550px;
  width: 100%;
}
</style>
