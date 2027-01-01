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
    id: 'rb-downloader',
    name: 'RB Downloader',
    category: 'Media & Video',
    description: 'Fast universal video & audio downloader for Android with ad-free Watch feed, playlists, subscriptions, and background floating audio player.',
    longDescription: 'RB Downloader is a fast, clean, ad-free Android app for saving publicly accessible videos and audio from 1,000+ websites for personal offline viewing.\n\nPaste any link on the Home screen to save HD/4K MP4 videos or MP3/M4A music with embedded cover art, or browse the built-in Watch tab with country-based feeds, channel Subscriptions, Watch Later, Favorites, and imported playlists.\n\nIncludes a redesigned Downloads queue, built-in offline Video & Audio players with a draggable floating mini-player bubble, automatic pausing for phone calls and other apps, 1-tap Open in RB Player, and the shared RB Apps Store.\n\nPersonal Use Notice: RB Downloader saves publicly accessible, non-DRM media for personal offline viewing. Please respect creators and copyright rules.',
    platforms: ['Android (GitHub)'],
    downloadUrls: {
      'Android (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest/download/RBDownloader_android.apk',
    },
    rating: 5.0,
    downloads: 'New',
    featured: true,
    iconUrl: '/store/rbdownloader/icon.png',
    screenshots: [
      '/store/rbdownloader/screens/screen_1.jpg',
      '/store/rbdownloader/screens/screen_2.jpg',
      '/store/rbdownloader/screens/screen_3.jpg',
      '/store/rbdownloader/screens/screen_4.jpg',
    ],
    features: [
      'Save from 1,000+ Websites: Paste any public link or tap Share from another app to save HD/4K MP4 videos or MP3/M4A audio with cover art.',
      'Ad-Free Watch Tab: Search YouTube, browse trending videos for your country, get personalized feeds, and watch smoothly without ads.',
      'Subscriptions & Playlists: Follow channels with new-upload alerts, manage Watch Later & Favorites, create playlists, or import public YouTube playlists.',
      'Background Audio & Floating Bubble: Keep listening while using other tabs with a draggable square floating mini-player that pauses automatically for phone calls.',
      'Redesigned Downloads Queue: Compact Live/Saved/Retry filters with background progress notifications and instant offline playback.',
      '1-Tap Open in RB Player & RB Store: Hand off saved videos or songs straight into RB Player, or install RBTECHS apps directly from the built-in store.'
    ],
    privacyPolicyUrl: '/privacy/general',
    supportUrl: '/contact',
    size: '74.0 MB (Android)',
    checksums: [
      {
        label: 'Android APK (64-bit)',
        filename: 'RBDownloader_android.apk',
        sha256: '732D930B5472F02757BE735123FEA746F9468EE080796AD5AC0DEDA183DBEFBE',
        size: '73.99 MB',
      },
    ],
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '1.0.0',
    releaseDate: '2027-01-01',
    languages: ['English'],
    systemRequirements: {
      'Android': { os: 'Android 7.0 or higher', ram: '2 GB minimum', storage: '120 MB', architecture: 'arm64-v8a' }
    },
    changelog: [
      {
        version: '1.0.0',
        date: '2027-01-01',
        changes: [
          'Official v1.0.0 Android release with the new Glossy Red Glass icon',
          'Paste Link Home screen, redesigned compact Downloads queue, and plain-English helpful error messages',
          'Watch tab with fast ad-free streaming, Related Videos, Country feed, Subscriptions & Playlists',
          'Background Audio Player with draggable floating square bubble, automatic phone call pausing, and 1-tap Open in RB Player'
        ]
      }
    ],
    faqs: [
      {
        question: 'Does RB Downloader work offline after saving videos?',
        answer: 'Yes! Once a video or MP3 finishes downloading, it appears in the Saved tab and plays 100% offline with the built-in Video & Audio players or RB Player.'
      },
      {
        question: 'Why does RB Downloader pause audio when I get a call?',
        answer: 'RB Downloader respects Android audio focus, so it automatically pauses for incoming or outgoing phone calls, other audio apps, and unplugged headphones.'
      }
    ]
  },
  {
    id: 'rb-disk-cleaner',
    name: 'RB DiskCleaner',
    category: 'System Utilities',
    description: '100% offline Windows & Android storage cleaner, WhatsApp & burst photo finder, hardware Video/Photo Shrinker, visual disk map & 7-Day Undo Vault.',
    longDescription: 'RB DiskCleaner is a fast, lightweight, 100% offline storage analyzer, photo deduplicator, media shrinker, and safe cleaner for both Windows 10/11 (v2.1.0, native Rust + Tauri v2) and Android (v1.0.0).\n\nUnlike bloated cleaners filled with ads, fake RAM boosters, or cloud tracking, RB DiskCleaner works 100% offline with zero ads, zero accounts, and zero telemetry.\n\nOn Android, clean WhatsApp & Telegram media clutter, burst/similar photos (offline perceptual dHash), screenshots, large files, and safe junk with a 7-Day Recovery Vault, Visual Disk Map + "What Grew?" diff, Heavy & Unused Apps inspector, Smart Downloads Organizer, and hardware-accelerated H.264 Video & Batch/Manual Photo Shrinker.\n\nOn Windows, reclaim gigabytes safely using Smart Cache Scan with 7-Day Recovery Vault, Visual Disk Map, Exact & Similar Photo Finder, transparent NTFS LZX folder shrinking & Windows CompactOS, S.M.A.R.T. drive health monitoring, Privacy Trace Sweeper, Secure 3-Pass File Shredder, and Zero-Setup Android/iPhone media backup.',
    platforms: ['Windows Setup (GitHub)', 'Windows Portable', 'Android (GitHub)'],
    downloadUrls: {
      'Windows Setup (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
      'Windows Portable': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
      'Android (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
    },
    rating: 5.0,
    downloads: 'New',
    featured: true,
    iconUrl: rbDiskCleanerLogo,
    bannerUrl: rbDiskCleanerBanner,
    screenshots: [
      rbDiskCleanerBanner,
      '/store/rbdiskcleaner/screens/screen_1.jpg',
      '/store/rbdiskcleaner/screens/screen_2.jpg',
      '/store/rbdiskcleaner/screens/screen_3.jpg',
      '/store/rbdiskcleaner/screens/screen_4.jpg',
    ],
    features: [
      'Smart Scan & 7-Day Recovery Vault (Windows & Android): Safely clears caches, WhatsApp/Telegram clutter, screenshots, and leftovers with 1-tap Undo for 7 days.',
      'Hardware Video & Photo Space Shrinker (Android): GPU-accelerated H.264 video compression (480p / 720p / 1080p) plus interactive manual & 1-tap Auto Photo Shrinker.',
      'Exact & Similar/Burst Photo Finder: Offline perceptual (dHash) Similar & Burst-Shot Photo detection with live thumbnails and automatic Keep Best.',
      'Visual Disk Map & "What Grew?" Diff: Proportional storage treemap and folder-growth snapshots across both Windows and Android.',
      'Heavy & Unused Apps + Smart Downloads Organizer: Spot largest apps & cache on Android, and organize messy Downloads folders with dry-run preview & 1-tap Undo.',
      'Shrink Without Deleting on Windows (NTFS LZX & CompactOS): Transparently compress heavy folders or Windows OS files (saving 2–4 GB) with 100% reversibility.',
      'S.M.A.R.T. Drive Health, Privacy Sweeper & Phone Offloader (Windows): Real-time SSD/HDD health & temperature tracking plus zero-setup Android/iPhone backup.'
    ],
    privacyPolicyUrl: '/privacy/rb-disk-cleaner',
    supportUrl: '/support/rb-disk-cleaner',
    size: '3.07 MB (Win Setup) / 12.99 MB (Portable) / 27.75 MB (Android)',
    checksums: [
      {
        label: 'Android APK (64-bit)',
        filename: 'RBDiskCleaner_android.apk',
        sha256: '5F10B0A89F8A1CE34629FECA3F43C8012044A6B7D6B4BC7C33EB207FBE44BF58',
        size: '27.75 MB',
      },
      {
        label: 'Windows Setup Installer',
        filename: 'DiskCleaner_2.1.0_x64-setup.exe',
        sha256: '8E12B009AB496DC4DDD35421E152833A7056DEDF887940A43E4421BD0A16EDE8',
        size: '3.07 MB',
      },
      {
        label: 'Windows Portable EXE',
        filename: 'DiskCleaner-2.1.0-Portable.exe',
        sha256: '1B47C673DD88CAD7A8C29AFAD6A1B206D2F154EEF7D0A3D966E6442060669AF9',
        size: '12.99 MB',
      },
    ],
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '2.1.0 (Win) / 1.0.0 (Android)',
    releaseDate: '2027-01-01',
    languages: ['English'],
    systemRequirements: {
      'Windows': { os: 'Windows 10 (v1809+) / Windows 11 (64-bit)', ram: '2 GB minimum (4 GB recommended)', storage: '15 MB', architecture: 'x64 (Built-in Edge WebView2)' },
      'Android': { os: 'Android 7.0 or higher', ram: '2 GB minimum', storage: '50 MB', architecture: 'arm64-v8a' }
    },
    changelog: [
      {
        version: '1.0.0 (Android)',
        date: '2027-01-01',
        changes: [
          'Official Android v1.0.0 Release (27.75 MB split APK) — 100% free, offline, zero ads, zero fake RAM boosters',
          'Sky Light & Starry Night OLED Dark themes with transparent glass logo and animated cleaning mascot',
          'WhatsApp & Telegram deep cleaner, offline Burst/Similar Photo Finder (dHash), Screenshots, Large Files & Safe Junk',
          'Hardware-accelerated H.264 Video Shrinker (480p/720p/1080p) + interactive Visual Photo Picker & 1-Tap Auto Photo Shrinker',
          'Visual Disk Map, "What Grew?" growth tracker, Heavy & Unused Apps inspector, Smart Downloads Organizer, and 7-Day Recovery Vault'
        ]
      },
      {
        version: '2.1.0 (Windows)',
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
      '/store/rbshare/screens/screen_1.jpg',
      '/store/rbshare/screens/screen_2.jpg',
      '/store/rbshare/screens/screen_3.jpg',
      '/store/rbshare/screens/screen_4.jpg',
      '/store/rbshare/screens/screen_5.jpg',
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
    size: '12.12 MB (Windows) / 34.35 MB (Android)',
    checksums: [
      {
        label: 'Windows Setup Installer',
        filename: 'RBShare_Setup_1.0.0.exe',
        sha256: '00D3DAFAF26985C729C565429D3E7EED39B37E5B20AA805011556BD3791CF6F6',
        size: '12.12 MB',
      },
      {
        label: 'Android APK (64-bit)',
        filename: 'RBShare_android.apk',
        sha256: '6144F241EE149C8B94FFE643915C73C86579D27D2D11522901AFE51FA5764A99',
        size: '34.35 MB',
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
          'Official v1.0.0 Release for Windows (12.11 MB) & Android (33.77 MB split APK)',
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
    description: '100% free offline video-to-audio converter, lossless MP4 trimmer, Audio Merger, Slowed + Reverb & cover art editor for Windows & Android.',
    longDescription: 'RB Audio Extractor is a fast, 100% free, offline video-to-audio converter and audio studio available for both Windows and Android.\n\nExtract crystal-clear audio from any video or WhatsApp voice note into MP3 (320 / 256 / 192 / 128 kbps), M4A Fast Copy, FLAC Lossless, WAV PCM, AAC, or OGG—or trim and save lossless MP4 video clips directly to your Gallery.\n\nIncludes a live timeline trimmer with a 1-tap 30s Ringtone preset, auto-embedded video frame cover art, Song Info & ID3 tag editor, Batch Queue with live Cancel, multi-track Audio Merger, Equalizer presets, Volume Boost, Fade In/Out, Vocal Focus, Karaoke mode, Slowed + Reverb, in-app Audio & Video players, Android "Share to RB AudioExtractor", and true background extraction with live progress notifications.',
    platforms: ['Windows (GitHub)', 'Android (GitHub)'],
    downloadUrls: {
      'Windows (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
      'Android (GitHub)': 'https://github.com/RB-TECHS/rb-apps-releases/releases/latest',
    },
    rating: 5.0,
    downloads: '10k+',
    featured: true,
    iconUrl: rbAudioExtractorLogo,
    bannerUrl: rbAudioExtractorBanner,
    screenshots: [
      '/store/rbaudioextractor/screens/screen_1.jpg',
      '/store/rbaudioextractor/screens/screen_2.jpg',
      '/store/rbaudioextractor/screens/screen_3.jpg',
      '/store/rbaudioextractor/screens/screen_4.jpg',
      rbAudioExtractorMainUi,
      rbAudioExtractorProFx,
      rbAudioExtractorTrim,
      rbAudioExtractorTagEdit,
    ],
    features: [
      'Fast Offline Conversion (Windows & Android): Extract MP3 (320/256/192/128 kbps), M4A Fast Copy, FLAC Lossless, WAV, AAC, or OGG—plus convert WhatsApp voice notes (.opus/.ogg).',
      'Live Trim Timeline & Lossless Video Trimmer: Preview video or audio inline, drag handles to cut (with 1-tap 30s Ringtone preset), and save either audio or a lossless trimmed MP4 clip.',
      'Auto-Embedded Cover Art & Song Info Editor: Automatically captures a crisp video frame as album cover art inside MP3/M4A/FLAC files, or pick custom cover art and edit tags.',
      'Audio Merger & Batch Queue: Extract multiple videos at once with live progress and Cancel, or merge 2+ tracks from your Library into one seamless 320 kbps MP3.',
      'Sound Effects & Vibe Studio: Equalizer presets, Volume Boost (up to 200%), Balance Volume, 2s Fade In/Out, Vocal Focus, Karaoke mode, and Slowed + Reverb.',
      'In-App Audio & Video Players + Background Service: Play saved audio & videos inside the app, set any clip as your phone ringtone, share directly from Gallery/WhatsApp, and keep converting in the background.',
      'Custom Accent Colors & Pure Black OLED Mode: 100% free with zero ads, zero daily limits, and zero tracking.',
    ],
    privacyPolicyUrl: '/privacy/rb-audio-extractor',
    supportUrl: '/support/rb-audio-extractor',
    size: '22.6 MB (Windows) / 48.52 MB (Android)',
    checksums: [
      {
        label: 'Android APK (64-bit)',
        filename: 'RBAudioExtractor_android.apk',
        sha256: '33A895ABA515AC358B65C31BAFDAEF2C0B49121C437B1F962C90FD3E5DF398A4',
        size: '48.52 MB',
      },
    ],
    developer: 'RBTECHS TEAM',
    ageRating: '4+',
    version: '1.2.0 (Win) / 1.0.0 (Android)',
    releaseDate: '2026-12-31',
    languages: ['English'],
    systemRequirements: {
      'Windows': { os: 'Windows 10 / 11 (64-bit)', ram: '2 GB minimum', storage: '150 MB', architecture: 'x64' },
      'Android': { os: 'Android 8.0 or higher', ram: '2 GB minimum', storage: '100 MB', architecture: 'arm64-v8a / armeabi-v7a' }
    },
    changelog: [
      {
        version: '1.0.0 (Android)',
        date: '2026-12-31',
        changes: [
          'Official Android v1.0.0 Release (48.52 MB split APK) — 100% free with zero ads or daily caps',
          'Inline CapCut-style video & audio preview timeline with 1-tap 30s Ringtone preset & lossless MP4 video saver',
          'Auto-embedded video frame cover art inside MP3/M4A/FLAC + Song Info & Cover editor',
          'Batch extraction queue with live Cancel, multi-track Audio Merger, Slowed + Reverb, EQ, and WhatsApp voice note converter',
          'Built-in Audio & Video players, organized Library (List/Grid, Sort, Multi-Share), Android Share-to-App, and Background Extraction Service'
        ]
      },
      {
        version: '1.2.0 (Windows)',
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
        question: 'Does RB Audio Extractor require internet or installing FFmpeg separately?',
        answer: 'No! Both the Windows and Android versions bundle FFmpeg internally and run 100% offline with zero internet required.'
      },
      {
        question: 'What formats and features are supported on Android?',
        answer: 'You can convert videos and WhatsApp voice notes to MP3 (320/256/192/128 kbps), M4A Fast Copy, FLAC, WAV, AAC, or OGG, save lossless trimmed MP4 videos, merge multiple audio tracks, apply Slowed + Reverb or EQ, embed cover art, and set any track as your ringtone.'
      },
      {
        question: 'Is RB Audio Extractor free to use?',
        answer: 'Yes! RB Audio Extractor is 100% free on both Windows and Android with unlimited extractions, zero ads, and zero paywalls.'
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
    size: '52.60 MB (Windows) / 39.02 MB (Android)',
    checksums: [
      {
        label: 'Android APK (64-bit)',
        filename: 'RBPLAYER_android.apk',
        sha256: '02E2BF5E0F21DFFF81568449440971FD63512F0187F294C075A70B8C5672D16F',
        size: '39.02 MB',
      },
    ],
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
