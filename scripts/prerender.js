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
  { id: 'rb-share', src: 'src/assets/rbshare/logo.png' },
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

// 2. Comprehensive dynamic SEO registry for all pages
const routesSeo = [
  // --- HOMEPAGE ---
  {
    path: '/',
    title: 'RBTECHS | Elite Software Engineering & App Studio',
    description: 'RBTECHS (Rabuni Tech Solutions) is an elite software engineering agency specializing in custom mobile applications, enterprise web development, and developer-grade desktop utilities.',
    keywords: 'software development, web design, mobile apps, Flutter developer, Android apps, RBShare, RB Player, Rabuni Tech Solutions, RBTECHS',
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
          "description": "RBTECHS is an elite software engineering agency specializing in bespoke mobile apps, web development, and digital automation solutions.",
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
    title: 'RBTECHS App Store | Download Free Apps & Software Utilities',
    description: 'Explore and download RBTECHS suite of high-speed desktop and mobile applications: RBShare, RB Player, RB Audio Extractor, RB Calculator, and RB PDF Reader.',
    keywords: 'RBTECHS apps, download apps, RBShare, RB Player, RB Audio Extractor, Windows utilities, Android software, app store',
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
          "description": "Explore and download RBTECHS flagship desktop and mobile applications including RBShare, RB Player, and RB Audio Extractor."
        }
      ]
    }
  },

  // --- PRODUCTS (With direct app logo & screenshot assets in Google Schema) ---
  {
    path: '/products/rb-share',
    title: 'Download RBShare (Free) - Ultra-Fast Offline Local Wi-Fi File Sharing | RBTECHS',
    description: 'Download RBShare for Windows & Android. Transfer 4K videos, heavy folders, and APKs at 100+ MB/s over local Wi-Fi without internet. Features military AES-256 encryption and live clipboard sync.',
    keywords: 'RBShare, offline file sharing, WiFi file transfer, P2P file transfer, fast file share app, Windows Android file transfer, secure file vault, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-share/logo.png',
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
          "description": "Ultra high-speed local Wi-Fi P2P file transfer, 4-worker chunk accelerator, military AES-256 vault & cross-platform clipboard sync.",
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
    title: 'Download RB Player (Free) - 4K Universal Media Player & Audio Studio | RBTECHS',
    description: 'Download RB Player for Windows & Android. Hardware-accelerated 4K/8K video playback, 10-band equalizer, bass boost, background audio extractor, and network URL streaming.',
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
                "text": "RB Player supports MP4, MKV, WEBM, AVI, MOV, FLV, MP3, FLAC, AAC, WAV, and OGG formats with full hardware acceleration."
              }
            },
            {
              "@type": "Question",
              "name": "Do I need an internet connection for local files?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No, your local audio and video files play 100% offline. Internet connection is only required for network streaming, OpenSubtitles search, and software updates."
              }
            }
          ]
        }
      ]
    }
  },
  {
    path: '/products/rb-audio-extractor',
    title: 'Download RB Audio Extractor (Free) - Lossless C++ Audio Converter & DSP Studio | RBTECHS',
    description: 'Download RB Audio Extractor for Windows. High-performance native C++ audio extraction, 320k MP3/FLAC converter, waveform trimming, and ID3 tag editing.',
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
          "applicationSubCategory": "Audio Extractor & Converter",
          "softwareVersion": "1.2.0",
          "fileSize": "22.59 MB",
          "image": "https://rbtechs.online/apps/rb-audio-extractor/logo.png",
          "screenshot": [
            "https://rbtechs.online/apps/rb-audio-extractor/banner.png",
            "https://rbtechs.online/apps/rb-audio-extractor/logo.png"
          ],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "ratingCount": "84",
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
          "description": "Native C++ Audio Extractor, 320k MP3/FLAC Converter & DSP Studio.",
          "downloadUrl": "https://github.com/RB-TECHS/rb-apps-releases/releases/latest/download/RB_AudioExtractor_Installer_1.2.0.exe"
        }
      ]
    }
  },
  {
    path: '/products/rb-calculator',
    title: 'Download RB Calculator (Free) - Smart Scientific & Unit Converter | RBTECHS',
    description: 'Download RB Calculator for Android. Fast, intuitive scientific calculator with history tape, memory functions, and currency unit converters.',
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
          "applicationCategory": "ProductivityApplication",
          "softwareVersion": "2.1.4",
          "fileSize": "18 MB",
          "image": "https://rbtechs.online/apps/rb-calculator/logo.png",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "ratingCount": "62",
            "bestRating": "5",
            "worstRating": "1"
          },
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD", "availability": "https://schema.org/InStock" },
          "author": { "@type": "Organization", "name": "RBTECHS TEAM", "url": "https://rbtechs.online/" },
          "description": "Smart Scientific Calculator & Unit Converter for Android."
        }
      ]
    }
  },
  {
    path: '/products/rb-pdf-reader',
    title: 'Download RB PDF Reader (Free) - Fast Document Viewer & Annotator | RBTECHS',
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
          "applicationCategory": "ProductivityApplication",
          "softwareVersion": "3.0.1",
          "fileSize": "45 MB",
          "image": "https://rbtechs.online/apps/rb-pdf-reader/logo.png",
          "screenshot": [
            "https://rbtechs.online/apps/rb-pdf-reader/screenshot.png"
          ],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.7",
            "ratingCount": "45",
            "bestRating": "5",
            "worstRating": "1"
          },
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD", "availability": "https://schema.org/InStock" },
          "author": { "@type": "Organization", "name": "RBTECHS TEAM", "url": "https://rbtechs.online/" },
          "description": "Lightning-fast PDF document reader and annotator."
        }
      ]
    }
  },

  // --- SERVICES, ABOUT & CONTACT ---
  {
    path: '/services',
    title: 'Bespoke Software Development & Mobile Engineering Services | RBTECHS',
    description: 'Partner with RBTECHS to engineer scalable web platforms, high-performance Flutter and Android mobile apps, and automated enterprise data workflows.',
    keywords: 'custom software development, mobile app development, Flutter developers, web development, Excel VBA automation, software engineering, RBTECHS',
    image: 'https://rbtechs.online/og-image.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://rbtechs.online/services" }
          ]
        },
        {
          "@type": "Service",
          "name": "Custom Software & Mobile App Development",
          "provider": { "@type": "Organization", "name": "RBTECHS" },
          "description": "Bespoke mobile applications, scalable web platforms, and advanced Excel automation engineered to perfection."
        }
      ]
    }
  },
  {
    path: '/about',
    title: 'About RBTECHS | Elite Software Engineering & Digital Solutions',
    description: 'Discover RBTECHS (Rabuni Tech Solutions) — engineering robust digital infrastructure, high-performance apps, and bespoke enterprise solutions.',
    keywords: 'about RBTECHS, Rabuni Tech Solutions, software engineering company, Joseph Marfo, enterprise software',
    image: 'https://rbtechs.online/og-image.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://rbtechs.online/about" }
          ]
        },
        {
          "@type": "AboutPage",
          "name": "About RBTECHS",
          "url": "https://rbtechs.online/about",
          "description": "Learn about RBTECHS, an elite software engineering agency delivering high-performance web applications, mobile apps, and enterprise digital solutions."
        }
      ]
    }
  },
  {
    path: '/contact',
    title: 'Contact RBTECHS | Hire Software Engineers & Request Quotes',
    description: 'Get in touch with the RBTECHS engineering team. Request a consultation for custom web, mobile, or enterprise software development projects.',
    keywords: 'contact RBTECHS, hire developers, software consultation, app development quote, custom software',
    image: 'https://rbtechs.online/og-image.png',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rbtechs.online/" },
            { "@type": "ListItem", "position": 2, "name": "Contact Us", "item": "https://rbtechs.online/contact" }
          ]
        },
        {
          "@type": "ContactPage",
          "name": "Contact RBTECHS",
          "url": "https://rbtechs.online/contact",
          "description": "Get in touch with RBTECHS. Partner with our elite software engineering team to build custom web applications, mobile apps, and enterprise software."
        }
      ]
    }
  },

  // --- PRIVACY POLICIES ---
  {
    path: '/privacy/rb-share',
    title: 'RBShare Privacy Policy & Local Data Security | RBTECHS',
    description: 'Official Privacy Policy and Data Protection standards for RBShare. 100% private local Wi-Fi file transfers with zero cloud transmission or telemetry.',
    keywords: 'RBShare privacy policy, RBShare data security, RBTECHS privacy',
    image: 'https://rbtechs.online/apps/rb-share/logo.png',
  },
  {
    path: '/privacy/rb-player',
    title: 'RB Player Privacy Policy & Permissions Guide | RBTECHS',
    description: 'Official Privacy Policy for RB Player developed by josephmarfo and RBTECHS. Learn how local media playback permissions and privacy are protected.',
    keywords: 'RB Player privacy policy, media player privacy, RBTECHS privacy',
    image: 'https://rbtechs.online/apps/rb-player/logo.png',
  },
  {
    path: '/privacy/rb-audio-extractor',
    title: 'RB Audio Extractor Privacy Policy | RBTECHS',
    description: 'Official Privacy Policy for RB Audio Extractor. Complete offline local processing with zero analytics and no third-party data access.',
    keywords: 'RB Audio Extractor privacy policy, audio converter privacy, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-audio-extractor/logo.png',
  },
  {
    path: '/privacy/rb-calculator',
    title: 'RB Calculator Privacy Policy | RBTECHS',
    description: 'Official Privacy Policy for RB Calculator. No account required, no ads, and no data tracking.',
    keywords: 'RB Calculator privacy policy, calculator privacy, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-calculator/logo.png',
  },
  {
    path: '/privacy/rb-pdf-reader',
    title: 'RB PDF Reader Privacy Policy | RBTECHS',
    description: 'Official Privacy Policy for RB PDF Reader. 100% private on-device PDF rendering with zero document data collection.',
    keywords: 'RB PDF Reader privacy policy, PDF reader security, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-pdf-reader/logo.png',
  },
  {
    path: '/privacy/general',
    title: 'RBTECHS General Privacy Policy | Rabuni Tech Solutions',
    description: 'RBTECHS General Privacy Policy outlining our commitment to enterprise security, user confidentiality, and data protection standards.',
    keywords: 'RBTECHS privacy policy, Rabuni Tech Solutions privacy',
    image: 'https://rbtechs.online/og-image.png',
  },
  {
    path: '/privacy/security-policy',
    title: 'RBTECHS Security & Vulnerability Policy | Rabuni Tech Solutions',
    description: 'Official Security and Vulnerability Disclosure Policy for RBTECHS applications and digital services.',
    keywords: 'RBTECHS security policy, vulnerability disclosure, app security',
    image: 'https://rbtechs.online/og-image.png',
  },

  // --- SUPPORT CENTERS ---
  {
    path: '/support/rb-share',
    title: 'RBShare Customer Support & Help Center | RBTECHS',
    description: 'Get developer help, troubleshooting guides, and technical assistance for RBShare offline Wi-Fi file sharing.',
    keywords: 'RBShare support, RBShare help, Wi-Fi transfer troubleshooting, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-share/logo.png',
  },
  {
    path: '/support/rb-player',
    title: 'RB Player Customer Support & Help Center | RBTECHS',
    description: 'Get developer help, codec support, and technical assistance for RB Player 4K Media Studio.',
    keywords: 'RB Player support, RB Player help, video player troubleshooting, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-player/logo.png',
  },
  {
    path: '/support/rb-audio-extractor',
    title: 'RB Audio Extractor Customer Support & Help Center | RBTECHS',
    description: 'Get developer help and technical assistance for RB Audio Extractor native DSP audio conversion.',
    keywords: 'RB Audio Extractor support, audio converter help, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-audio-extractor/logo.png',
  },
  {
    path: '/support/rb-calculator',
    title: 'RB Calculator Customer Support & Help Center | RBTECHS',
    description: 'Get developer help, feature guides, and assistance for RB Calculator.',
    keywords: 'RB Calculator support, calculator help, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-calculator/logo.png',
  },
  {
    path: '/support/rb-pdf-reader',
    title: 'RB PDF Reader Customer Support & Help Center | RBTECHS',
    description: 'Get developer help, document viewer troubleshooting, and support for RB PDF Reader.',
    keywords: 'RB PDF Reader support, PDF reader help, RBTECHS',
    image: 'https://rbtechs.online/apps/rb-pdf-reader/logo.png',
  },
];

