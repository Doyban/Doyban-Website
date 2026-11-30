import '@mdi/font/css/materialdesignicons.min.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    ssr: true,
    // Vuetify 4 defaults to the system theme and sentence-case buttons.
    theme: { defaultTheme: 'light' },
    defaults: {
      VBtn: {
        class: 'text-uppercase',
        style: 'letter-spacing: 0.0892857143em',
      },
    },
  })

  nuxtApp.vueApp.use(vuetify)
})
