<template>
  <div class="custom-select">
    <template v-for="(item, index) in items" :key="item.id">
      <slot name="content" v-if="pasteAfter && item.id === pasteAfter"></slot>
      <button
        class="custom-select__item"
        :class="{
          'custom-select__item--selected': selectedItem === item.id,
        }"
        @click="handleSelect(item)"
      >
        <svg
          v-if="item.icon"
          class="custom-select__item-icon"
          width="24"
          height="24"
        >
          <use :href="`/images/sprite.svg#icon-${item.icon}`"></use>
        </svg>
        <p class="custom-select__item-title" style="margin: 0">
          {{ item.title }}
        </p>
      </button>
    </template>
  </div>
</template>

<script setup lang="ts">
interface Item {
  id: number;
  title: string;
  path?: string;
  icon?: string;
  action?: () => void;
}

interface Props {
  items: Item[];
  modelValue: number;
  pasteAfter?: number;
}
const props = defineProps<Props>();

const selectedItem = defineModel<number>({ default: 1 });

const handleSelect = (item: Item) => {
  if (item.action) {
    item.action();
  }

  selectedItem.value = item.id;
};
</script>

<style scoped lang="scss">
.custom-select {
  display: flex;
  gap: 40px;
  align-items: center;
  flex-grow: 1;

  @include vp-1023 {
    gap: 24px;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 4px;
    font-family: $ff-play;
    cursor: pointer;
    border: none;
    background-color: inherit;
    font-weight: 400;
    font-size: 24px;
    line-height: 32px;
    color: $color-white;
    position: relative;
    padding: 8px 0;
    border-bottom: 2px solid transparent;

    &--selected {
      border-bottom: 2px solid $color-pink;
    }
  }
}
</style>
