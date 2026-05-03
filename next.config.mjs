import withPWAInit from "next-pwa";

const isDev = process.env.NODE_ENV === "development";

/**
 * next-pwa : génère un service worker (Workbox) au build.
 * - register: enregistre le SW automatiquement au mount
 * - skipWaiting: les nouvelles versions s'activent sans attendre
 * - disable en dev : évite la mise en cache pendant les itérations
 *
 * Stratégie de cache : défauts raisonnables (NetworkFirst pour les pages,
 * CacheFirst pour les assets statiques). On affinera à l'étape 14
 * avec des règles spécifiques pour Zmanim et Calendrier offline.
 */
const withPWA = withPWAInit({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: isDev,
  buildExcludes: [/middleware-manifest\.json$/, /app-build-manifest\.json$/],
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.tile.openstreetmap.org" },
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
  experimental: {
    // Tree-shaking icônes Lucide
    optimizePackageImports: ["lucide-react"],
  },
};

export default withPWA(nextConfig);
