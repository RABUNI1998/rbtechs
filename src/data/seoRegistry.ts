export interface PageSeoMetadata {
  path: string;
  title: string;
  h1: string;
  description: string;
  keywords: string;
  image?: string;
}

export const SEO_REGISTRY: Record<string, PageSeoMetadata> = {
  '/': {
    path: '/',
    title: 'RBTECHS | Desktop Software, Websites & Business Systems',
    h1: 'Desktop Software, Websites & Custom Business Systems',
    description: 'RBTECHS (Rabuni Tech Solutions) builds websites, e-commerce stores, offline Windows & Android apps, and custom business systems for clients worldwide.',
    keywords: 'software development studio, website development, e-commerce websites, custom business software, Windows apps, RB DiskCleaner, RBShare, RB Player, Rabuni Tech Solutions, RBTECHS',
    image: 'https://rbtechs.online/og-image.png'
  },
  '/products': {
    path: '/products',
    title: 'RBTECHS App Store | Download Free Software & Apps',
    h1: 'RBTECHS App Store',
    description: 'Download flagship desktop and mobile applications by RBTECHS including RB DiskCleaner, RBShare, RB Player, and RB Audio Extractor. Free, fast, and secure.',
    keywords: 'RBTECHS apps, download apps, RB DiskCleaner, RBShare, RB Player, RB Audio Extractor, Windows utilities, Android software, app store',
    image: 'https://rbtechs.online/og-image.png'
  },
  '/products/rb-downloader': {
    path: '/products/rb-downloader',
    title: 'Download RB Downloader (Free) - Video & Audio Saver | RBTECHS',
    h1: 'RB Downloader - Fast Video & Audio Downloader for Android',
    description: 'Download RB Downloader for Android. Save HD/4K MP4 videos and MP3 audio from 1,000+ websites with ad-free Watch feeds, playlists, and background floating audio player.',
    keywords: 'RB Downloader, Android video downloader, MP3 downloader, ad-free watch, offline video saver, RBTECHS',
    image: 'https://rbtechs.online/store/rbdownloader/icon.png'
  },
  '/products/rb-disk-cleaner': {
    path: '/products/rb-disk-cleaner',
    title: 'Download RB DiskCleaner (Free) - Windows & Android Cleaner | RBTECHS',
    h1: 'RB DiskCleaner - Safe Storage Cleaner & Media Shrinker',
    description: 'Download RB DiskCleaner for Windows 10/11 and Android. 100% offline storage analyzer, WhatsApp & burst photo cleaner, hardware video & photo shrinker, visual disk map & 7-day undo vault.',
    keywords: 'RB DiskCleaner, Windows disk cleaner, Android storage cleaner, WhatsApp cleaner, duplicate photo finder, video compressor Android, visual disk map, CompactOS, free disk space, RBTECHS',
    image: 'https://rbtechs.online/store/rbdiskcleaner/banner.jpg'
  },
  '/products/rb-share': {
    path: '/products/rb-share',
    title: 'Download RBShare (Free) - Fast Wi-Fi File Share | RBTECHS',
    h1: 'RBShare - Fast Wi-Fi File Sharing',
    description: 'Download RBShare for Windows & Android. Transfer files at 100+ MB/s over local Wi-Fi with AES-256 encryption, zero internet data, and live clipboard sync.',
    keywords: 'RBShare, offline file sharing, WiFi file transfer, P2P file transfer, fast file share app, Windows Android file transfer, secure file vault, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-share/banner.png'
  },
  '/products/rb-player': {
    path: '/products/rb-player',
    title: 'Download RB Player (Free) - 4K Media Player | RBTECHS',
    h1: 'RB Player - 4K Universal Media Player',
    description: 'Download RB Player for Windows & Android. Hardware-accelerated 4K/8K media playback with 10-band equalizer, bass boost, and network stream downloader.',
    keywords: 'RB Player, 4K media player, video player with equalizer, Android video player, Windows media player, MKV MP4 player, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-player/logo.png'
  },
  '/products/rb-audio-extractor': {
    path: '/products/rb-audio-extractor',
    title: 'Download RB Audio Extractor (Free) - Windows & Android | RBTECHS',
    h1: 'RB Audio Extractor - Lossless Audio Studio for Windows & Android',
    description: 'Download RB Audio Extractor for Windows & Android. 100% free offline MP3/FLAC/WAV converter, lossless MP4 trimmer, Audio Merger, Slowed + Reverb, and cover art editor.',
    keywords: 'RB Audio Extractor, extract audio from video Android, MP3 converter, FLAC extractor, video trimmer, audio merger, slowed reverb, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-audio-extractor/logo.png'
  },
  '/products/rb-calculator': {
    path: '/products/rb-calculator',
    title: 'Download RB Calculator (Free) - Smart Converter | RBTECHS',
    h1: 'RB Calculator - Smart Scientific Calculator',
    description: 'Download RB Calculator for Android. Modern scientific calculator and unit converter with history tape, memory functions, and currency conversion.',
    keywords: 'RB Calculator, scientific calculator app, math calculator, unit converter Android, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-calculator/logo.png'
  },
  '/products/rb-pdf-reader': {
    path: '/products/rb-pdf-reader',
    title: 'Download RB PDF Reader (Free) - Fast PDF Viewer | RBTECHS',
    h1: 'RB PDF Reader - Fast Document Viewer',
    description: 'Download RB PDF Reader for Windows & Android. Lightweight, lightning-fast PDF viewer with smooth scrolling, night mode, bookmarks, and search.',
    keywords: 'RB PDF Reader, PDF viewer, fast PDF reader, Android PDF viewer, Windows PDF reader, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-pdf-reader/logo.png'
  },
  '/services': {
    path: '/services',
    title: 'Custom Software & Mobile App Development | RBTECHS',
    h1: 'Our Services - Custom Software & App Engineering',
    description: 'Partner with RBTECHS to engineer custom mobile apps, scalable web applications, and automated enterprise Excel solutions built for performance.',
    keywords: 'custom software development, mobile app development, Flutter developers, web development, Excel VBA automation, software engineering, RBTECHS',
    image: 'https://rbtechs.online/og-image.png'
  },
  '/about': {
    path: '/about',
    title: 'About RBTECHS | Software & Website Development Studio',
    h1: 'Desktop Software, Websites & Custom Business Systems',
    description: 'RBTECHS (Rabuni Tech Solutions) is a software development studio building practical websites, desktop & mobile apps, and business systems worldwide.',
    keywords: 'about RBTECHS, Rabuni Tech Solutions, software development studio, website development, custom business systems, Joseph Marfo',
    image: 'https://rbtechs.online/og-image.png'
  },
  '/contact': {
    path: '/contact',
    title: 'Contact RBTECHS | Hire Software Engineers & Get Quote',
    h1: 'Contact RBTECHS - Let us Talk',
    description: 'Get in touch with the RBTECHS engineering team. Request a consultation for custom web, mobile, or enterprise software development projects.',
    keywords: 'contact RBTECHS, hire developers, software consultation, app development quote, custom software',
    image: 'https://rbtechs.online/og-image.png'
  },
  '/review': {
    path: '/review',
    title: 'Leave a Review | RBTECHS Client & Software Reviews',
    h1: 'Share Your Experience with RBTECHS',
    description: 'Leave a quick review for RBTECHS custom websites, e-commerce stores, business systems, or free Windows and Android apps.',
    keywords: 'RBTECHS reviews, client testimonials, RB DiskCleaner review, RBShare review, RBTECHS software',
    image: 'https://rbtechs.online/og-image.png'
  },
  // Privacy Policies
  '/privacy/rb-disk-cleaner': {
    path: '/privacy/rb-disk-cleaner',
    title: 'RB DiskCleaner Privacy Policy & Offline Security | RBTECHS',
    h1: 'RB DiskCleaner Privacy Policy',
    description: 'Official Privacy Policy for RB DiskCleaner. 100% offline Windows storage analysis and cleaning with zero telemetry, zero ads, and zero cloud uploads.',
    keywords: 'RB DiskCleaner privacy policy, offline disk cleaner privacy, RBTECHS privacy',
    image: 'https://rbtechs.online/apps/rb-disk-cleaner/logo.png'
  },
  '/privacy/rb-share': {
    path: '/privacy/rb-share',
    title: 'RBShare Privacy Policy & Data Security | RBTECHS',
    h1: 'RBShare Privacy Policy',
    description: 'Official Privacy Policy and Data Protection standards for RBShare. 100% private local Wi-Fi file transfers with zero cloud transmission.',
    keywords: 'RBShare privacy policy, RBShare data security, RBTECHS privacy',
    image: 'https://rbtechs.online/apps/rb-share/logo.png'
  },
  '/privacy/rb-player': {
    path: '/privacy/rb-player',
    title: 'RB Player Privacy Policy & Permissions | RBTECHS',
    h1: 'RB Player Privacy Policy',
    description: 'Official Privacy Policy for RB Player. Learn how your media playback permissions and privacy are protected with zero background tracking.',
    keywords: 'RB Player privacy policy, media player privacy, RBTECHS privacy',
    image: 'https://rbtechs.online/apps/rb-player/logo.png'
  },
  '/privacy/rb-audio-extractor': {
    path: '/privacy/rb-audio-extractor',
    title: 'RB Audio Extractor Privacy Policy | RBTECHS',
    h1: 'RB Audio Extractor Privacy Policy',
    description: 'Official Privacy Policy for RB Audio Extractor. Complete offline local processing with zero analytics and no third-party data access.',
    keywords: 'RB Audio Extractor privacy policy, audio converter privacy, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-audio-extractor/logo.png'
  },
  '/privacy/rb-calculator': {
    path: '/privacy/rb-calculator',
    title: 'RB Calculator Privacy Policy & Security | RBTECHS',
    h1: 'RB Calculator Privacy Policy',
    description: 'Official Privacy Policy for RB Calculator. No account required, zero telemetry, and complete offline calculator security.',
    keywords: 'RB Calculator privacy policy, calculator privacy, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-calculator/logo.png'
  },
  '/privacy/rb-pdf-reader': {
    path: '/privacy/rb-pdf-reader',
    title: 'RB PDF Reader Privacy Policy & Security | RBTECHS',
    h1: 'RB PDF Reader Privacy Policy',
    description: 'Official Privacy Policy for RB PDF Reader. 100% private on-device PDF document rendering with zero document data collection.',
    keywords: 'RB PDF Reader privacy policy, PDF reader security, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-pdf-reader/logo.png'
  },
  '/privacy/general': {
    path: '/privacy/general',
    title: 'RBTECHS General Privacy Policy | Security Standards',
    h1: 'RBTECHS General Privacy Policy',
    description: 'RBTECHS General Privacy Policy outlining our commitment to enterprise security, user confidentiality, and data protection standards.',
    keywords: 'RBTECHS privacy policy, Rabuni Tech Solutions privacy',
    image: 'https://rbtechs.online/og-image.png'
  },
  '/privacy/security-policy': {
    path: '/privacy/security-policy',
    title: 'RBTECHS Security & Vulnerability Policy | RBTECHS',
    h1: 'RBTECHS Security & Vulnerability Policy',
    description: 'Official Security and Vulnerability Disclosure Policy for RBTECHS applications, client services, and digital infrastructure.',
    keywords: 'RBTECHS security policy, vulnerability disclosure, app security',
    image: 'https://rbtechs.online/og-image.png'
  },
  // Support
  '/support/rb-disk-cleaner': {
    path: '/support/rb-disk-cleaner',
    title: 'RB DiskCleaner Support, SHA-256 & Help Center | RBTECHS',
    h1: 'RB DiskCleaner Customer Support',
    description: 'Get developer help, SHA-256 verification checksums, SmartScreen guide, and troubleshooting for RB DiskCleaner on Windows 10 and Windows 11.',
    keywords: 'RB DiskCleaner support, DiskCleaner help, SHA-256 checksum, Windows SmartScreen, CompactOS, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-disk-cleaner/logo.png'
  },
  '/support/rb-share': {
    path: '/support/rb-share',
    title: 'RBShare Support & Troubleshooting Center | RBTECHS',
    h1: 'RBShare Customer Support',
    description: 'Get developer help, troubleshooting guides, and technical assistance for RBShare offline Wi-Fi file sharing on Windows and Android.',
    keywords: 'RBShare support, RBShare help, Wi-Fi transfer troubleshooting, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-share/logo.png'
  },
  '/support/rb-player': {
    path: '/support/rb-player',
    title: 'RB Player Support & Codec Help Center | RBTECHS',
    h1: 'RB Player Customer Support',
    description: 'Get developer help, codec support, and technical assistance for RB Player 4K Media Studio on Windows and Android devices.',
    keywords: 'RB Player support, RB Player help, video player troubleshooting, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-player/logo.png'
  },
  '/support/rb-audio-extractor': {
    path: '/support/rb-audio-extractor',
    title: 'RB Audio Extractor Support & Help Center | RBTECHS',
    h1: 'RB Audio Extractor Customer Support',
    description: 'Get developer help, SHA-256 verification checksums, and technical assistance for RB Audio Extractor on Windows and Android.',
    keywords: 'RB Audio Extractor support, audio converter help, Android APK SHA-256, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-audio-extractor/logo.png'
  },
  '/support/rb-calculator': {
    path: '/support/rb-calculator',
    title: 'RB Calculator Customer Support & Help | RBTECHS',
    h1: 'RB Calculator Customer Support',
    description: 'Get developer help, feature guides, and technical assistance for RB Calculator scientific converter on Android.',
    keywords: 'RB Calculator support, calculator help, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-calculator/logo.png'
  },
  '/support/rb-pdf-reader': {
    path: '/support/rb-pdf-reader',
    title: 'RB PDF Reader Customer Support & Help | RBTECHS',
    h1: 'RB PDF Reader Customer Support',
    description: 'Get developer help, document viewer troubleshooting, and support for RB PDF Reader on Windows and Android.',
    keywords: 'RB PDF Reader support, PDF reader help, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-pdf-reader/logo.png'
  }
};
