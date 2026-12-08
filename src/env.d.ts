/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_BACKEND_URL: string;
  readonly PUBLIC_BACKEND_URL_LIVE: string;
  readonly PUBLIC_ENV: "develop" | "production";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
