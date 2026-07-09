<template>
  <Transition name="fade-scale">
    <Modal v-if="modal.isActive" @close="modal.closeModal()">
      <template #content>
        <div class="auth-modal__body">
          <AppLogo class="auth-modal__logo" color="black" />
          <component :is="form.currentForm" />
        </div>
      </template>
    </Modal>
  </Transition>
</template>

<script setup lang="ts">
import AppLogo from "@/shared/AppLogo.vue";
import Modal from "@/shared/Modal.vue/Modal.vue";
import { useModalStore } from "@/stores/modal";
import { useFormStore } from "@/stores/form";

const modal = useModalStore();
const form = useFormStore();
</script>

<style scoped lang="scss">
.auth-modal {
  &__body {
    background-color: $color-white;
    border-radius: 24px;
    padding: 64px 40px;
    max-width: 420px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__logo {
    margin: 0 0 40px;
  }
}
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: opacity 0.3s ease;

  :deep(.overlay) {
    transition: opacity 0.3s ease;
  }

  .auth-modal__body {
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;

  .auth-modal__body {
    transform: scale(0.9);
  }
}
</style>
