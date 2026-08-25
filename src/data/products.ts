import rbShareLogo from '../assets/rbshare/logo.png';

import rbPlayerLogo from '../assets/rbplayer/logo.png';
import rbPlayerBanner from '../assets/rbplayer/windows/network screen.png';
import rbPlayerAndroid1 from '../assets/rbplayer/android/Screenshot 1.jpg';
import rbPlayerAndroid2 from '../assets/rbplayer/android/Screenshot 2.png';
import rbPlayerAndroid3 from '../assets/rbplayer/android/Screenshot 3.jpg';
import rbPlayerAndroid4 from '../assets/rbplayer/android/Screenshot 4.jpg';
import rbPlayerAndroid5 from '../assets/rbplayer/android/Screenshot 5.jpg';
import rbPlayerAndroid6 from '../assets/rbplayer/android/Screenshot 6.jpg';
import rbPlayerWin1 from '../assets/rbplayer/windows/equilizer.jpg';
import rbPlayerWin2 from '../assets/rbplayer/windows/folder screen.jpg';
import rbPlayerWin3 from '../assets/rbplayer/windows/downloads.png';
import rbPlayerWin4 from '../assets/rbplayer/windows/network screen.png';

import rbCalcLogo from '../assets/rbcalculator/logo.png';
import rbCalcAndroid1 from '../assets/rbcalculator/android/Screenshot 1.jpg';
import rbCalcAndroid2 from '../assets/rbcalculator/android/Screenshot 2.jpg';
import rbCalcAndroid3 from '../assets/rbcalculator/android/Screenshot 3.jpg';
import rbCalcAndroid4 from '../assets/rbcalculator/android/Screenshot 4.jpg';
import rbCalcAndroid5 from '../assets/rbcalculator/android/Screenshot 5.jpg';
import rbCalcAndroid6 from '../assets/rbcalculator/android/Screenshot 6.jpg';
import rbCalcAndroid7 from '../assets/rbcalculator/android/Screenshot 7.jpg';
import rbCalcAndroid8 from '../assets/rbcalculator/android/Screenshot 8.jpg';

import rbAudioExtractorLogo from '../assets/rbaudioextractor/logo.png';
import rbAudioExtractorBanner from '../assets/rbaudioextractor/banner.png';
import rbAudioExtractorMainUi from '../assets/rbaudioextractor/main_ui.png';
import rbAudioExtractorProFx from '../assets/rbaudioextractor/pro_fx.png';
import rbAudioExtractorTrim from '../assets/rbaudioextractor/trim.png';
import rbAudioExtractorTagEdit from '../assets/rbaudioextractor/tag_edit.png';
import rbAudioExtractorInAppPlay from '../assets/rbaudioextractor/in_app_play.png';
import rbAudioExtractorWhiteTheme from '../assets/rbaudioextractor/white_theme.png';
import rbPdfReaderLogo from '../assets/rbpdfreader/logo.png';
import rbPdfReaderScreenshot from '../assets/rbpdfreader/screenshot.png';

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  platforms: string[];
  downloadUrls?: Record<string, string>;
  rating: number;
  downloads: string;
  featured: boolean;
  iconUrl: string;
  bannerUrl?: string;
  screenshots: string[];
  features: string[];
  privacyPolicyUrl: string;
  supportUrl: string;
  size: string;
  developer: string;
  ageRating: string;
  version: string;
  releaseDate: string;
  changelog?: { version: string; date: string; changes: string[] }[];
  systemRequirements?: Record<string, { os: string; ram: string; storage: string; architecture?: string }>;
  videoTrailerUrl?: string;
  languages?: string[];
  pricing?: { type: string; price: string };
  faqs?: { question: string; answer: string }[];
  comingSoon?: boolean;
}

