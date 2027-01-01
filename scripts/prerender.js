import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const publicDir = path.resolve(rootDir, 'public');

if (!fs.existsSync(distDir)) {
  console.error('Error: dist directory does not exist. Run "vite build" first.');
  process.exit(1);
}

// 1. Ensure permanent public asset directories exist for all apps (Logos & Images)
const appsToSync = [
  { id: 'rb-disk-cleaner', src: 'src/assets/rbdiskcleaner/logo.png', banner: 'src/assets/rbdiskcleaner/banner.png' },
  { id: 'rb-share', src: 'src/assets/rbshare/logo.png', banner: 'src/assets/rbshare/banner.png' },
  { id: 'rb-player', src: 'src/assets/rbplayer/logo.png', banner: 'src/assets/rbplayer/windows/network screen.png' },
  { id: 'rb-audio-extractor', src: 'src/assets/rbaudioextractor/logo.png', banner: 'src/assets/rbaudioextractor/banner.png' },
  { id: 'rb-calculator', src: 'src/assets/rbcalculator/logo.png' },
  { id: 'rb-pdf-reader', src: 'src/assets/rbpdfreader/logo.png', screenshot: 'src/assets/rbpdfreader/screenshot.png' },
];

for (const app of appsToSync) {
  const publicAppDir = path.join(publicDir, 'apps', app.id);
  const distAppDir = path.join(distDir, 'apps', app.id);
  fs.mkdirSync(publicAppDir, { recursive: true });
  fs.mkdirSync(distAppDir, { recursive: true });

  if (fs.existsSync(path.join(rootDir, app.src))) {
    fs.copyFileSync(path.join(rootDir, app.src), path.join(publicAppDir, 'logo.png'));
    fs.copyFileSync(path.join(rootDir, app.src), path.join(distAppDir, 'logo.png'));
  }
  if (app.banner && fs.existsSync(path.join(rootDir, app.banner))) {
    fs.copyFileSync(path.join(rootDir, app.banner), path.join(publicAppDir, 'banner.png'));
    fs.copyFileSync(path.join(rootDir, app.banner), path.join(distAppDir, 'banner.png'));
  }
  if (app.screenshot && fs.existsSync(path.join(rootDir, app.screenshot))) {
    fs.copyFileSync(path.join(rootDir, app.screenshot), path.join(publicAppDir, 'screenshot.png'));
    fs.copyFileSync(path.join(rootDir, app.screenshot), path.join(distAppDir, 'screenshot.png'));
  }
}
console.log('✓ Synchronized official static app logos and image assets to /apps/*');

const baseHtmlPath = path.join(distDir, 'index.html');
const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

