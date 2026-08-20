import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'HerbalVerify - Verifikasi Keaslian Produk',
    short_name: 'HerbalVerify',
    description: 'Platform verifikasi keaslian produk herbal dan kosmetik resmi.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f0fff4',
    theme_color: '#2d6a4f',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
