const isLive =
  import.meta.env.PUBLIC_ENV === "production" ||
  import.meta.env.PUBLIC_ENV === "develop";

const rawUrl = isLive
  ? import.meta.env.PUBLIC_BACKEND_URL_LIVE || "http://localhost:4001"
  : import.meta.env.PUBLIC_BACKEND_URL || "http://localhost:4000";

export const BACKEND_URL = rawUrl.replace(/\/$/, "");