// 2. Comprehensive dynamic SEO registry (Titles <= 58 chars, Descriptions 135-155 chars)
const routesSeo = [
  // --- HOMEPAGE ---
  {
    path: '/',
    title: 'RBTECHS | Desktop Software, Websites & Business Systems',
    h1: 'Desktop Software, Websites & Custom Business Systems',
    description: 'RBTECHS (Rabuni Tech Solutions) builds websites, e-commerce stores, offline Windows & Android apps, and custom business systems for clients worldwide.',
    keywords: 'software development studio, website development, e-commerce websites, custom business software, Windows apps, RB DiskCleaner, RBShare, RB Player, Rabuni Tech Solutions, RBTECHS',
    image: 'https://rbtechs.online/og-image.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://rbtechs.online/#website",
          "url": "https://rbtechs.online/",
          "name": "RBTECHS",
          "alternateName": "Rabuni Tech Solutions",
          "publisher": {
            "@id": "https://rbtechs.online/#organization"
          },
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://rbtechs.online/products?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        },
        {
          "@type": "Organization",
          "@id": "https://rbtechs.online/#organization",
          "name": "RBTECHS (Rabuni Tech Solutions)",
          "url": "https://rbtechs.online/",
          "logo": "https://rbtechs.online/icon.png",
          "image": "https://rbtechs.online/og-image.png",
          "founder": {
            "@type": "Person",
            "name": "Joseph Marfo"
          },
          "description": "RBTECHS (Rabuni Tech Solutions) is a software development studio building practical websites, e-commerce stores, desktop & mobile apps, and custom business systems worldwide.",
          "contactPoint": {
            "@type": "ContactPoint",
            "email": "support@rbtechs.online",
            "contactType": "Customer Support"
          },
          "sameAs": ["https://github.com/RB-TECHS"]
        }
      ]
    }
  },

  // --- APP STORE CATALOG ---
  {
    path: '/products',
    title: 'RBTECHS App Store | Download Free Software & Apps',
    h1: 'RBTECHS App Store',
    description: 'Download flagship desktop and mobile applications by RBTECHS including RB DiskCleaner, RBShare, RB Player, and RB Audio Extractor. Free, fast, and secure.',
    keywords: 'RBTECHS apps, download apps, RB DiskCleaner, RBShare, RB Player, RB Audio Extractor, Windows utilities, Android software, app store',
    image: 'https://rbtechs.online/og-image.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "App Store", "item": "https://rbtechs.online/products" }
          ]
        },
        {
          "@type": "CollectionPage",
          "name": "RBTECHS App Store",
          "url": "https://rbtechs.online/products",
          "description": "Download flagship desktop and mobile applications by RBTECHS including RB DiskCleaner, RBShare, RB Player, and RB Audio Extractor."
        }
      ]
    }
  },

  // --- PRODUCTS ---
  {
    path: '/products/rb-downloader',
    title: 'Download RB Downloader (Free) - Video & Audio Saver | RBTECHS',
    h1: 'RB Downloader - Fast Video & Audio Downloader for Android',
    description: 'Download RB Downloader for Android. Save HD/4K MP4 videos and MP3 audio from 1,000+ websites with ad-free Watch feeds, playlists, and background floating audio player.',
    keywords: 'RB Downloader, Android video downloader, MP3 downloader, ad-free watch, offline video saver, RBTECHS',
    image: 'https://rbtechs.online/store/rbdownloader/icon.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "App Store", "item": "https://rbtechs.online/products" },
            { "@type": "ListItem", "position": 3, "name": "RB Downloader", "item": "https://rbtechs.online/products/rb-downloader" }
          ]
        },
        {
          "@type": "SoftwareApplication",
          "name": "RB Downloader",
          "operatingSystem": "Android 7.0+",
          "applicationCategory": "MultimediaApplication",
          "softwareVersion": "1.0.0",
          "fileSize": "74.0 MB",
          "image": "https://rbtechs.online/store/rbdownloader/icon.png",
          "screenshot": [
            "https://rbtechs.online/store/rbdownloader/screens/screen_1.jpg",
            "https://rbtechs.online/store/rbdownloader/screens/screen_2.jpg",
            "https://rbtechs.online/store/rbdownloader/screens/screen_3.jpg",
            "https://rbtechs.online/store/rbdownloader/screens/screen_4.jpg"
          ],
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "author": { "@type": "Organization", "name": "RBTECHS TEAM", "url": "https://rbtechs.online/" },
          "description": "Fast universal video & audio downloader for Android with ad-free Watch feed, playlists, subscriptions, and background floating audio player.",
          "downloadUrl": "https://github.com/RB-TECHS/rb-apps-releases/releases/latest/download/RBDownloader_android.apk"
        }
      ]
    }
  },
  {
    path: '/products/rb-disk-cleaner',
    title: 'Download RB DiskCleaner (Free) - Windows Cleaner | RBTECHS',
    h1: 'RB DiskCleaner - Safe Windows Storage Cleaner & Analyzer',
    description: 'Download RB DiskCleaner for Windows 10/11. 100% offline storage analyzer, exact & similar photo finder, NTFS folder shrinker, phone backup & 7-day undo vault.',
    keywords: 'RB DiskCleaner, Windows disk cleaner, duplicate photo finder, similar photo finder, storage analyzer, treemap, NTFS compression, CompactOS, free disk space, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-disk-cleaner/banner.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "App Store", "item": "https://rbtechs.online/products" },
            { "@type": "ListItem", "position": 3, "name": "RB DiskCleaner", "item": "https://rbtechs.online/products/rb-disk-cleaner" }
          ]
        },
        {
          "@type": "SoftwareApplication",
          "name": "RB DiskCleaner",
          "operatingSystem": "Windows 10 (64-bit), Windows 11 (64-bit)",
          "applicationCategory": "UtilitiesApplication",
          "applicationSubCategory": "Disk Cleaner, Storage Analyzer & Duplicate Photo Finder",
          "softwareVersion": "2.1.0",
          "fileSize": "2.90 MB",
          "image": "https://rbtechs.online/apps/rb-disk-cleaner/logo.png",
          "screenshot": [
            "https://rbtechs.online/apps/rb-disk-cleaner/banner.png",
            "https://rbtechs.online/apps/rb-disk-cleaner/logo.png"
          ],
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "author": { "@type": "Organization", "name": "RBTECHS TEAM", "url": "https://rbtechs.online/" },
          "description": "100% offline Windows 10/11 storage analyzer, exact and similar photo finder, NTFS folder shrinker, phone media offloader, S.M.A.R.T. health monitor & safe cleaner with 7-day undo vault.",
          "downloadUrl": "https://github.com/RB-TECHS/rb-apps-releases/releases/latest/download/DiskCleaner_2.1.0_x64-setup.exe"
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Will RB DiskCleaner delete my personal files, photos, or browser passwords?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Smart Scan only targets safe temporary caches, logs, and crash dumps. It never touches personal documents, photos, browser logins, passwords, or bookmarks, and review items go to a 7-Day Recovery Vault with 1-Click Undo."
              }
            },
            {
              "@type": "Question",
              "name": "Does RB DiskCleaner work 100% offline?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Every scan, perceptual photo hash, S.M.A.R.T. check, and cleanup runs locally on your Windows PC with zero telemetry, zero ads, and zero cloud uploads."
              }
            },
            {
              "@type": "Question",
              "name": "What does Windows CompactOS do and is it reversible?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "CompactOS is an official Microsoft Windows 10/11 feature that transparently compresses core OS system files to save 2–4 GB on your C: drive. It is 100% reversible in one click inside Power Tools."
              }
            }
          ]
        }
      ]
    }
  },
  {
    path: '/products/rb-share',
    title: 'Download RBShare (Free) - Fast Wi-Fi File Share | RBTECHS',
    h1: 'RBShare - Fast Wi-Fi File Sharing',
    description: 'Download RBShare for Windows & Android. Transfer files at 100+ MB/s over local Wi-Fi with AES-256 encryption, zero internet data, and live clipboard sync.',
    keywords: 'RBShare, offline file sharing, WiFi file transfer, P2P file transfer, fast file share app, Windows Android file transfer, secure file vault, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-share/banner.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "App Store", "item": "https://rbtechs.online/products" },
            { "@type": "ListItem", "position": 3, "name": "RBShare", "item": "https://rbtechs.online/products/rb-share" }
          ]
        },
        {
          "@type": "SoftwareApplication",
          "name": "RBShare",
          "operatingSystem": "Windows 10, Windows 11, Android",
          "applicationCategory": "UtilitiesApplication",
          "applicationSubCategory": "File Sharing & Local LAN Vault",
          "softwareVersion": "1.0.0",
          "fileSize": "11.07 MB",
          "image": "https://rbtechs.online/apps/rb-share/logo.png",
          "screenshot": [
            "https://rbtechs.online/apps/rb-share/banner.png",
            "https://rbtechs.online/apps/rb-share/logo.png"
          ],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "ratingCount": "128",
            "bestRating": "5",
            "worstRating": "1"
          },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "author": { "@type": "Organization", "name": "RBTECHS TEAM", "url": "https://rbtechs.online/" },
          "description": "Ultra high-speed local Wi-Fi P2P file transfer, 4-worker chunk accelerator, AES-256 vault & cross-platform clipboard sync.",
          "downloadUrl": "https://github.com/RB-TECHS/rb-apps-releases/releases/latest/download/RBShare_Setup_1.0.0.exe"
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Do I need an internet connection or Wi-Fi router to use RBShare?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No! RBShare works 100% offline. You can transfer files over an existing local Wi-Fi network, a mobile phone Wi-Fi hotspot, or a direct PC-to-phone hotspot with zero internet data consumed."
              }
            },
            {
              "@type": "Question",
              "name": "Can I send files to iPhones, iPads, or MacBooks?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! RBShare includes a built-in zero-install WebShare Portal. When you share files, nearby iOS or Mac devices simply open the displayed IP/QR link in Safari or Chrome to download or upload files."
              }
            }
          ]
        }
      ]
    }
  },
  {
    path: '/products/rb-player',
    title: 'Download RB Player (Free) - 4K Media Player | RBTECHS',
    h1: 'RB Player - 4K Universal Media Player',
    description: 'Download RB Player for Windows & Android. Hardware-accelerated 4K/8K media playback with 10-band equalizer, bass boost, and network stream downloader.',
    keywords: 'RB Player, 4K media player, video player with equalizer, Android video player, Windows media player, MKV MP4 player, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-player/logo.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "App Store", "item": "https://rbtechs.online/products" },
            { "@type": "ListItem", "position": 3, "name": "RB Player", "item": "https://rbtechs.online/products/rb-player" }
          ]
        },
        {
          "@type": "SoftwareApplication",
          "name": "RB Player",
          "operatingSystem": "Windows 10, Windows 11, Android",
          "applicationCategory": "MultimediaApplication",
          "applicationSubCategory": "Video Player & Downloader",
          "softwareVersion": "1.2.1",
          "fileSize": "52.60 MB",
          "image": "https://rbtechs.online/apps/rb-player/logo.png",
          "screenshot": [
            "https://rbtechs.online/apps/rb-player/banner.png",
            "https://rbtechs.online/apps/rb-player/logo.png"
          ],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "ratingCount": "210",
            "bestRating": "5",
            "worstRating": "1"
          },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "author": { "@type": "Organization", "name": "RBTECHS TEAM", "url": "https://rbtechs.online/" },
          "description": "4K Universal Media Player, Network Streamer & High-Speed Media Downloader.",
          "downloadUrl": "https://github.com/RB-TECHS/rb-apps-releases/releases/latest/download/RBPlayer_Setup_1.2.1.exe"
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What media formats does RB Player support?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "RB Player natively decodes 4K/8K MKV, MP4, AVI, MOV, FLV, WEBM, MP3, FLAC, AAC, WAV, and live HLS/M3U8 network streams with zero dropped frames."
              }
            },
            {
              "@type": "Question",
              "name": "Can I extract audio from videos with RB Player?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, RB Player includes a native hardware-accelerated audio extractor to export high-bitrate MP3 or M4A audio directly from any video."
              }
            }
          ]
        }
      ]
    }
  },
  {
    path: '/products/rb-audio-extractor',
    title: 'Download RB Audio Extractor (Free) - Audio Studio | RBTECHS',
    h1: 'RB Audio Extractor - Lossless Audio Studio',
    description: 'Download RB Audio Extractor for Windows. High-performance native C++ audio extraction, 320k MP3/FLAC converter, waveform trimmer, and ID3 tag editor.',
    keywords: 'RB Audio Extractor, extract audio from video, MP3 converter, FLAC extractor, lossless audio converter, audio trimmer, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-audio-extractor/logo.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "App Store", "item": "https://rbtechs.online/products" },
            { "@type": "ListItem", "position": 3, "name": "RB Audio Extractor", "item": "https://rbtechs.online/products/rb-audio-extractor" }
          ]
        },
        {
          "@type": "SoftwareApplication",
          "name": "RB Audio Extractor",
          "operatingSystem": "Windows 10, Windows 11",
          "applicationCategory": "AudioApplication",
          "applicationSubCategory": "Audio Extractor & Lossless Converter",
          "softwareVersion": "1.0.0",
          "fileSize": "6.08 MB",
          "image": "https://rbtechs.online/apps/rb-audio-extractor/logo.png",
          "screenshot": [
            "https://rbtechs.online/apps/rb-audio-extractor/banner.png",
            "https://rbtechs.online/apps/rb-audio-extractor/logo.png"
          ],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "ratingCount": "94",
            "bestRating": "5",
            "worstRating": "1"
          },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "author": { "@type": "Organization", "name": "RBTECHS TEAM", "url": "https://rbtechs.online/" },
          "description": "Ultra-fast C++ native audio extraction engine, batch multi-threading, 320kbps MP3/FLAC converter.",
          "downloadUrl": "https://github.com/RB-TECHS/rb-apps-releases/releases/latest/download/RBAudioExtractor_Setup_1.0.0.exe"
        }
      ]
    }
  },
  {
    path: '/products/rb-calculator',
    title: 'Download RB Calculator (Free) - Smart Converter | RBTECHS',
    h1: 'RB Calculator - Smart Scientific Calculator',
    description: 'Download RB Calculator for Android. Modern scientific calculator and unit converter with history tape, memory functions, and currency conversion.',
    keywords: 'RB Calculator, scientific calculator app, math calculator, unit converter Android, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-calculator/logo.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "App Store", "item": "https://rbtechs.online/products" },
            { "@type": "ListItem", "position": 3, "name": "RB Calculator", "item": "https://rbtechs.online/products/rb-calculator" }
          ]
        },
        {
          "@type": "SoftwareApplication",
          "name": "RB Calculator",
          "operatingSystem": "Android",
          "applicationCategory": "UtilitiesApplication",
          "softwareVersion": "1.0.0",
          "fileSize": "8.5 MB",
          "image": "https://rbtechs.online/apps/rb-calculator/logo.png",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD", "availability": "https://schema.org/InStock" },
          "author": { "@type": "Organization", "name": "RBTECHS TEAM", "url": "https://rbtechs.online/" },
          "description": "Clean, lightning-fast scientific calculator with history tape, unit conversions, and formula memory."
        }
      ]
    }
  },
  {
    path: '/products/rb-pdf-reader',
    title: 'Download RB PDF Reader (Free) - Fast PDF Viewer | RBTECHS',
    h1: 'RB PDF Reader - Fast Document Viewer',
    description: 'Download RB PDF Reader for Windows & Android. Lightweight, lightning-fast PDF viewer with smooth scrolling, night mode, bookmarks, and search.',
    keywords: 'RB PDF Reader, PDF viewer, fast PDF reader, Android PDF viewer, Windows PDF reader, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-pdf-reader/logo.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "App Store", "item": "https://rbtechs.online/products" },
            { "@type": "ListItem", "position": 3, "name": "RB PDF Reader", "item": "https://rbtechs.online/products/rb-pdf-reader" }
          ]
        },
        {
          "@type": "SoftwareApplication",
          "name": "RB PDF Reader",
          "operatingSystem": "Windows, Android",
          "applicationCategory": "UtilitiesApplication",
          "softwareVersion": "1.0.0",
          "fileSize": "14.2 MB",
          "image": "https://rbtechs.online/apps/rb-pdf-reader/logo.png",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD", "availability": "https://schema.org/InStock" },
          "author": { "@type": "Organization", "name": "RBTECHS TEAM", "url": "https://rbtechs.online/" },
          "description": "High-speed document viewer with instant page rendering, bookmarks, and night mode."
        }
      ]
    }
  },

  // --- CORE PAGES ---
  {
    path: '/services',
    title: 'Custom Software & Mobile App Development | RBTECHS',
    h1: 'Our Services - Custom Software & App Engineering',
    description: 'Partner with RBTECHS to engineer custom mobile apps, scalable web applications, and automated enterprise Excel solutions built for performance.',
    keywords: 'custom software development, mobile app development, Flutter developers, web development, Excel VBA automation, software engineering, RBTECHS',
    image: 'https://rbtechs.online/og-image.png',
  },
  {
    path: '/about',
    title: 'About RBTECHS | Software & Website Development Studio',
    h1: 'Desktop Software, Websites & Custom Business Systems',
    description: 'RBTECHS (Rabuni Tech Solutions) is a software development studio building practical websites, desktop & mobile apps, and business systems worldwide.',
    keywords: 'about RBTECHS, Rabuni Tech Solutions, software development studio, website development, custom business systems, Joseph Marfo',
    image: 'https://rbtechs.online/og-image.png',
  },
  {
    path: '/contact',
    title: 'Contact RBTECHS | Hire Software Engineers & Get Quote',
    h1: 'Contact RBTECHS - Let us Talk',
    description: 'Get in touch with the RBTECHS engineering team. Request a consultation for custom web, mobile, or enterprise software development projects.',
    keywords: 'contact RBTECHS, hire developers, software consultation, app development quote, custom software',
    image: 'https://rbtechs.online/og-image.png',
  },
  {
    path: '/review',
    title: 'Leave a Review | RBTECHS Client & Software Reviews',
    h1: 'Share Your Experience with RBTECHS',
    description: 'Leave a quick review for RBTECHS custom websites, e-commerce stores, business systems, or free Windows and Android apps.',
    keywords: 'RBTECHS reviews, client testimonials, RB DiskCleaner review, RBShare review, RBTECHS software',
    image: 'https://rbtechs.online/og-image.png',
  },

  // --- PRIVACY POLICIES ---
  {
    path: '/privacy/rb-disk-cleaner',
    title: 'RB DiskCleaner Privacy Policy & Offline Security | RBTECHS',
    h1: 'RB DiskCleaner Privacy Policy',
    description: 'Official Privacy Policy for RB DiskCleaner. 100% offline Windows storage analysis and cleaning with zero telemetry, zero ads, and zero cloud uploads.',
    keywords: 'RB DiskCleaner privacy policy, offline disk cleaner privacy, RBTECHS privacy',
    image: 'https://rbtechs.online/apps/rb-disk-cleaner/logo.png',
  },
  {
    path: '/privacy/rb-share',
    title: 'RBShare Privacy Policy & Data Security | RBTECHS',
    h1: 'RBShare Privacy Policy',
    description: 'Official Privacy Policy and Data Protection standards for RBShare. 100% private local Wi-Fi file transfers with zero cloud transmission.',
    keywords: 'RBShare privacy policy, RBShare data security, RBTECHS privacy',
    image: 'https://rbtechs.online/apps/rb-share/logo.png',
  },
  {
    path: '/privacy/rb-player',
    title: 'RB Player Privacy Policy & Permissions | RBTECHS',
    h1: 'RB Player Privacy Policy',
    description: 'Official Privacy Policy for RB Player. Learn how your media playback permissions and privacy are protected with zero background tracking.',
    keywords: 'RB Player privacy policy, media player privacy, RBTECHS privacy',
    image: 'https://rbtechs.online/apps/rb-player/logo.png',
  },
  {
    path: '/privacy/rb-audio-extractor',
    title: 'RB Audio Extractor Privacy Policy | RBTECHS',
    h1: 'RB Audio Extractor Privacy Policy',
    description: 'Official Privacy Policy for RB Audio Extractor. Complete offline local processing with zero analytics and no third-party data access.',
    keywords: 'RB Audio Extractor privacy policy, audio converter privacy, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-audio-extractor/logo.png',
  },
  {
    path: '/privacy/rb-calculator',
    title: 'RB Calculator Privacy Policy & Security | RBTECHS',
    h1: 'RB Calculator Privacy Policy',
    description: 'Official Privacy Policy for RB Calculator. No account required, zero telemetry, and complete offline calculator security.',
    keywords: 'RB Calculator privacy policy, calculator privacy, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-calculator/logo.png',
  },
  {
    path: '/privacy/rb-pdf-reader',
    title: 'RB PDF Reader Privacy Policy & Security | RBTECHS',
    h1: 'RB PDF Reader Privacy Policy',
    description: 'Official Privacy Policy for RB PDF Reader. 100% private on-device PDF document rendering with zero document data collection.',
    keywords: 'RB PDF Reader privacy policy, PDF reader security, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-pdf-reader/logo.png',
  },
  {
    path: '/privacy/general',
    title: 'RBTECHS General Privacy Policy | Security Standards',
    h1: 'RBTECHS General Privacy Policy',
    description: 'RBTECHS General Privacy Policy outlining our commitment to enterprise security, user confidentiality, and data protection standards.',
    keywords: 'RBTECHS privacy policy, Rabuni Tech Solutions privacy',
    image: 'https://rbtechs.online/og-image.png',
  },
  {
    path: '/privacy/security-policy',
    title: 'RBTECHS Security & Vulnerability Policy | RBTECHS',
    h1: 'RBTECHS Security & Vulnerability Policy',
    description: 'Official Security and Vulnerability Disclosure Policy for RBTECHS applications, client services, and digital infrastructure.',
    keywords: 'RBTECHS security policy, vulnerability disclosure, app security',
    image: 'https://rbtechs.online/og-image.png',
  },

  // --- DEVELOPER SUPPORT ---
  {
    path: '/support/rb-disk-cleaner',
    title: 'RB DiskCleaner Support, SHA-256 & Help Center | RBTECHS',
    h1: 'RB DiskCleaner Customer Support',
    description: 'Get developer help, SHA-256 verification checksums, SmartScreen guide, and troubleshooting for RB DiskCleaner on Windows 10 and Windows 11.',
    keywords: 'RB DiskCleaner support, DiskCleaner help, SHA-256 checksum, Windows SmartScreen, CompactOS, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-disk-cleaner/logo.png',
  },
  {
    path: '/support/rb-share',
    title: 'RBShare Support & Troubleshooting Center | RBTECHS',
    h1: 'RBShare Customer Support',
    description: 'Get developer help, troubleshooting guides, and technical assistance for RBShare offline Wi-Fi file sharing on Windows and Android.',
    keywords: 'RBShare support, RBShare help, Wi-Fi transfer troubleshooting, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-share/logo.png',
  },
  {
    path: '/support/rb-player',
    title: 'RB Player Support & Codec Help Center | RBTECHS',
    h1: 'RB Player Customer Support',
    description: 'Get developer help, codec support, and technical assistance for RB Player 4K Media Studio on Windows and Android devices.',
    keywords: 'RB Player support, RB Player help, video player troubleshooting, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-player/logo.png',
  },
  {
    path: '/support/rb-audio-extractor',
    title: 'RB Audio Extractor Support & Help Center | RBTECHS',
    h1: 'RB Audio Extractor Customer Support',
    description: 'Get developer help and technical assistance for RB Audio Extractor native DSP audio conversion on Windows desktop.',
    keywords: 'RB Audio Extractor support, audio converter help, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-audio-extractor/logo.png',
  },
  {
    path: '/support/rb-calculator',
    title: 'RB Calculator Customer Support & Help | RBTECHS',
    h1: 'RB Calculator Customer Support',
    description: 'Get developer help, feature guides, and technical assistance for RB Calculator scientific converter on Android.',
    keywords: 'RB Calculator support, calculator help, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-calculator/logo.png',
  },
  {
    path: '/support/rb-pdf-reader',
    title: 'RB PDF Reader Customer Support & Help | RBTECHS',
    h1: 'RB PDF Reader Customer Support',
    description: 'Get developer help, document viewer troubleshooting, and support for RB PDF Reader on Windows and Android.',
    keywords: 'RB PDF Reader support, PDF reader help, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-pdf-reader/logo.png',
  },
];

