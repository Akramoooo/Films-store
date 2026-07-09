<template>
  <div class="not-found">
    <div class="container">
      <div class="not-found__wrapper">
        <svg class="not-found__icon" width="24" height="24" aria-hidden="true">
          <use href="/images/sprite.svg#icon-sad"></use>
        </svg>
        <h1 class="not-found__title">404 - Page Not Found</h1>
        <p class="not-found__text">
          Oops, the page you are looking for does not exist.
        </p>
        <router-link to="/" class="not-found__link"
          >Go back to Home</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.not-found {
  &__wrapper {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  &__icon {
    width: 100px;
    height: 100px;
    margin: 0 0 20px;
  }

  &__title {
    color: $color-danger-red;
  }

  &__link {
    margin: 30px 0 0;
  }
}
</style>
