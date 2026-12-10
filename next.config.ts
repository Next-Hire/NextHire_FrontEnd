import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Permite que o dev server responda quando acessado por um host de tunnel
  allowedDevOrigins: ["*.ngrok-free.app", "*.ngrok-free.dev", "*.ngrok.app", "*.ngrok.io", "*.trycloudflare.com"],
  // Encaminha /api/v1 para a API local do mesmo jeito que o browser faria,
  // mas pelo servidor do Next (evita CORS quando o front é acessado via tunnel)
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: "http://localhost:5052/api/v1/:path*",
      },
    ];
  },
  experimental: {
    agentFeedback: true,
    // O proxy do Next em dev corta a requisição em 30s por padrão; a geração de
    // questões pelo Next Agent (LM Studio) leva minutos. 15 min cobre os 3 lotes + retries.
    proxyTimeout: 900_000,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