function generateHtmlForRoute(seo) {
  const canonicalUrl = `https://rbtechs.online${seo.path === '/' ? '' : seo.path}`;
  const metaImageUrl = seo.image || 'https://rbtechs.online/icon.png';
  let html = baseHtml;

  // 1. Replace Title tag
  html = html.replace(/<title.*?>.*?<\/title>/i, `<title data-rh="true">${seo.title}</title>`);
  html = html.replace(/<meta.*?name="title".*?\/>/i, `<meta data-rh="true" name="title" content="${seo.title}" />`);

  // 2. Replace Description tag
  html = html.replace(/<meta.*?name="description".*?\/>/i, `<meta data-rh="true" name="description" content="${seo.description}" />`);

  // 3. Replace Keywords tag
  html = html.replace(/<meta.*?name="keywords".*?\/>/i, `<meta data-rh="true" name="keywords" content="${seo.keywords}" />`);

  // 4. Replace Open Graph tags
  html = html.replace(/<meta.*?property="og:title".*?\/>/i, `<meta data-rh="true" property="og:title" content="${seo.title}" />`);
  html = html.replace(/<meta.*?property="og:description".*?\/>/i, `<meta data-rh="true" property="og:description" content="${seo.description}" />`);
  html = html.replace(/<meta.*?property="og:url".*?\/>/i, `<meta data-rh="true" property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta.*?property="og:image".*?\/>/i, `<meta data-rh="true" property="og:image" content="${metaImageUrl}" />`);

  // 5. Replace Twitter tags
  html = html.replace(/<meta.*?property="twitter:title".*?\/>/i, `<meta data-rh="true" property="twitter:title" content="${seo.title}" />`);
  html = html.replace(/<meta.*?property="twitter:description".*?\/>/i, `<meta data-rh="true" property="twitter:description" content="${seo.description}" />`);
  html = html.replace(/<meta.*?property="twitter:url".*?\/>/i, `<meta data-rh="true" property="twitter:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta.*?property="twitter:image".*?\/>/i, `<meta data-rh="true" property="twitter:image" content="${metaImageUrl}" />`);

  // 6. Insert or Replace Canonical Link
  if (!html.includes('rel="canonical"')) {
    html = html.replace('</head>', `  <link data-rh="true" rel="canonical" href="${canonicalUrl}" />\n  </head>`);
  } else {
    html = html.replace(/<link.*?rel="canonical".*?\/>/i, `<link data-rh="true" rel="canonical" href="${canonicalUrl}" />`);
  }

  // 7. Replace JSON-LD Schema if specified
  if (seo.schema) {
    const formattedJsonLd = JSON.stringify(seo.schema, null, 2);
    html = html.replace(
      /<script type="application\/ld\+json".*?>[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" data-rh="true">\n${formattedJsonLd}\n    </script>`
    );
  }

  // 8. Ensure H1 Semantic Body Scaffolding exists for Static/Headless Crawlers
  const semanticH1 = seo.h1 || seo.title;
  const semanticScaffold = `<div id="root"><main style="opacity:0;position:absolute;pointer-events:none;" aria-hidden="true"><h1>${semanticH1}</h1><p>${seo.description}</p></main></div>`;
  html = html.replace(/<div id="root"><\/div>/i, semanticScaffold);

  return html;
}

console.log(`🚀 Prerendering production SEO metadata & Schema graphs for ${routesSeo.length} routes...`);

for (const route of routesSeo) {
  const routeHtml = generateHtmlForRoute(route);
  if (route.path === '/') {
    fs.writeFileSync(baseHtmlPath, routeHtml, 'utf8');
    console.log(`  ✓ Prerendered: / (index.html)`);
  } else {
    const routeDirPath = path.join(distDir, route.path.replace(/^\//, ''));
    fs.mkdirSync(routeDirPath, { recursive: true });
    fs.writeFileSync(path.join(routeDirPath, 'index.html'), routeHtml, 'utf8');
    console.log(`  ✓ Prerendered: ${route.path} -> ${route.path}/index.html`);
  }
}

console.log('✅ Production SEO & Rich Snippet implementation completed successfully!');
