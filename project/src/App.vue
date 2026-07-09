<template>
  <div class="app-layout">
    <Header />
    <main class="main">
      <router-view :key="$route.fullPath" />
    </main>
    <Footer />
    <AuthModal />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import AuthModal from "./features/auth/ui/AuthModal.vue";
import Footer from "./widgets/Footer.vue";
import { useUserStore } from "./stores/user";
import Header from "@/widgets/Header/Header.vue";

const user = useUserStore();

onMounted(async () => {
  await user.initUser();
});
</script>

<style scoped lang="scss">
.main {
  padding: 96px 0 0;
  flex-grow: 1;
  @include vp-767 {
    padding: 64px 0 0;
  }
}
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>