export const productsData: Product[] = [
  {
    id: 'rb-share',
    name: 'RBShare',
    category: 'File Sharing & Utilities',
    description: 'Ultra high-speed local Wi-Fi P2P file transfer, 4-worker chunk accelerator, military AES-256 vault & cross-platform clipboard sync.',
    longDescription: 'RBShare is a high-speed, 100% private Local P2P File Transfer & Vault application engineered for Windows, Android, and Web.\n\nPowered by a custom multi-worker chunk acceleration engine, RBShare streams 4K videos, heavy folder structures, APKs, documents, and large datasets over your local Wi-Fi or hotspot at speeds up to 100+ MB/s—without using internet data, cellular bandwidth, or third-party cloud servers.\n\nFeatures 2-way real-time clipboard synchronization, zero-install WebShare portal for iPhones & Macs with HTML5 Screen WakeLock, military-grade AES-256 wire encryption, and automatic Windows Explorer right-click integration.',
    platforms: ['Windows (Direct)', 'Android', 'Web Portal'],
    downloadUrls: {
      'Windows (Direct)': 'https://github.com/RABUNI1998/rb-apps-releases/releases/latest/download/RBShare_Setup_1.0.0.exe',
      'Android': 'https://github.com/RABUNI1998/rb-apps-releases/releases/latest/download/RBShare.apk',
      'Web Portal': 'http://127.0.0.1:52520/web'
    },
    rating: 5.0,
    downloads: '15k+',
    featured: true,
    iconUrl: rbShareLogo,
    bannerUrl: rbShareLogo,
    screenshots: [
      rbShareLogo,
    ],
    features: [
      '🚀 Turbo 4-Worker Chunk Accelerator: Parallel HTTP Range streaming reaching speeds up to 100+ MB/s over local Wi-Fi.',
      '🛡️ Military AES-256 Wire Encryption: Secure CBC mode with dynamic SHA-256 key derivation and random IV prefixing.',
      '📋 Two-Way Live Clipboard Sync: Instantly bridge copied text, URLs, OTPs, and notes across PC and mobile in real time.',
      '🌐 Zero-Install WebShare Portal: Web browser interface allowing iPhones, iPads, and MacBooks to upload and download files directly.',
      '📂 Folder & App Vault: Transfer entire recursive directory structures and installed Android APKs with zero compression loss.',
      '🖱️ Windows Explorer Context Menu: 1-click right-click "Send with RBShare" integrated into Windows Explorer.',
      '🔒 100% Private Local LAN: Zero cloud transmission, zero tracking SDKs, zero telemetry, and zero ads.'
    ],
    privacyPolicyUrl: '/privacy/rb-share',
    supportUrl: '/support/rb-share',
    size: '~25 MB',
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '1.0.0',
    releaseDate: '2026-08-25',
    pricing: { type: 'Free & Open', price: 'Free' },
    languages: ['English', 'Spanish', 'French', 'German', 'Arabic', 'Chinese', 'Hindi', 'Portuguese'],
    systemRequirements: {
      'Windows': { os: 'Windows 10 / 11 (64-bit)', ram: '2 GB minimum', storage: '80 MB', architecture: 'x64' },
      'Android': { os: 'Android 8.0 or higher', ram: '2 GB minimum', storage: '40 MB' }
    },
    changelog: [
      {
        version: '1.0.0',
        date: '2026-08-25',
        changes: [
          'Initial Release of RBShare for Windows & Android',
          'Turbo Multi-Worker Chunk Accelerator (100MB/s+)',
          'Two-Way Real-Time Clipboard Synchronization',
          'Light & Dark OLED UI Modes with 8 Localized Languages',
          'Zero-Install WebShare Portal with HTML5 Screen WakeLock & Auto-Resume',
          'Windows Explorer Right-Click Context Menu Integration'
        ]
      }
    ],
    faqs: [
      {
        question: 'Do I need an internet connection or Wi-Fi router to use RBShare?',
        answer: 'No! RBShare works 100% offline. You can transfer files over an existing local Wi-Fi network, a mobile phone Wi-Fi hotspot, or a direct PC-to-phone hotspot with zero internet data consumed.'
      },
      {
        question: 'Can I send files to iPhones, iPads, or MacBooks?',
        answer: 'Yes! RBShare includes a built-in zero-install WebShare Portal. When you share files, nearby iOS or Mac devices simply open the displayed IP/QR link in Safari or Chrome to download or upload files.'
      },
      {
        question: 'Is there a limit on file sizes?',
        answer: 'There are no file size limits. You can send gigabytes of 4K videos, full software installers, and large backup archives with automatic HTTP Range pause & resume support.'
      }
    ]
  },
  {
    id: 'rb-audio-extractor',
    name: 'RB Audio Extractor',
    category: 'Audio & Music Studio',
    description: 'Ultra-fast native C++ audio extractor, high-bitrate MP3/FLAC converter, DSP studio & ID3 tag editor.',
    longDescription: 'RB Audio Extractor is a professional, high-performance desktop studio app for Windows designed to extract crystal-clear audio from any video or audio file with lightning speed.\n\nBuilt with Flutter and native embedded FFmpeg, it offers instant zero-second batch processing, high-bitrate MP3 (320 kbps), bit-for-bit FLAC lossless, uncompressed WAV PCM, AI Vocal & Instrumental stem separation, live audition audio trimming, DSP volume normalization, 2s smooth fade transitions, equalizer presets, and ID3 metadata + album cover tagging.\n\nFeatures custom app color skins (Emerald, Sunset Orange, Crimson Red, Electric Purple, Sapphire Blue) and Pitch Black OLED dark mode.',
    platforms: ['Windows (Direct)', 'Microsoft Store'],
    downloadUrls: {
      'Windows (Direct)': 'https://github.com/RABUNI1998/rb-apps-releases/releases/latest/download/RB_AudioExtractor_Installer_1.2.0.exe',
      'Microsoft Store': 'https://apps.microsoft.com/detail/9p1xr5lk893d?hl=en-US&gl=AZ',
    },
    rating: 5.0,
    downloads: '10k+',
    featured: true,
    iconUrl: rbAudioExtractorLogo,
    bannerUrl: rbAudioExtractorBanner,
    screenshots: [
      rbAudioExtractorMainUi,
      rbAudioExtractorProFx,
      rbAudioExtractorTrim,
      rbAudioExtractorTagEdit,
      rbAudioExtractorInAppPlay,
      rbAudioExtractorWhiteTheme,
    ],
    features: [
      'Native C++ Engine: 0.2s Direct Copy M4A Instant & 320 kbps High-Bitrate MP3/FLAC/WAV extraction.',
      'AI Stem Focus Modes: AI Vocal Focus and Karaoke Mode phase-cancel filters.',
      'Live Audition Trimmer: Visual wave audition trimmer to cut audio with millisecond accuracy.',
      'Pro DSP Studio: Automatic Volume Normalization (loudnorm), 2s Fade In/Out transitions & Bass/Vocal EQ presets.',
      'ID3 Tag & Cover Editor: Edit track titles, artist, album, genre, year, and embed custom high-res album artwork.',
      'In-App Background Player: Listen to extracted files in-app without interrupting background playback.',
      'Custom App Color Skins: Switch between Studio Emerald, Sunset Orange, Crimson Red, Electric Purple, and Sapphire Blue.',
    ],
    privacyPolicyUrl: '/privacy/rb-audio-extractor',
    supportUrl: '/support/rb-audio-extractor',
    size: '~45 MB',
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '1.2.0',
    releaseDate: '2026-08-04',
    pricing: { type: 'Pro Version', price: '20 GHS Lifetime' },
    languages: ['English'],
    systemRequirements: {
      'Windows': { os: 'Windows 10 / 11 (64-bit)', ram: '2 GB minimum', storage: '150 MB', architecture: 'x64' }
    },
    changelog: [
      {
        version: '1.2.0',
        date: '2026-08-04',
        changes: [
          'Release Version 1.2.0 for Windows Desktop',
          'Embedded native C++ FFmpeg engine with M4A, MP3 320k, FLAC, WAV',
          'Pro DSP FX Studio (Normalize Volume, Fade In/Out, EQ presets)',
          'Live Audition Audio Trimmer and ID3 Artwork Editor',
          'Custom Accent Color Skins & Paystack Pro License Integration'
        ]
      }
    ],
    faqs: [
      {
        question: 'Does RB Audio Extractor require installing FFmpeg separately?',
        answer: 'No! The app bundles native C++ FFmpeg dynamic libraries internally. It runs 100% standalone and offline without requiring external software.'
      },
      {
        question: 'What audio formats can I extract to?',
        answer: 'You can extract to M4A Instant (0.2s direct copy), MP3 320 kbps, MP3 256 kbps, MP3 192 kbps, FLAC Lossless, WAV Studio PCM, AAC, OGG, AI Vocal Focus, and AI Instrumental Karaoke Mode.'
      },
      {
        question: 'How does the Pro License work?',
        answer: 'The Pro License is a one-time 20 GHS lifetime purchase via Paystack (Mobile Money or Credit Card) that unlocks unlimited daily extractions, high-res FLAC/320k formats, DSP FX, and ID3 artwork tagging.'
      }
    ]
  },
  {
    id: 'rb-player',
    name: 'RB Player',
    category: 'Media & Video',
    description: 'A powerful 4K universal media player, high-speed video downloader & native audio extractor.',
    longDescription: 'RB Player is a powerful, modern 4K Universal Media Player & High-Speed Video Downloader for Windows & Android. Effortlessly stream online media, paste video links to download content offline, and enjoy your local music and video collection with hardware acceleration and dynamic 3D audio visualizers.\n\nWhether you are watching 4K movies, stream-caching online media, tuning frequencies with the 10-band DSP equalizer, or extracting high-bitrate audio from videos, RB Player is the ultimate media companion.\n\n⚠️ Personal Use Notice: RB Player is designed for personal media playback and caching of user-owned or permissioned content. Please respect copyright rules and the terms of service of video platforms.',
    platforms: ['Windows (Direct)', 'Microsoft Store', 'Uptodown', 'Android'],
    downloadUrls: {
      'Windows (Direct)': 'https://github.com/RABUNI1998/rb-apps-releases/releases/latest/download/RBPlayer_Setup_1.0.6.exe',
      'Microsoft Store': 'https://apps.microsoft.com/store/detail/9PNMJ4TXZ4BZ?cid=DevShareMCLPCS',
      'Uptodown': 'https://rb-player-windows.en.uptodown.com/windows',
      'Android': 'https://github.com/RABUNI1998/rb-apps-releases/releases/latest/download/RBPlayer.apk'
    },
    rating: 4.9,
    downloads: '50k+',
    featured: true,
    iconUrl: rbPlayerLogo,
    bannerUrl: rbPlayerBanner,
    screenshots: [
      rbPlayerWin4,
      rbPlayerWin3,
      rbPlayerWin1,
      rbPlayerWin2,
      rbPlayerAndroid1,
      rbPlayerAndroid2,
      rbPlayerAndroid3,
      rbPlayerAndroid4,
      rbPlayerAndroid5,
      rbPlayerAndroid6,
    ],
    features: [
      '🎬 Universal Network Streamer: Paste any video or stream URL (MP4, HLS, Web Streams) to stream or play instantly.',
      '⚡ High-Speed Video & Audio Downloader: Save HD/4K videos and high-bitrate MP3 audio directly to your device.',
      '🎵 Native Audio Extractor: High-bitrate MP3/M4A audio extraction from local and streamed videos (Android & Windows).',
      '🌊 Animated Audio Visualizer: Mesmerizing 60 FPS glowing neon audio spectrum that pulses to your music.',
      '🎛️ 10-Band Audio Equalizer: Fine-tune bass, treble, and vocal clarity with custom audio presets.',
      '🪟 Floating Mini Player: Transparent hover-fade video window to keep watching while working on Windows.',
      '🚀 Instant 0-Second Library Indexing: Ultra-fast local media scanning supporting MP4, MKV, MP3, FLAC, WEBM, and WAV.',
      '🧠 Smart & Clean: Auto-detects 4K/HD quality, includes 3 free trial downloads (Pro upgrade available), zero ads.',
    ],
    privacyPolicyUrl: '/privacy/rb-player',
    supportUrl: '/support/rb-player',
    size: '~60 MB',
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '1.0.3',
    releaseDate: '2026-07-21',
    pricing: { type: 'Pro Version', price: '20 GHS/month' },
    languages: ['English'],
    videoTrailerUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    systemRequirements: {
      'Windows': { os: 'Windows 10 version 1809 or higher', ram: '4 GB minimum', storage: '200 MB', architecture: 'x64, ARM64' },
      'Android': { os: 'Android 8.0 or higher', ram: '2 GB minimum', storage: '100 MB' }
    },
    changelog: [
      {
        version: '1.0.3',
        date: '2026-07-21',
        changes: [
          'Instant 0-second local media library indexing',
          'Real-time 60 FPS animated audio spectrum visualizer',
          'Native LGPL FFmpeg frame extraction for 100% video format support',
          'Universal network link streaming & background downloader',
          'Enhanced 10-band DSP equalizer and mini player controls'
        ]
      },
      {
        version: '1.0.1',
        date: '2026-07-08',
        changes: ['Initial release for Windows and Android', 'Added network streaming features', 'Secure Private Vault features']
      }
    ],
    faqs: [
      {
        question: 'What media formats does RB Player support?',
        answer: 'RB Player supports MP4, MKV, WEBM, AVI, MOV, FLV, MP3, FLAC, AAC, WAV, and OGG formats with full hardware acceleration.'
      },
      {
        question: 'Do I need an internet connection for local files?',
        answer: 'No, your local audio and video files play 100% offline. Internet connection is only required for network streaming, OpenSubtitles search, and software updates.'
      },
      {
        question: 'What features are included in RB Player Pro?',
        answer: 'RB Player Pro includes unlimited high-speed HD/4K downloads, full access to the AES-256 Encrypted Vault, 10-band audio DSP equalizer, and OpenSubtitles auto-search.'
      }
    ]
  },
  {
    id: 'rb-calculator',
    name: 'RB Calculator',
    category: 'Productivity',
    description: 'An advanced scientific calculator and unit converter wrapped in a stunning, modern interface.',
    longDescription: 'Go beyond basic math. RB Calculator offers a comprehensive suite of mathematical tools including graphing capabilities, complex number support, unit conversions across 50+ categories, and a sleek history tape. Perfect for students, engineers, and everyday users who demand precision and style.',
    platforms: ['Android'],
    rating: 4.8,
    downloads: '25k+',
    featured: false,
    comingSoon: true,
    iconUrl: rbCalcLogo,
    screenshots: [
      rbCalcAndroid1,
      rbCalcAndroid2,
      rbCalcAndroid3,
      rbCalcAndroid4,
      rbCalcAndroid5,
      rbCalcAndroid6,
      rbCalcAndroid7,
      rbCalcAndroid8,
    ],
    features: [
      'Standard, Scientific, and Programmer modes',
      'Real-time graphing of complex equations',
      'Extensive unit and currency converter',
      'Shareable history tape',
    ],
    privacyPolicyUrl: '/privacy/rb-calculator',
    supportUrl: '/support/rb-calculator',
    size: '18 MB',
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '2.1.4',
    releaseDate: '2025-11-12'
  },
  {
    id: 'rb-pdf-reader',
    name: 'RB PDF Reader',
    category: 'Productivity',
    description: 'A lightning-fast PDF viewer and editor designed for seamless document management.',
    longDescription: 'Read, annotate, sign, and organize your PDF documents with unparalleled speed. RB PDF Reader handles massive documents with ease, offering smooth scrolling, advanced search, and a suite of annotation tools. Your ultimate digital desk.',
    platforms: ['Windows', 'Android'],
    rating: 4.7,
    downloads: '80k+',
    featured: false,
    comingSoon: true,
    iconUrl: rbPdfReaderLogo,
    screenshots: [
      rbPdfReaderScreenshot,
    ],
    features: [
      'Lightning-fast rendering engine',
      'Rich annotation tools (highlight, draw, text)',
      'Form filling and digital signatures',
      'Document merging and splitting',
      'Dark mode optimized for reading',
    ],
    privacyPolicyUrl: '/privacy/rb-pdf-reader',
    supportUrl: '/support/rb-pdf-reader',
    size: '45 MB',
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '3.0.1',
    releaseDate: '2026-02-28'
  }
];

export function getProductById(id: string): Product | undefined {
  return productsData.find(p => p.id === id);
}