function generateHtmlForRoute(seo) {
  const canonicalUrl = `https://rbtechs.online${seo.path === '/' ? '' : seo.path}`;
  const metaImageUrl = seo.image || 'https://rbtechs.online/icon.png';
  let html = baseHtml;

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${seo.title}</title>`);
  html = html.replace(/<meta name="title" content=".*?" \/>/i, `<meta name="title" content="${seo.title}" />`);

  // Replace Description
  html = html.replace(/<meta name="description" content=".*?" \/>/i, `<meta name="description" content="${seo.description}" />`);

  // Replace Keywords
  html = html.replace(/<meta name="keywords" content=".*?" \/>/i, `<meta name="keywords" content="${seo.keywords}" />`);

  // Replace Open Graph tags
  html = html.replace(/<meta property="og:title" content=".*?" \/>/i, `<meta property="og:title" content="${seo.title}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/i, `<meta property="og:description" content="${seo.description}" />`);
  html = html.replace(/<meta property="og:url" content=".*?" \/>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta property="og:image" content=".*?" \/>/i, `<meta property="og:image" content="${metaImageUrl}" />`);

  // Replace Twitter tags
  html = html.replace(/<meta property="twitter:title" content=".*?" \/>/i, `<meta property="twitter:title" content="${seo.title}" />`);
  html = html.replace(/<meta property="twitter:description" content=".*?" \/>/i, `<meta property="twitter:description" content="${seo.description}" />`);
  html = html.replace(/<meta property="twitter:url" content=".*?" \/>/i, `<meta property="twitter:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta property="twitter:image" content=".*?" \/>/i, `<meta property="twitter:image" content="${metaImageUrl}" />`);

  // Insert or Replace Canonical Link
  if (!html.includes('<link rel="canonical"')) {
    html = html.replace('</head>', `  <link rel="canonical" href="${canonicalUrl}" />\n  </head>`);
  } else {
    html = html.replace(/<link rel="canonical" href=".*?" \/>/i, `<link rel="canonical" href="${canonicalUrl}" />`);
  }

  // Replace JSON-LD Schema if specified
  if (seo.schema) {
    const formattedJsonLd = JSON.stringify(seo.schema, null, 2);
    html = html.replace(
      /<script type="application\/ld\+json".*?>[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" data-rh="true">\n${formattedJsonLd}\n    </script>`
    );
  }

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
