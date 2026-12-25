import type { NextConfig } from 'next'

// L'archive se construit en site autonome : un dossier de fichiers, sans serveur Next.
const nextConfig: NextConfig = {
  devIndicators: false,
  output: 'export',
  images: { unoptimized: true },
}

export default nextConfig
