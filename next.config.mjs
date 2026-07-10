/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export statico: `npm run build` genera la cartella `out/`
  // da caricare così com'è su qualsiasi hosting (Apache, nginx, ecc.)
  output: "export",
  // next/image senza server di ottimizzazione
  images: { unoptimized: true },
  // /alternativa -> /alternativa/index.html (necessario sui server statici)
  trailingSlash: true,
};

export default nextConfig;
