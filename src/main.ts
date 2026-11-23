import { createApp } from 'vue'
import { addCollection } from '@iconify/vue'
import ui from '@nuxt/ui/vue-plugin'
import './style.css'
import App from './App.vue'
import lucideIcons from './assets/lucide-icons.json'

// Icons are bundled locally (see scripts/build-icons.mjs) so they never wait on the network.
addCollection(lucideIcons)

const app = createApp(App)

app.use(ui)
app.mount('#app')
