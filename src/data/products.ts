import rbDiskCleanerLogo from '../assets/rbdiskcleaner/logo.png';
import rbDiskCleanerBanner from '../assets/rbdiskcleaner/banner.png';

import rbShareLogo from '../assets/rbshare/logo.png';
import rbShareBanner from '../assets/rbshare/banner.png';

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
  faqs?: { question: string; answer: string }[];
  checksums?: { label: string; filename: string; sha256: string; size: string }[];
  comingSoon?: boolean;
}

export const productsData: Product[] = [
  {
    id: 'rb-disk-cleaner',
    name: 'RB DiskCleaner',
    category: 'System Utilities',
    description: '100% offline Windows 10/11 storage analyzer, exact & similar photo finder, NTFS folder shrinker, phone media offloader & safe cleaner.',
    longDescription: 'RB DiskCleaner (v2.1.0) is a fast, lightweight, 100% offline Windows 10 & Windows 11 storage analyzer, photo deduplicator, and safe system cleaner engineered natively in Rust + Tauri v2.\n\nUnlike bloated cleaners that run background services or collect telemetry, RB DiskCleaner launches instantly in a 2.90 MB installer (or 12.87 MB zero-install portable EXE) with zero ads, zero accounts, and zero background daemons.\n\nReclaim gigabytes safely using Smart Cache Scan with a 7-Day Recovery Vault (1-Click Undo), Visual Disk Map + "What Grew?" drive snapshots, Exact SHA-256 & Offline Similar/Burst-Shot Photo Finder with live thumbnails, transparent NTFS LZX folder shrinking & Windows CompactOS, Smart Downloads Organizer, S.M.A.R.T. drive health monitoring, Privacy Trace Sweeper, Secure 3-Pass File Shredder, and Zero-Setup Android/iPhone media backup.\n\nNever touches personal documents, photos, browser logins, passwords, bookmarks, or source code.',
    platforms: ['Windows Setup (GitHub)', 'Windows Portable'],
    downloadUrls: {
      'Windows Setup (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
      'Windows Portable': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
    },
    rating: 5.0,
    downloads: 'New',
    featured: true,
    iconUrl: rbDiskCleanerLogo,
    bannerUrl: rbDiskCleanerBanner,
    screenshots: [
      rbDiskCleanerBanner,
    ],
    features: [
      'Smart Scan & 7-Day Recovery Vault: Safely clears Windows temp, browser caches, dev caches, and leftovers with a Folder-Style Category Grid and 1-Click Undo.',
      'Exact & Similar Photo Finder: SHA-256 exact deduplication plus offline perceptual (dHash) Similar & Burst-Shot Photo detection with live image thumbnails and Keep Highest Quality.',
      'Visual Disk Map & "What Grew?" Diff: Interactive treemap with Explorer breadcrumbs, protected Windows folder locks, in-app file previewer, and folder-growth snapshots.',
      'Shrink Without Deleting (NTFS LZX & CompactOS): Transparently compress heavy game/project folders or Windows OS files (saving 2–4 GB on C:) with 100% reversibility.',
      'Smart Downloads Organizer: Dry-run preview sorts cluttered Downloads into clean folders by file type with built-in 1-Click Undo.',
      'S.M.A.R.T. Drive Health & Privacy Tools: Real-time SSD/HDD health, temperature & wear tracking, Windows Privacy Trace Sweeper, and Secure 3-Pass File Shredder.',
      'Zero-Setup Phone & USB Offloader: Visual media grid for Android (MTP) and iPhone (PTP) backups plus USB/SD drive inspection — 100% offline with zero telemetry.'
    ],
    privacyPolicyUrl: '/privacy/rb-disk-cleaner',
    supportUrl: '/support/rb-disk-cleaner',
    size: '2.90 MB (Setup) / 12.87 MB (Portable)',
    checksums: [
      {
        label: 'Windows Setup Installer',
        filename: 'DiskCleaner_2.1.0_x64-setup.exe',
        sha256: '5E8B72FA1440E876A65E8190CB74A4CDC7F3487B844B123F0E873BB982C5A674',
        size: '2.90 MB',
      },
      {
        label: 'Windows Portable EXE',
        filename: 'DiskCleaner-2.1.0-Portable.exe',
        sha256: '9A683CC091A516E8274535BD1DC8FFD21EB9F1F0C4F1C1720144E4286966CF4F',
        size: '12.87 MB',
      },
    ],
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '2.1.0',
    releaseDate: '2026-12-30',
    languages: ['English'],
    systemRequirements: {
      'Windows': { os: 'Windows 10 (v1809+) / Windows 11 (64-bit)', ram: '2 GB minimum (4 GB recommended)', storage: '15 MB', architecture: 'x64 (Built-in Edge WebView2)' }
    },
    changelog: [
      {
        version: '2.1.0',
        date: '2026-12-30',
        changes: [
          'Offline Similar & Burst-Shot Photo Finder with live thumbnails and Keep Highest Quality',
          '"What Grew?" storage growth snapshots & proportional folder diff inside Disk Map',
          'Power Tools: Transparent NTFS LZX Folder Shrinker, official Windows CompactOS toggle, Smart Downloads Organizer (with 1-Click Undo), Privacy Trace Sweeper, and Secure 3-Pass File Shredder',
          'Physical SSD/HDD S.M.A.R.T. Health & Temperature monitor in Home and This PC diagnostics',
          'In-App File & Image Previewer across Smart Scan, Disk Map, and Duplicate Finder',
          'Zero-Setup Android/iPhone Visual Media Grid and full-page Guide & Hardware Info screen'
        ]
      }
    ],
    faqs: [
      {
        question: 'Will RB DiskCleaner delete my personal files, photos, or browser passwords?',
        answer: 'No. Smart Scan only targets safe temporary caches, logs, and crash dumps. It never touches your Documents, Desktop, Pictures, browser passwords, saved logins, bookmarks, or source code. Review items are moved to a 7-Day Recovery Vault so you can restore anything in 1 click.'
      },
      {
        question: 'Does RB DiskCleaner work offline or send data to the cloud?',
        answer: 'RB DiskCleaner is 100% offline. Every scan, perceptual photo hash, S.M.A.R.T. check, and cleanup runs locally on your PC with zero telemetry, zero ads, and zero cloud uploads.'
      },
      {
        question: 'What is the difference between the Windows Setup Installer and Portable EXE?',
        answer: 'The 2.90 MB Windows Setup Installer adds Start Menu & Desktop shortcuts plus clean Add/Remove Programs uninstallation. The 12.87 MB Portable EXE runs straight from any folder or USB drive with zero installation.'
      },
      {
        question: 'Why does Windows SmartScreen show a blue popup on first launch?',
        answer: 'New independent releases without a paid EV code-signing certificate can trigger Windows SmartScreen until enough users download them. Click "More info" -> "Run anyway", and you can verify our published SHA-256 checksums on the Support page.'
      },
      {
        question: 'What does Windows CompactOS do and is it safe?',
        answer: 'CompactOS is an official Microsoft Windows 10/11 feature that transparently compresses core OS system files using NTFS LZX compression, typically saving 2–4 GB on your C: drive. Windows reads files automatically with zero visible difference, and you can decompress back to standard anytime in 1 click.'
      }
    ]
  },
  {
    id: 'rb-share',
    name: 'RBShare',
    category: 'File Sharing & Utilities',
    description: 'Fast offline Wi-Fi file sharing for Windows, Android & iPhone with built-in music & video players, Phone Clone, Clean Space, and 2-way text sync.',
    longDescription: 'RBShare is a fast, 100% private offline file sharing app built for Windows, Android, and iPhone/Mac (via Web Share).\n\nTransfer photos, 4K videos, full folders, apps, and documents directly over your local Wi-Fi or mobile hotspot without using internet data or uploading anything to the cloud.\n\nOn Android, RBShare also includes built-in Music & Video Players, 1-tap Phone Clone, and Clean Space with a side-by-side Duplicate Photo Finder and Large Files manager. On Windows, enjoy Deep Black OLED Dark Mode, drag-and-drop folder transfers, Windows Explorer right-click send, Connect iPhone Web Share, 2-way text & link sync, and the built-in RB Apps Store.',
    platforms: ['Windows (GitHub)', 'Android (GitHub)'],
    downloadUrls: {
      'Windows (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
      'Android (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
    },
    rating: 5.0,
    downloads: '15k+',
    featured: true,
    iconUrl: rbShareLogo,
    bannerUrl: rbShareBanner,
    screenshots: [
      rbShareBanner,
    ],
    features: [
      'Fast Offline Wi-Fi Sharing: Send photos, videos, apps, documents, and entire folders directly between Android and Windows with zero mobile data.',
      'Connect iPhone & Mac (Web Share): Built-in browser portal lets iPhones, iPads, and Macs send or receive files by scanning a QR code — no app install needed.',
      'Built-In Music & Video Players (Android): Play your phone\'s audio and video files directly inside RBShare without leaving the app.',
      'Clean Space & Phone Clone (Android): Side-by-side Duplicate Photo Finder, Large Files grid with video thumbnails, and guided Phone Clone transfer.',
      'Two-Way Text & Link Sync: Send links, notes, and codes straight between your PC and phone in real time.',
      'Windows Explorer Right-Click Send: Right-click any file or folder in Windows and choose "Send with RBShare".',
      'Private & Ad-Free: Zero ads, zero hidden tracking, Deep Pure Black OLED dark mode, and built-in RB Apps Store with live reviews.'
    ],
    privacyPolicyUrl: '/privacy/rb-share',
    supportUrl: '/support/rb-share',
    size: '12.25 MB (Windows) / 34.29 MB (Android)',
    checksums: [
      {
        label: 'Windows Setup Installer',
        filename: 'RBShare_Setup_1.0.0.exe',
        sha256: 'FCB5C280F6A7516BF8D6494849A226E9EA23DFC0FFE08A5FEBE3558F280823F4',
        size: '12.25 MB',
      },
      {
        label: 'Android APK (64-bit)',
        filename: 'RBShare_android.apk',
        sha256: '87832D41E127FDDD9EC32EA1B720F5BF3F61930957C7D7A88C36ECF89B37C50C',
        size: '34.29 MB',
      },
    ],
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '1.0.0',
    releaseDate: '2026-12-31',
    languages: ['English'],
    systemRequirements: {
      'Windows': { os: 'Windows 10 / 11 (64-bit)', ram: '2 GB minimum', storage: '50 MB', architecture: 'x64' },
      'Android': { os: 'Android 8.0 or higher', ram: '2 GB minimum', storage: '60 MB' }
    },
    changelog: [
      {
        version: '1.0.0',
        date: '2026-12-31',
        changes: [
          'Official v1.0.0 Release for Windows (12.25 MB) & Android (34.29 MB split APK)',
          'New official 3-wave RBSHARE icon & Deep Pure Black OLED dark theme on Windows and Android',
          'Built-in Music & Video Players, Phone Clone, and side-by-side Clean Space Duplicate & Large Files manager on Android',
          'Connect iPhone Web Share portal, QR pairing, Rescan Radar, and live transfer progress & completion notifications',
          'Two-Way Text & Link Sync, folder drag-and-drop, Windows Explorer right-click Send, and RB Apps Store with live reviews'
        ]
      }
    ],
    faqs: [
      {
        question: 'Do I need an internet connection or Wi-Fi router to use RBShare?',
        answer: 'No! RBShare works 100% offline. You can transfer files over your local Wi-Fi network or a phone hotspot with zero internet data used.'
      },
      {
        question: 'Can I send files to iPhones, iPads, or MacBooks?',
        answer: 'Yes! Tap "Connect iPhone" (Web Share) in RBShare, scan the QR code with the iPhone camera or open the address in Safari, and send or receive files directly in the browser.'
      },
      {
        question: 'Is there a limit on file sizes?',
        answer: 'There are no file size limits. You can send large videos, entire folders, and APKs directly over local Wi-Fi with automatic pause and resume support.'
      }
    ]
  },
  {
    id: 'rb-audio-extractor',
    name: 'RB Audio Extractor',
    category: 'Audio & Music Studio',
    description: 'Ultra-fast native C++ audio extractor, high-bitrate MP3/FLAC converter, DSP studio & ID3 tag editor.',
    longDescription: 'RB Audio Extractor is a professional, high-performance desktop studio app for Windows designed to extract crystal-clear audio from any video or audio file with lightning speed.\n\nBuilt with Flutter and native embedded FFmpeg, it offers instant zero-second batch processing, high-bitrate MP3 (320 kbps), bit-for-bit FLAC lossless, uncompressed WAV PCM, AI Vocal & Instrumental stem separation, live audition audio trimming, DSP volume normalization, 2s smooth fade transitions, equalizer presets, and ID3 metadata + album cover tagging.\n\nFeatures custom app color skins (Emerald, Sunset Orange, Crimson Red, Electric Purple, Sapphire Blue) and Pitch Black OLED dark mode.',
    platforms: ['Windows (GitHub)'],
    downloadUrls: {
      'Windows (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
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
      'Custom Accent Color Skins: Switch between Studio Emerald, Sunset Orange, Crimson Red, Electric Purple, and Sapphire Blue.',
    ],
    privacyPolicyUrl: '/privacy/rb-audio-extractor',
    supportUrl: '/support/rb-audio-extractor',
    size: '22.59 MB',
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '1.2.0',
    releaseDate: '2026-08-04',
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
          'Custom Accent Color Skins'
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
        question: 'Is RB Audio Extractor free to use?',
        answer: 'Yes! RB Audio Extractor is 100% free with unlimited extractions, high-res FLAC/320k formats, DSP FX, and ID3 artwork tagging.'
      }
    ]
  },
  {
    id: 'rb-player',
    name: 'RB Player',
    category: 'Media & Video',
    description: 'A powerful 4K universal media player, high-speed video downloader & native audio extractor.',
    longDescription: 'RB Player is a fast 4K Universal Media Player & Video Downloader for Windows and Android. Stream online media links, save supported content offline, and play your local music and video library with hardware acceleration and a 10-band audio equalizer.\n\nPersonal Use Notice: RB Player is built for personal media playback and caching of user-owned or permissioned content. Please respect copyright rules and platform terms of service.',
    platforms: ['Windows (GitHub)', 'Uptodown', 'Android (GitHub)'],
    downloadUrls: {
      'Windows (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
      'Uptodown': 'https://rb-player-windows.en.uptodown.com/windows',
      'Android (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest'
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
      'Universal Network Streamer: Paste compatible video or stream URLs (MP4, HLS, Web Streams) to play directly.',
      'High-Speed Video & Audio Downloader: Save HD/4K videos and high-bitrate MP3 audio locally.',
      'Native Audio Extractor: Extract MP3 or M4A audio from local and streamed videos on Windows and Android.',
      '60 FPS Audio Visualizer: Real-time audio spectrum visualizer for local music playback.',
      '10-Band Audio Equalizer: Fine-tune bass, treble, and vocal clarity with custom presets.',
      'Floating Mini Player: Compact always-on-top video window while working on Windows.',
      'Instant Local Library Indexing: Fast scanning for MP4, MKV, MP3, FLAC, WEBM, and WAV.',
      'Clean & Ad-Free: Hardware-accelerated playback with zero ads.'
    ],
    privacyPolicyUrl: '/privacy/rb-player',
    supportUrl: '/support/rb-player',
    size: '52.60 MB',
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '1.2.1',
    releaseDate: '2026-08-26',
    languages: ['English'],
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
        question: 'What features are included in RB Player?',
        answer: 'RB Player includes unlimited high-speed HD/4K downloads, full access to the AES-256 Encrypted Vault, 10-band audio DSP equalizer, and OpenSubtitles auto-search with zero ads.'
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
