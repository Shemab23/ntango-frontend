import { useEffect, useState } from "react";
import { BACKEND_URL } from "../config/env";

export default function BackendStatus() {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const [detail, setDetail] = useState("Connecting...");

  const healthUrl = `${BACKEND_URL}/api/health`;

  useEffect(() => {
    fetch(healthUrl)
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        setStatus("ok");
        setDetail(text || "Connected");
      })
      .catch((err) => {
        setStatus("error");
        setDetail(err instanceof Error ? err.message : "Unreachable");
      });
  }, [healthUrl]);

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-border-subtle bg-surface-card px-5 py-2.5 text-sm">
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          status === "ok"
            ? "bg-secondary animate-pulse"
            : status === "loading"
              ? "bg-primary animate-bounce"
              : "bg-red-500"
        }`}
      />
      <span className="font-mono text-xs text-zinc-400">{healthUrl}</span> hy
      <span
        className={`font-bold uppercase ${
          status === "ok"
            ? "text-secondary"
            : status === "loading"
              ? "text-primary"
              : "text-red-400"
        }`}
      >
        {status === "ok" ? `OK (${detail})` : detail}
      </span>
    </div>
  );
}
