import './assets/main.css'
import './assets/css/bootstrap.min.css'
import { createPinia} from 'pinia'

import { createApp } from 'vue'
import App from './App.vue'
import router from "./router/index.js"


const app = createApp(App);
app.use(router);
// ✅ Register Pinia BEFORE using any store
const pinia = createPinia()
app.use(pinia)
app.mount('#app');


/*
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'

const app = createApp(App)

// ✅ Register Pinia BEFORE using any store
const pinia = createPinia()
app.use(pinia)

// Register router
app.use(router)

// Mount app
app.mount('#app')
*/