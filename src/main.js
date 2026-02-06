import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import FetchEx from './components/FetchEx.vue'
import Products from './components/Products.vue'
import { createPinia } from 'pinia'
import FetchUser from './components/FetchUser.vue'
import PropsEx from './components/PropsEx.vue'
import EmitParentEx from './components/EmitParentEx.vue'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)

app.mount('#app')
