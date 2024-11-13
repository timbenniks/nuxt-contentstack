import { Region } from '@contentstack/delivery-sdk'

export default defineNuxtConfig({
  'modules': ['../src/module'],
  'devtools': { enabled: false },
  'compatibilityDate': '2024-11-13',

  'nuxt-contentstack': {
    debug: true,
    deliverySdkOptions: {
      apiKey: 'blt0000000000000024',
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
      mode: 'builder',
      editButton: {
        enable: true,
      },
    },
    personalizeSdkOptions: {
      enable: true,
      projectUid: 'REDACTED_PERSONALIZE_PROJECT_UID',
    },
  },
})
