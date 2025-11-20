import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Impuls | Студія здоров’я',
    short_name: 'Impuls',
    description:
      'Онлайн-запис на масаж, ЛФК та фізичну терапію в студії Impuls. Здоровий рух та підтримка спеціалістів.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#1f7a8c',
    icons: [
      {
        src: '/icon.svg',
        sizes: '512x512',
        type: 'image/svg+xml'
      }
    ]
  };
}
