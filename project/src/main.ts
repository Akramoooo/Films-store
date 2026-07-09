import { createApp } from "vue";
import { createPinia } from "pinia";
import Toast, { POSITION, type PluginOptions } from "vue-toastification";
import "vue-toastification/dist/index.css";

import App from "./App.vue";
import router from "./router";
import "./scss/style.scss";
import { createManager } from "@vue-youtube/core";
const app = createApp(App);

app.use(createPinia());
app.use(router);

const options: PluginOptions = {
  position: POSITION.BOTTOM_LEFT,
  timeout: 5000,
};

app.use(Toast, options);

app.use(createManager());

app.mount("#app");
