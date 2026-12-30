export interface VideoReview {
  id: string;
  title: string;
  reviewer: string;
  role: string;
  project: string;
  url?: string;
  /** Path under public/, e.g. '/videos/reviews/porshmens-demo.mp4' */
  videoUrl: string;
  /** Optional poster thumbnail image */
  posterUrl?: string;
}

export const VIDEO_REVIEWS: VideoReview[] = [
  {
    id: 'porshmens-demo',
    title: 'Porshmens Perfume Storefront',
    reviewer: 'Porshmens Perfume',
    role: 'Luxury E-Commerce',
    project: 'Animated bag & MoMo checkout',
    url: 'https://porshmensperfume.com',
    videoUrl: '/videos/reviews/porshmens-demo.mp4',
  },
  {
    id: 'muabbys-mobile-demo',
    title: 'Muabbys Interactive Shoe Rack',
    reviewer: 'Muabbys Collection',
    role: 'Retail & Wholesale Store',
    project: '3D-style rack & Shoebox cart',
    url: 'https://muabbys.com',
    videoUrl: '/videos/reviews/muabbys-mobile-demo.mp4',
  },
  {
    id: 'aki-aduni-pwa-demo',
    title: 'AKI Aduni Ventures PWA',
    reviewer: 'AKI Aduni Ventures',
    role: 'Installable PWA Store',
    project: 'Mobile Money & warranty catalog',
    url: 'https://akiaduniventures.com',
    videoUrl: '/videos/reviews/aki-aduni-pwa-demo.mp4',
  },
  {
    id: 'mz-khandies-demo',
    title: 'MZ-Khandies Fashion Lookbook',
    reviewer: 'MZ-Khandies Collection',
    role: 'Fashion E-Commerce',
    project: 'Interactive lookbook & rail',
    url: 'https://khndies.netlify.app',
    videoUrl: '/videos/reviews/mz-khandies-demo.mp4',
  },
  {
    id: 'muabbys-admin-demo',
    title: 'Storefront + Admin Dashboard',
    reviewer: 'Muabbys Admin Suite',
    role: 'Desktop & Admin Panel',
    project: 'Full store + order management',
    url: 'https://muabbys.com',
    videoUrl: '/videos/reviews/muabbys-admin-demo.mp4',
  },
];
