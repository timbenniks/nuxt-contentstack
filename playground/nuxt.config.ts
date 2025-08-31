export default defineNuxtConfig({
  'modules': ['../src/module'],
  'devtools': { enabled: false },
  compatibilityDate: '2025-08-31',

  'nuxt-contentstack': {
    debug: true,
    deliverySdkOptions: {
      apiKey: 'blt0000000000000002',
      deliveryToken: 'REDACTED_CONTENTSTACK_TOKEN',
      region: 'eu',
      environment: 'development',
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
      enable: false,
      projectUid: '',
    },
  },
})
