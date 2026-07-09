<template>
  <div class="trailer-modal">
    <Transition name="fade-scale">
      <Modal v-if="isOpen" @close="closeTrailer">
        <template #content>
          <CustomVideo :video-url="videoUrl" :title="title" />
        </template>
      </Modal>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { useScrollLock } from "@/composables/useScrollLock";
import CustomVideo from "@/shared/CustomVideo/CustomVideo.vue";
import Modal from "@/shared/Modal.vue/Modal.vue";

interface Props {
  videoUrl: string;
  title: string;
}

defineProps<Props>();

const scroll = useScrollLock();

const isOpen = defineModel<boolean>({ default: false });

const closeTrailer = () => {
  scroll.unlockScroll();
  isOpen.value = false;
};
</script>

<style scoped lang="scss">
:deep(.modal__wrapper) {
  width: 100%;
  max-width: 960px;
  margin: 0 16px;

  @media (max-width: 950px) and (orientation: landscape) {
    max-width: none;

    width: calc((100vh - 40px) * 16 / 9);
    margin: 0 auto;
  }
}
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: opacity 0.3s ease;
  :deep(.overlay) {
    transition: opacity 0.3s ease;
  }
  :deep(.modal__wrapper) {
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
}
.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  :deep(.modal__wrapper) {
    transform: scale(0.9);
  }
}
</style>
