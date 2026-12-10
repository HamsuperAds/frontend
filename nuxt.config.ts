import tailwindcss from "@tailwindcss/vite";
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  devServer: {
    port: 3005,
  },
  runtimeConfig: {
    public: {
      devApiUrl: process.env.DEV_API_URL,
    },
  },
  modules: [
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxt/icon",
    "shadcn-nuxt",
    "@vueuse/nuxt",
    "@pinia/nuxt",
    "@sidebase/nuxt-auth",
    "nuxt-vue3-google-signin",
  ],
  css: ["~/assets/css/tailwind.css", "~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  auth: {
    baseURL: process.env.DEV_API_URL,
    globalAppMiddleware: true,
    provider: {
      type: "local",
      endpoints: {
        signIn: { path: "auth/sign-in", method: "post" },
        signOut: { path: "auth/sign-out", method: "post" },
        signUp: { path: "auth/signup", method: "post" },
        getSession: {
          path: "auth/user",
          method: "get",
        },
      },
      session: {
        dataResponsePointer: "/data",
      },
      token: {
        signInResponseTokenPointer: "data/token",
        maxAgeInSeconds: 2592000,
      },
      pages: {
        login: "/auth/login",
      },
    },
  },
  shadcn: {
    prefix: "",
    componentDir: "./app/components/ui",
  },
  googleSignIn: {
    clientId: process.env.GOOGLE_CLIENT_ID,
  },
  app: {
    head: {
      script: [
        {
          src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4335703840024467",
          async: true,
          crossorigin: "anonymous",
        },
      ],
    },
  },
});
