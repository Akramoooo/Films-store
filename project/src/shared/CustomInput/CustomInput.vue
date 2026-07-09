<template>
  <div class="custom-input" :class="{ 'custom-input--error': !isValid }">
    <svg
      v-if="currentIcon"
      class="custom-input__icon"
      :class="`custom-input__icon-${type}`"
      width="24"
      height="24"
      aria-hidden="true"
    >
      <use :xlink:href="`/images/sprite.svg#${currentIcon}`"></use>
    </svg>

    <input
      class="custom-input__field"
      :type="type"
      v-model="model"
      :placeholder="placeholder"
      @blur="validateModel"
    />

    <div class="custom-input__right-slot">
      <slot name="right-side" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

interface Props {
  placeholder?: string;
  type?: "text" | "password" | "number" | "email" | "search";
  required?: boolean;
  icon?: string | null;
}

const props = withDefaults(defineProps<Props>(), {
  type: "text",
  placeholder: "",
  required: true,
  icon: null,
});

const emit = defineEmits(["isValid"]);
const isValid = ref<boolean>(true);
const model = defineModel<string>({ required: true });

const currentIcon = computed(() => {
  const iconMap: Record<string, string> = {
    email: "icon-email",
    password: "icon-key",
  };

  return props.icon || iconMap[props.type] || null;
});

const validateModel = () => {
  if (props.required && model.value.trim() === "") {
    isValid.value = false;
    emit("isValid", false);
    return false;
  }

  isValid.value = true;
  emit("isValid", true);
  return true;
};

defineExpose({ validateModel });
</script>

<style scoped lang="scss">
.custom-input {
  position: relative;
  flex-grow: 1;
  display: flex;

  &--error {
    .custom-input__field {
      border-color: $color-light-red;
    }
    .custom-input__icon {
      color: $color-light-red;
    }
  }

  &[type="search"] {
    padding: 12px;
  }

  &__field {
    font-family: $ff-play;
    font-weight: 400;
    width: 100%;
    padding: 16px;
    outline: none;
    color: $color-black;
    border: 1px solid $color-night-shade;
    font-size: 18px;
    line-height: 24px;
    border-radius: 8px;

    &::placeholder {
      color: $color-night-shade;
    }
  }

  &__icon {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 16px;
    color: $color-night-shade;
  }

  &:has(.custom-input__icon) {
    .custom-input__field {
      padding-left: 52px;
    }
  }

  &:has(.custom-input__right-slot) {
    .custom-input__field {
      padding-right: 52px;
    }
  }
}
</style>
