import { Region } from '@contentstack/delivery-sdk'

export default defineNuxtConfig({
  'modules': ['../src/module'],
  'devtools': { enabled: true },
  'compatibilityDate': '2024-10-12',

  'nuxt-contentstack': {
    debug: true,
    deliverySdkOptions: {
      apiKey: 'blt0000000000000021',
      deliveryToken: 'REDACTED_CONTENTSTACK_TOKEN',
      region: Region.EU,
      environment: 'preview',
      live_preview: {
        preview_token: 'REDACTED_CONTENTSTACK_TOKEN',
        enable: true,
      },
    },
    livePreviewSdkOptions: {
      editableTags: true,
      editButton: {
        enable: true,
      },
    },
  },
})
