import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Autorise les tests depuis un téléphone sur le même réseau (pnpm dev).
  allowedDevOrigins: ['192.168.*.*'],
  headers: async () => [
    {
      // Empêche un autre site d'afficher le back-office dans une fenêtre cachée.
      source: '/admin/:path*',
      headers: [{ key: 'Content-Security-Policy', value: "frame-ancestors 'none'" }],
    },
  ],
};

export default nextConfig;
