import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Habilita forbidden()/unauthorized() para que acesso negado responda 403
  // com UI própria em vez de uma exceção não tratada (HTTP 500).
  experimental: {
    authInterrupts: true,
  },
};

export default nextConfig;
