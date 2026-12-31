import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  Globe,
  HardDrive,
  Lock,
  MessageSquarePlus,
  Play,
  ShieldCheck,
  Smartphone,
  Star,
  Table2,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import { productsData } from '../data/products';
import { SEO_REGISTRY } from '../data/seoRegistry';
import { VIDEO_REVIEWS } from '../data/videoReviews';
import { getAppDownloads, getClientTestimonials, type ClientTestimonial } from '../lib/firebase';
import { buildWhatsAppUrl } from '../lib/whatsapp';

// Hero carousel images (swap or append your own generated images here anytime)
import diskCleanerBanner from '../assets/rbdiskcleaner/banner.png';
import diskCleanerLogo from '../assets/rbdiskcleaner/logo.png';
import rbShareBanner from '../assets/rbshare/banner.png';
import rbShareLogo from '../assets/rbshare/logo.png';
import audioExtractorUi from '../assets/rbaudioextractor/main_ui.png';
import audioExtractorLogo from '../assets/rbaudioextractor/logo.png';
import rbPlayerScreen from '../assets/rbplayer/windows/network screen.png';
import rbPlayerLogo from '../assets/rbplayer/logo.png';

// Client & portfolio visuals
import clientRabuniShops from '../assets/clients/rabuni-shops.jpg';
import clientVotecastHub from '../assets/clients/votecasthub.png';
import clientMuabbys from '../assets/clients/muabbys.webp';
import clientPorshmens from '../assets/clients/porshmens.jpg';
import clientDerbys from '../assets/clients/derbys.jpg';
import clientAki from '../assets/clients/aki-enterprise.webp';
import clientTfec from '../assets/clients/tfec.png';
import clientDannieApps from '../assets/DannieApps.png';
import clientNecel from '../assets/necel.png';
import clientKgw from '../assets/kgw.png';
import clientPhds from '../assets/PHDS.png';

interface HeroSlide {
  id: string;
  label: string;
  name: string;
  meta: string;
  tagline: string;
  image: string;
  icon: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'rb-disk-cleaner',
    label: 'DiskCleaner',
    name: 'RB DiskCleaner',
    meta: 'Windows 10/11 · v2.1.0 · 2.90 MB',
    tagline:
      'Offline storage analyzer, similar photo finder, NTFS folder shrinker & 7-day undo vault.',
    image: diskCleanerBanner,
    icon: diskCleanerLogo,
  },
  {
    id: 'rb-share',
    label: 'RBShare',
    name: 'RBShare',
    meta: 'Windows & Android · v1.0.0 · Offline Wi-Fi',
    tagline:
      'Fast offline Wi-Fi file sharing with iPhone Web Share, built-in media players, Clean Space & 2-way text sync.',
    image: rbShareBanner,
    icon: rbShareLogo,
  },
  {
    id: 'rb-audio-extractor',
    label: 'Audio Extractor',
    name: 'RB Audio Extractor',
    meta: 'Windows 10/11 · v1.2.0 · Native C++',
    tagline:
      'Fast 320k MP3/FLAC audio extraction, waveform trimmer, DSP studio & ID3 artwork editor.',
    image: audioExtractorUi,
    icon: audioExtractorLogo,
  },
  {
    id: 'rb-player',
    label: 'RB Player',
    name: 'RB Player',
    meta: 'Windows & Android · v1.2.1',
    tagline:
      'Hardware-accelerated 4K media player, network streamer & 10-band audio equalizer.',
    image: rbPlayerScreen,
    icon: rbPlayerLogo,
  },
];

const TRUST_PILLARS = [
  {
    icon: WifiOff,
    title: '100% Offline Core',
    desc: 'Runs locally on your PC or phone with zero cloud uploads.',
    accent: 'bg-[#EAF4F8] text-[#0B5D7A] border-[#B6DCE9]',
    bar: 'bg-[#0B5D7A]',
    corner: '#0B5D7A',
  },
  {
    icon: Lock,
    title: 'Zero Ads or Bloat',
    desc: 'Clean standalone installers with no bundled offers.',
    accent: 'bg-[#FFF8CC] text-[#9A6700] border-[#FFE14D]',
    bar: 'bg-[#FFD21F]',
    corner: '#FFD21F',
  },
  {
    icon: ShieldCheck,
    title: 'SHA-256 Verified',
    desc: 'Official releases published on GitHub with checksums.',
    accent: 'bg-[#FFE8E9] text-[#E62E32] border-[#FFB3B5]',
    bar: 'bg-[#FF3B3F]',
    corner: '#FF3B3F',
  },
  {
    icon: HardDrive,
    title: 'Lightweight Native',
    desc: 'Engineered in Rust, C++, and Flutter for everyday hardware.',
    accent: 'bg-[#EAF4F8] text-[#0B5D7A] border-[#B6DCE9]',
    bar: 'bg-[#0B5D7A]',
    corner: '#0B5D7A',
  },
];

const SERVICES_SUMMARY = [
  {
    icon: Globe,
    topic: 'Website / Store',
    title: 'Websites & E-Commerce',
    desc: 'Fast, responsive business websites, online stores, and church or organization portals.',
    topBar: 'bg-[#0B5D7A]',
    iconStyle: 'bg-[#EAF4F8] text-[#0B5D7A] border border-[#B6DCE9]',
    geo: 'wireframe',
  },
  {
    icon: Smartphone,
    topic: 'Windows / Mobile App',
    title: 'Windows & Mobile Apps',
    desc: 'Native desktop utilities and Android applications engineered for speed and offline reliability.',
    topBar: 'bg-[#FFD21F]',
    iconStyle: 'bg-[#FFF8CC] text-[#9A6700] border border-[#FFE14D]',
    geo: 'devices',
  },
  {
    icon: Code2,
    topic: 'Business System',
    title: 'Business Systems',
    desc: 'School management, hospital & church software, inventory control, and custom POS systems.',
    topBar: 'bg-[#FF3B3F]',
    iconStyle: 'bg-[#FFE8E9] text-[#E62E32] border border-[#FFB3B5]',
    geo: 'nodes',
  },
  {
    icon: Table2,
    topic: 'Excel & VBA',
    title: 'Excel & VBA Automation',
    desc: 'Automated reporting templates, VBA macros, financial models, and management dashboards.',
    topBar: 'bg-[#0B5D7A]',
    iconStyle: 'bg-[#EAF4F8] text-[#0B5D7A] border border-[#B6DCE9]',
    geo: 'spreadsheet',
  },
] as const;

const APP_CARD_ACCENTS = [
  { bar: 'bg-[#0B5D7A]', geo: 'treemap' as const },
  { bar: 'bg-[#FFD21F]', geo: 'p2p' as const },
  { bar: 'bg-[#FF3B3F]', geo: 'waveform' as const },
  { bar: 'bg-[#147B9E]', geo: 'viewport' as const },
];

type SoftwareGeoVariant =
  | 'treemap'
  | 'p2p'
  | 'waveform'
  | 'viewport'
  | 'wireframe'
  | 'devices'
  | 'nodes'
  | 'spreadsheet';

function SectionTriad({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 mb-1.5">
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        <span className="w-6 h-1.5 rounded-xs bg-[#0B5D7A]" />
        <span className="w-3 h-1.5 rounded-xs bg-[#FFD21F]" />
        <span className="w-2 h-1.5 rounded-xs bg-[#FF3B3F]" />
      </span>
      <span className="text-xs font-bold uppercase tracking-wider text-[#0B5D7A]">
        {label}
      </span>
    </div>
  );
}

/* Purpose-built software engineering geometric motifs (zero decorative fluff) */
function CardGeoAccent({ variant }: { variant: SoftwareGeoVariant }) {
  switch (variant) {
    case 'treemap':
      /* DiskCleaner: nested rectangular storage treemap blocks */
      return (
        <svg aria-hidden="true" viewBox="0 0 96 72" className="w-20 h-16 pointer-events-none" fill="none">
          <rect x="28" y="6" width="36" height="28" rx="3" fill="#EAF4F8" stroke="#0B5D7A" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="68" y="6" width="22" height="16" rx="3" fill="#FFD21F" fillOpacity="0.85" />
          <rect x="68" y="26" width="22" height="20" rx="3" fill="#FF3B3F" fillOpacity="0.8" />
          <rect x="28" y="38" width="18" height="18" rx="3" fill="#0B5D7A" fillOpacity="0.18" />
          <rect x="50" y="38" width="14" height="18" rx="3" fill="#FFF8CC" stroke="#FFD21F" strokeWidth="1.5" />
        </svg>
      );
    case 'p2p':
      /* RBShare: 4 parallel LAN data-stream lanes linking two nodes */
      return (
        <svg aria-hidden="true" viewBox="0 0 96 72" className="w-20 h-16 pointer-events-none" fill="none">
          <rect x="20" y="14" width="14" height="32" rx="3" fill="#EAF4F8" stroke="#0B5D7A" strokeWidth="1.5" />
          <rect x="76" y="14" width="14" height="32" rx="3" fill="#FFF8CC" stroke="#FFD21F" strokeWidth="1.5" />
          <line x1="38" y1="20" x2="72" y2="20" stroke="#0B5D7A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="42" y1="27" x2="68" y2="27" stroke="#FFD21F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="38" y1="34" x2="72" y2="34" stroke="#FF3B3F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="44" y1="41" x2="66" y2="41" stroke="#0B5D7A" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'waveform':
      /* RB Audio Extractor: precision DSP audio waveform bars */
      return (
        <svg aria-hidden="true" viewBox="0 0 96 72" className="w-20 h-16 pointer-events-none" fill="none">
          {[
            { x: 24, y: 26, h: 16, fill: '#0B5D7A', op: 0.35 },
            { x: 33, y: 16, h: 36, fill: '#0B5D7A', op: 0.85 },
            { x: 42, y: 10, h: 48, fill: '#FF3B3F', op: 0.9 },
            { x: 51, y: 20, h: 28, fill: '#FFD21F', op: 0.95 },
            { x: 60, y: 14, h: 40, fill: '#0B5D7A', op: 0.7 },
            { x: 69, y: 22, h: 24, fill: '#FFD21F', op: 0.8 },
            { x: 78, y: 28, h: 12, fill: '#0B5D7A', op: 0.3 },
          ].map((b) => (
            <rect key={b.x} x={b.x} y={b.y} width="5" height={b.h} rx="2.5" fill={b.fill} fillOpacity={b.op} />
          ))}
        </svg>
      );
    case 'viewport':
      /* RB Player: 4K media frame + equalizer timeline */
      return (
        <svg aria-hidden="true" viewBox="0 0 96 72" className="w-20 h-16 pointer-events-none" fill="none">
          <rect x="22" y="10" width="68" height="42" rx="5" fill="#EAF4F8" stroke="#0B5D7A" strokeOpacity="0.45" strokeWidth="1.5" />
          <polygon points="50,22 65,31 50,40" fill="#0B5D7A" />
          <rect x="28" y="45" width="26" height="3" rx="1.5" fill="#FF3B3F" />
          <rect x="56" y="45" width="28" height="3" rx="1.5" fill="#FFD21F" />
        </svg>
      );
    case 'wireframe':
      /* Websites & E-Commerce: browser window wireframe grid */
      return (
        <svg aria-hidden="true" viewBox="0 0 96 72" className="w-20 h-16 pointer-events-none" fill="none">
          <rect x="20" y="8" width="70" height="50" rx="5" fill="#FFFFFF" stroke="#0B5D7A" strokeOpacity="0.4" strokeWidth="1.5" />
          <line x1="20" y1="19" x2="90" y2="19" stroke="#0B5D7A" strokeOpacity="0.25" strokeWidth="1.2" />
          <circle cx="27" cy="13.5" r="2" fill="#FF3B3F" />
          <circle cx="34" cy="13.5" r="2" fill="#FFD21F" />
          <circle cx="41" cy="13.5" r="2" fill="#0B5D7A" />
          <rect x="26" y="24" width="32" height="14" rx="2" fill="#EAF4F8" />
          <rect x="62" y="24" width="22" height="28" rx="2" fill="#FFF8CC" stroke="#FFD21F" strokeWidth="1.2" />
          <rect x="26" y="42" width="32" height="10" rx="2" fill="#0B5D7A" fillOpacity="0.16" />
        </svg>
      );
    case 'devices':
      /* Windows & Mobile Apps: desktop window paired with mobile device frame */
      return (
        <svg aria-hidden="true" viewBox="0 0 96 72" className="w-20 h-16 pointer-events-none" fill="none">
          <rect x="18" y="10" width="52" height="36" rx="4" fill="#EAF4F8" stroke="#0B5D7A" strokeWidth="1.5" />
          <rect x="24" y="18" width="18" height="22" rx="2" fill="#FFFFFF" />
          <rect x="46" y="18" width="18" height="9" rx="2" fill="#FFD21F" />
          <rect x="46" y="31" width="18" height="9" rx="2" fill="#0B5D7A" fillOpacity="0.25" />
          <rect x="62" y="22" width="24" height="38" rx="4" fill="#FFFFFF" stroke="#0B5D7A" strokeWidth="1.8" />
          <rect x="67" y="28" width="14" height="10" rx="2" fill="#FF3B3F" fillOpacity="0.85" />
          <line x1="67" y1="44" x2="81" y2="44" stroke="#0B5D7A" strokeOpacity="0.35" strokeWidth="2" />
          <line x1="67" y1="50" x2="77" y2="50" stroke="#FFD21F" strokeWidth="2" />
        </svg>
      );
    case 'nodes':
      /* Business Systems: orthogonal connected workflow & database nodes */
      return (
        <svg aria-hidden="true" viewBox="0 0 96 72" className="w-20 h-16 pointer-events-none" fill="none">
          <path d="M34 20 H54 V46 H74" stroke="#0B5D7A" strokeOpacity="0.45" strokeWidth="1.8" />
          <path d="M54 20 H74" stroke="#FFD21F" strokeWidth="2" />
          <rect x="18" y="12" width="18" height="16" rx="3" fill="#EAF4F8" stroke="#0B5D7A" strokeWidth="1.5" />
          <rect x="72" y="12" width="18" height="16" rx="3" fill="#FFF8CC" stroke="#FFD21F" strokeWidth="1.5" />
          <rect x="72" y="38" width="18" height="16" rx="3" fill="#FFE8E9" stroke="#FF3B3F" strokeWidth="1.5" />
          <circle cx="54" cy="20" r="3.5" fill="#FF3B3F" />
          <circle cx="54" cy="46" r="3.5" fill="#0B5D7A" />
        </svg>
      );
    case 'spreadsheet':
      /* Excel & VBA Automation: spreadsheet cells + rising analytics bars */
      return (
        <svg aria-hidden="true" viewBox="0 0 96 72" className="w-20 h-16 pointer-events-none" fill="none">
          <rect x="20" y="10" width="70" height="48" rx="4" fill="#FFFFFF" stroke="#0B5D7A" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="20" y1="22" x2="90" y2="22" stroke="#0B5D7A" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="20" y1="34" x2="90" y2="34" stroke="#0B5D7A" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="20" y1="46" x2="90" y2="46" stroke="#0B5D7A" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="44" y1="10" x2="44" y2="58" stroke="#0B5D7A" strokeOpacity="0.2" strokeWidth="1" />
          <rect x="52" y="38" width="8" height="16" rx="1.5" fill="#0B5D7A" fillOpacity="0.7" />
          <rect x="64" y="28" width="8" height="26" rx="1.5" fill="#FFD21F" />
          <rect x="76" y="18" width="8" height="36" rx="1.5" fill="#FF3B3F" />
        </svg>
      );
  }
}

interface ClientProject {
  id: string;
  name: string;
  tag: string;
  work: string;
  url: string | null;
  image: string;
  fit: 'cover' | 'cover-top' | 'mockup' | 'logo';
}

const CLIENTS: ClientProject[] = [
  {
    id: 'rabuni-shops',
    name: 'Rabuni Shops',
    tag: 'SaaS Platform',
    work: 'Multi-tenant online store builder with Mobile Money & card checkout, WhatsApp orders, and custom domains.',
    url: 'https://rabuni.shop',
    image: clientRabuniShops,
    fit: 'cover',
  },
  {
    id: 'votecasthub',
    name: 'VotecastHub GH',
    tag: 'Voting & Events',
    work: 'Online voting and ticketing platform for Ghana awards & events with USSD voting and live organizer analytics.',
    url: 'https://www.votecasthub.com',
    image: clientVotecastHub,
    fit: 'mockup',
  },
  {
    id: 'muabbys',
    name: 'Muabbys Store',
    tag: 'E-Commerce',
    work: 'Retail & wholesale handcrafted footwear store in Ghana with Paystack MoMo checkout and PWA admin dashboard.',
    url: 'https://muabbys.com',
    image: clientMuabbys,
    fit: 'cover-top',
  },
  {
    id: 'porshmens',
    name: 'Porshmens Perfume',
    tag: 'E-Commerce',
    work: 'Original perfumes & luxury birthday gift-box storefront in Kumasi with Paystack MoMo & nationwide delivery.',
    url: 'https://porshmensperfume.com',
    image: clientPorshmens,
    fit: 'cover',
  },
  {
    id: 'derbys-collection',
    name: "Derby's Collection",
    tag: 'Fashion Store',
    work: "Interactive menswear showroom for 2-piece co-ord sets with Paystack MoMo & WhatsApp ordering.",
    url: null,
    image: clientDerbys,
    fit: 'cover',
  },
  {
    id: 'aki-aduni',
    name: 'AKI Aduni Ventures',
    tag: 'Electronics Store',
    work: 'Smartphones, electronics & accessories store in Ghana with warranty catalog and inventory admin.',
    url: 'https://akiaduniventures.com',
    image: clientAki,
    fit: 'logo',
  },
  {
    id: 'tfec',
    name: 'True Faith Church (TFEC)',
    tag: 'Church + Admin',
    work: 'Church website + admin dashboard for 200+ branches, sermons, media & administration.',
    url: 'https://tfec.netlify.app',
    image: clientTfec,
    fit: 'logo',
  },
  {
    id: 'dannie',
    name: 'Dannie Apps',
    tag: 'E-Commerce',
    work: 'Online e-commerce store and digital retail storefront.',
    url: 'https://dannieappsventures.com',
    image: clientDannieApps,
    fit: 'logo',
  },
  {
    id: 'necel',
    name: 'Necel Luxury Hair',
    tag: 'E-Commerce',
    work: 'E-Commerce Store & Product Catalog.',
    url: 'https://necelluxuryhair.com',
    image: clientNecel,
    fit: 'logo',
  },
  {
    id: 'kgw',
    name: 'K Gyamfi Water Supply',
    tag: 'Business Software',
    work: 'Business Operations & Software Support.',
    url: null,
    image: clientKgw,
    fit: 'logo',
  },
  {
    id: 'phds',
    name: 'PHDS',
    tag: 'Custom Software',
    work: 'Custom Software & Digital Solutions.',
    url: null,
    image: clientPhds,
    fit: 'logo',
  },
];

const RECENT_RELEASES = [
  {
    date: 'Dec 2026',
    appId: 'rb-disk-cleaner',
    appName: 'RB DiskCleaner',
    version: 'v2.1.0',
    note: 'Added offline Similar Photo Finder, What Grew diff, NTFS LZX & CompactOS, S.M.A.R.T. health, and 7-day undo vault.',
  },
  {
    date: 'Aug 2026',
    appId: 'rb-player',
    appName: 'RB Player',
    version: 'v1.2.1',
    note: 'Hardware-accelerated 4K playback, 10-band equalizer, native audio extraction, and floating mini-player.',
  },
  {
    date: 'Dec 2026',
    appId: 'rb-share',
    appName: 'RBShare',
    version: 'v1.0.0',
    note: 'Official Windows & Android release with offline Wi-Fi folder sharing, iPhone Web Share, built-in media players, Clean Space, and OLED dark mode.',
  },
  {
    date: 'Aug 2026',
    appId: 'rb-audio-extractor',
    appName: 'RB Audio Extractor',
    version: 'v1.2.0',
    note: 'Embedded C++ FFmpeg engine, 320k MP3/FLAC conversion, live waveform trimmer, and ID3 artwork editor.',
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [liveDownloads, setLiveDownloads] = useState<Record<string, number>>({});
  const [testimonials, setTestimonials] = useState<ClientTestimonial[]>([]);
  const [unmutedVideoId, setUnmutedVideoId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);
  const videoReelRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  // Autoplay muted when video reel scrolls into view; pause cleanly when off-screen
  useEffect(() => {
    const container = videoReelRef.current;
    if (!container || VIDEO_REVIEWS.length === 0) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        Object.values(videoRefs.current).forEach((el) => {
          if (!el) return;
          if (entry.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const toggleVideoSound = (targetId: string) => {
    setUnmutedVideoId((prev) => {
      const next = prev === targetId ? null : targetId;
      Object.entries(videoRefs.current).forEach(([id, el]) => {
        if (!el) return;
        const shouldUnmute = id === next;
        el.muted = !shouldUnmute;
        if (shouldUnmute) {
          el.play().catch(() => {});
        }
      });
      return next;
    });
  };

  const shippedApps = productsData.filter((p) => !p.comingSoon);
  const upcomingApps = productsData.filter((p) => p.comingSoon);
  const currentSlide = HERO_SLIDES[activeSlide];

  // Auto-advance hero carousel
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Load real live download counts from Firebase
  useEffect(() => {
    let active = true;
    const ids = productsData.filter((p) => !p.comingSoon).map((p) => p.id);
    Promise.all(ids.map((id) => getAppDownloads(id).then((d) => ({ id, total: Number(d?.total || 0) }))))
      .then((results) => {
        if (!active) return;
        const map: Record<string, number> = {};
        for (const r of results) {
          if (r.total > 0) map[r.id] = r.total;
        }
        setLiveDownloads(map);
      })
      .catch(() => {
        // Ignore offline/Firebase errors gracefully
      });
    return () => {
      active = false;
    };
  }, []);

  // Load live client testimonials from Firebase
  useEffect(() => {
    let active = true;
    getClientTestimonials()
      .then((list) => {
        if (active) setTestimonials(list.slice(0, 6));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  };

  const pageSeo = SEO_REGISTRY['/'];
  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://rbtechs.online/#website',
        url: 'https://rbtechs.online/',
        name: 'RBTECHS',
        alternateName: 'Rabuni Tech Solutions',
        publisher: { '@id': 'https://rbtechs.online/#organization' },
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://rbtechs.online/products?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        '@id': 'https://rbtechs.online/#organization',
        name: 'RBTECHS (Rabuni Tech Solutions)',
        url: 'https://rbtechs.online/',
        logo: 'https://rbtechs.online/icon.png',
        image: 'https://rbtechs.online/og-image.png',
        founder: { '@type': 'Person', name: 'Joseph Marfo' },
        description:
          'Independent software studio building fast, offline-first Windows and Android utilities alongside custom web and business software.',
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'support@rbtechs.online',
          contactType: 'Customer Support',
        },
        sameAs: ['https://github.com/RB-TECHS'],
      },
    ],
  };

  return (
    <div className="w-full bg-white text-slate-900">
      <Helmet>
        <title>{pageSeo.title}</title>
        <meta name="title" content={pageSeo.title} />
        <meta name="description" content={pageSeo.description} />
        <meta name="keywords" content={pageSeo.keywords} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rbtechs.online/" />
        <meta property="og:title" content={pageSeo.title} />
        <meta property="og:description" content={pageSeo.description} />
        <meta property="og:image" content={pageSeo.image || 'https://rbtechs.online/og-image.png'} />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://rbtechs.online/" />
        <meta property="twitter:title" content={pageSeo.title} />
        <meta property="twitter:description" content={pageSeo.description} />
        <meta property="twitter:image" content={pageSeo.image || 'https://rbtechs.online/og-image.png'} />

        <link rel="canonical" href="https://rbtechs.online/" />
        <script type="application/ld+json">{JSON.stringify(homeJsonLd)}</script>
      </Helmet>

      {/* HERO WITH INTERACTIVE APP SHOWCASE CAROUSEL */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#F0F7FB] via-[#F7FBFC] to-white border-b border-slate-200/80 geo-grid-bg">
        {/* Software Architecture Circuit & Modular Node Blueprint (Top-Right & Bottom-Left) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 380 300"
          className="hidden lg:block absolute top-0 right-0 w-96 h-72 pointer-events-none"
          fill="none"
        >
          {/* Orthogonal system routing lines */}
          <path d="M120 40 H240 V120 H340" stroke="#0B5D7A" strokeOpacity="0.18" strokeWidth="2" />
          <path d="M240 40 H310 V76" stroke="#FFD21F" strokeWidth="2.5" />
          <path d="M190 120 V190 H340" stroke="#FF3B3F" strokeOpacity="0.55" strokeWidth="2" />
          {/* Modular software blocks */}
          <rect x="292" y="20" width="44" height="32" rx="6" fill="#EAF4F8" stroke="#0B5D7A" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="300" y="28" width="16" height="4" rx="2" fill="#0B5D7A" />
          <rect x="300" y="36" width="26" height="4" rx="2" fill="#FFD21F" />
          <rect x="284" y="96" width="52" height="36" rx="6" fill="#FFF8CC" stroke="#FFD21F" strokeWidth="1.5" />
          <rect x="292" y="106" width="20" height="4" rx="2" fill="#0B5D7A" />
          <rect x="292" y="114" width="32" height="4" rx="2" fill="#FF3B3F" />
          {/* Circuit junction nodes */}
          <circle cx="240" cy="40" r="5" fill="#0B5D7A" />
          <circle cx="240" cy="120" r="5" fill="#FFD21F" />
          <circle cx="190" cy="190" r="5" fill="#FF3B3F" />
          <circle cx="120" cy="40" r="4" fill="#0B5D7A" fillOpacity="0.35" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 240 160"
          className="hidden lg:block absolute bottom-0 left-0 w-56 h-36 pointer-events-none"
          fill="none"
        >
          <path d="M0 120 H74 V76 H148" stroke="#0B5D7A" strokeOpacity="0.2" strokeWidth="2" />
          <path d="M74 120 H126" stroke="#FFD21F" strokeWidth="2.5" />
          <rect x="14" y="92" width="34" height="22" rx="4" fill="#EAF4F8" stroke="#0B5D7A" strokeOpacity="0.4" strokeWidth="1.5" />
          <rect x="64" y="64" width="20" height="20" rx="4" fill="#FFD21F" />
          <circle cx="148" cy="76" r="5" fill="#FF3B3F" />
          <circle cx="126" cy="120" r="4.5" fill="#0B5D7A" />
        </svg>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-5">
              {/* Latest Release Announcement Pill with Bright Coral Red Badge */}
              <Link
                to="/products/rb-disk-cleaner"
                className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white border border-slate-200 hover:border-[#FF3B3F] shadow-xs text-xs font-medium text-slate-700 transition-colors group"
              >
                <span className="px-2 py-0.5 rounded-full bg-[#FF3B3F] text-white text-[10px] font-bold uppercase tracking-wide">
                  New
                </span>
                <span>RB DiskCleaner v2.1.0 is live</span>
                <ArrowRight
                  size={13}
                  className="text-[#FF3B3F] group-hover:translate-x-0.5 transition-transform"
                />
              </Link>

              <h1 className="text-4xl sm:text-[2.75rem] font-extrabold text-slate-900 leading-[1.12] tracking-tight">
                Practical software built for{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#0B5D7A]">speed &amp; privacy</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0.5 h-3 bg-[#FFD21F]/70 -z-0 rounded-xs"
                  />
                </span>
                .
              </h1>

              <p className="text-base text-slate-600 leading-relaxed">
                RBTECHS builds free, offline-first desktop and mobile tools — with zero ads and zero tracking — alongside custom websites, business systems, and Excel automation.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B5D7A] hover:bg-[#07445A] text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  <Download size={16} />
                  <span>Browse Free Apps</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF3B3F] hover:bg-[#E62E32] text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  <span>Start a Project</span>
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#0B5D7A]" />
                  {shippedApps.length} Free Shipped Apps
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#FFD21F]" />
                  Windows &amp; Android
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#FF3B3F]" />
                  Serving Clients Worldwide
                </span>
              </div>
            </div>

            {/* Right Interactive App Carousel with Real Bold Bauhaus Geometric Frame */}
            <div
              className="lg:col-span-7 relative outline-none"
              tabIndex={0}
              role="region"
              aria-label="RBTECHS Featured Apps Showcase"
              onKeyDown={handleCarouselKeyDown}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Precision engineering frame & coordinate brackets around the app window */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -left-4 w-24 h-24 geo-dots-bg rounded-tl-xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-2.5 -right-2.5 w-10 h-10 border-t-[3px] border-r-[3px] border-[#FFD21F] rounded-tr-xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute bottom-9 -left-2.5 w-10 h-10 border-b-[3px] border-l-[3px] border-[#FF3B3F] rounded-bl-xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute bottom-9 -right-2.5 w-10 h-10 border-b-[3px] border-r-[3px] border-[#0B5D7A] rounded-br-xl pointer-events-none"
              />

              <div className="relative z-10 bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
                {/* Clean software window chrome bar */}
                <div className="px-4 py-2 bg-[#F7FAFC] border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF3B3F]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFD21F]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0B5D7A]" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 truncate">
                    rbtechs.online/{currentSlide.id}
                  </span>
                  <span className="w-10" aria-hidden="true" />
                </div>
                {/* Visual Stage */}
                <div className="relative aspect-[16/9] bg-[#EAF4F8] overflow-hidden select-none">
                  {HERO_SLIDES.map((slide, idx) => {
                    const active = idx === activeSlide;
                    return (
                      <div
                        key={slide.id}
                        aria-hidden={!active}
                        className={`absolute inset-0 transition-opacity duration-300 ${
                          active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                        }`}
                      >
                        <img
                          src={slide.image}
                          alt={slide.name}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    );
                  })}

                  {/* Prev / Next Controls */}
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous app"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-slate-200 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next app"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-slate-200 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Active Slide Info Footer */}
                <div className="p-4 sm:p-5 bg-white border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <img
                      src={currentSlide.icon}
                      alt={currentSlide.name}
                      className="w-10 h-10 rounded-xl border border-slate-200 object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-sm font-bold text-slate-900">{currentSlide.name}</h2>
                        <span className="text-[11px] font-mono text-[#0B5D7A] bg-[#EAF4F8] px-2 py-0.5 rounded">
                          {currentSlide.meta}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                        {currentSlide.tagline}
                      </p>
                    </div>
                  </div>
                  <Link
                    to={`/products/${currentSlide.id}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B5D7A] hover:bg-[#07445A] text-white text-xs font-semibold shrink-0 transition-colors"
                  >
                    <span>Download</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Slide Selector Tabs with Subtle Auto-Advance Progress Bar */}
              <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {HERO_SLIDES.map((slide, idx) => {
                    const active = idx === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`relative overflow-hidden px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0B5D7A] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                        }`}
                      >
                        <span className="relative z-10">{slide.label}</span>
                        {active && !isPaused && (
                          <span
                            key={`prog-${activeSlide}`}
                            className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#FFD21F] animate-carousel-progress"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
                <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                  {activeSlide + 1} / {HERO_SLIDES.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THIN TRUST & VERIFICATION STRIP */}
      <section className="w-full bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TRUST_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="relative bg-white border border-slate-200 rounded-xl p-3.5 flex items-start gap-3 overflow-hidden shadow-xs"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-1 ${item.bar}`}
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 40 40"
                    className="absolute -bottom-2 -right-2 w-10 h-10 opacity-20 pointer-events-none"
                    fill="none"
                  >
                    <circle cx="40" cy="40" r="24" fill={item.corner} />
                  </svg>
                  <div
                    className={`relative z-10 w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${item.accent}`}
                  >
                    <Icon size={16} />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <div className="text-xs font-bold text-slate-900">{item.title}</div>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHIPPED SOFTWARE CATALOG */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <SectionTriad label="Free Desktop & Mobile Utilities" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Our Software
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5D7A] hover:text-[#07445A]"
          >
            <span>View all apps</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {shippedApps.map((app, idx) => {
            const dlCount = liveDownloads[app.id];
            const accent = APP_CARD_ACCENTS[idx % APP_CARD_ACCENTS.length];
            return (
              <Link
                key={app.id}
                to={`/products/${app.id}`}
                className="geo-card group relative overflow-hidden bg-white rounded-xl border border-slate-200 hover:border-[#0B5D7A]/60 hover:shadow-md p-3.5 sm:p-4 flex flex-col justify-between"
              >
                {/* Crisp Top Geometric Color Bar */}
                <span aria-hidden="true" className={`absolute top-0 left-0 right-0 h-1 ${accent.bar}`} />
                {/* Domain-True Software Geometry */}
                <div className="absolute top-1.5 right-1 opacity-85 group-hover:opacity-100 transition-opacity">
                  <CardGeoAccent variant={accent.geo} />
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2 mb-3 pt-1">
                    <img
                      src={app.iconUrl}
                      alt={app.name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border border-slate-200 bg-white shadow-xs object-cover shrink-0"
                    />
                    <span className="text-[10px] sm:text-[11px] font-mono text-slate-600 bg-white/90 border border-slate-200 px-1.5 py-0.5 rounded shrink-0">
                      v{app.version}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#0B5D7A] transition-colors truncate">
                    {app.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#0B5D7A] mt-0.5 truncate">
                    {app.category}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed mt-2 mb-3 line-clamp-3">
                    {app.description}
                  </p>
                </div>

                <div className="relative z-10 pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {app.platforms.slice(0, 2).map((platform) => (
                      <span
                        key={platform}
                        className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 truncate max-w-full"
                      >
                        {platform.replace(' (GitHub)', '')}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[11px] gap-1">
                    <span className="font-mono text-slate-500 truncate">
                      {dlCount ? `${dlCount.toLocaleString()} dl` : app.size.split(' / ')[0]}
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-semibold text-[#0B5D7A] shrink-0 group-hover:translate-x-0.5 transition-transform">
                      <span>Get</span>
                      <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {upcomingApps.length > 0 && (
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>
              In development:{' '}
              {upcomingApps.map((app, i) => (
                <span key={app.id}>
                  <Link
                    to={`/products/${app.id}`}
                    className="font-medium text-slate-700 hover:text-[#0B5D7A] hover:underline"
                  >
                    {app.name}
                  </Link>
                  {i < upcomingApps.length - 1 ? ', ' : ''}
                </span>
              ))}
            </span>
            <a
              href="https://github.com/RB-TECHS/rb-apps-releases/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0B5D7A] hover:underline"
            >
              Official GitHub Release Hub &rarr;
            </a>
          </div>
        )}
      </section>

      {/* RECENT RELEASES (SHIPPING LOG) */}
      <section className="w-full bg-[#F7FAFC] border-y border-slate-200/80 geo-grid-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <SectionTriad label="Active Maintenance" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Recent Releases
              </h2>
            </div>
            <a
              href="https://github.com/RB-TECHS/rb-apps-releases/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5D7A] hover:underline"
            >
              <span>All GitHub releases</span>
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200/80 shadow-xs">
            {RECENT_RELEASES.map((rel, idx) => (
              <Link
                key={`${rel.appId}-${rel.version}`}
                to={`/products/${rel.appId}`}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 px-5 py-3.5 hover:bg-[#F7FAFC] transition-colors group"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-500 w-24 shrink-0">
                  <span
                    className={`w-2.5 h-2.5 rounded-xs ${
                      idx === 0 ? 'bg-[#FF3B3F]' : idx === 1 ? 'bg-[#FFD21F]' : 'bg-[#0B5D7A]'
                    }`}
                  />
                  {rel.date}
                </span>
                <div className="flex items-center gap-2 sm:w-52 shrink-0">
                  <span className="text-sm font-bold text-slate-900 group-hover:text-[#0B5D7A] transition-colors">
                    {rel.appName}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded ${
                      idx === 0
                        ? 'bg-[#FFE8E9] text-[#E62E32]'
                        : idx === 1
                        ? 'bg-[#FFF8CC] text-[#9A6700]'
                        : 'bg-[#EAF4F8] text-[#0B5D7A]'
                    }`}
                  >
                    {rel.version}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 flex-1">{rel.note}</p>
                <ArrowRight
                  size={15}
                  className="text-slate-400 group-hover:text-[#0B5D7A] hidden sm:block shrink-0"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM SOFTWARE & SERVICES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <SectionTriad label="Custom Engineering" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              What We Build for Clients
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5D7A] hover:text-[#07445A]"
          >
            <span>See all services</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SERVICES_SUMMARY.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={`/contact?topic=${encodeURIComponent(item.topic)}`}
                className="geo-card group relative overflow-hidden bg-white rounded-xl border border-slate-200 hover:border-[#0B5D7A]/60 hover:shadow-md p-5 flex flex-col"
              >
                <span aria-hidden="true" className={`absolute top-0 left-0 right-0 h-1 ${item.topBar}`} />
                <div className="absolute top-1 right-0 opacity-95 group-hover:opacity-100 transition-opacity">
                  <CardGeoAccent variant={item.geo} />
                </div>

                <div className={`relative z-10 w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${item.iconStyle}`}>
                  <Icon size={20} />
                </div>
                <h3 className="relative z-10 text-base font-bold text-slate-900 group-hover:text-[#0B5D7A] transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="relative z-10 text-sm text-slate-600 leading-relaxed flex-grow">
                  {item.desc}
                </p>
                <span className="relative z-10 mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0B5D7A]">
                  <span>Request quote</span>
                  <ArrowRight size={13} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CLIENT & PORTFOLIO SHOWCASE (BIG CARDS WITH OVERLAYS) + DIRECT CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 space-y-12">
        <div className="pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <SectionTriad label="Selected Work & Platforms" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Websites, Stores &amp; Platforms We Built
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5D7A] hover:text-[#07445A]"
            >
              <span>Build yours next</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {CLIENTS.map((client) => {
              const cardContent = (
                <div className="group relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 hover:border-[#0B5D7A]/60 shadow-xs hover:shadow-md transition-all bg-[#F2F7FA]">
                  {/* Card Visual */}
                  {client.fit === 'logo' ? (
                    <div className="w-full h-full flex items-center justify-center px-5 pt-4 pb-16 sm:px-6 sm:pt-5 sm:pb-20 bg-gradient-to-b from-white to-[#EAF4F8]">
                      <img
                        src={client.image}
                        alt={client.name}
                        className="max-h-full max-w-[82%] object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : client.fit === 'mockup' ? (
                    <div className="w-full h-full flex items-center justify-center px-3 pt-3 pb-16 sm:px-4 sm:pt-4 sm:pb-18 bg-gradient-to-b from-[#F8FBFD] to-[#E6F1F6]">
                      <img
                        src={client.image}
                        alt={client.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <img
                      src={client.image}
                      alt={client.name}
                      className={`w-full h-full object-cover ${
                        client.fit === 'cover-top' ? 'object-top' : 'object-center'
                      } group-hover:scale-[1.04] transition-transform duration-500`}
                    />
                  )}

                  {/* Top-Right External Link Indicator */}
                  {client.url && (
                    <span
                      aria-hidden="true"
                      className="absolute top-2 right-2 z-20 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[#0B5D7A] text-[10px] font-semibold shadow-xs border border-slate-200/80"
                    >
                      <span className="hidden sm:inline">Visit</span>
                      <ExternalLink size={11} />
                    </span>
                  )}

                  {/* Bottom Dark Sea-Slate Description Overlay */}
                  <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#052330]/95 via-[#052330]/82 to-transparent pt-10 pb-3 px-3 sm:pt-12 sm:pb-3.5 sm:px-4 text-white">
                    <span className="inline-block text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/15 text-sky-100 mb-1">
                      {client.tag}
                    </span>
                    <h3 className="text-xs sm:text-sm font-extrabold tracking-tight text-white leading-snug truncate">
                      {client.name}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] text-sky-100/90 mt-0.5 leading-snug line-clamp-2">
                      {client.work}
                    </p>
                  </div>
                </div>
              );

              return client.url ? (
                <a
                  key={client.id}
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {cardContent}
                </a>
              ) : (
                <div key={client.id}>{cardContent}</div>
              );
            })}
          </div>
        </div>

        {/* LIVE VIDEO DEMOS & CLIENT TESTIMONIALS */}
        <div className="pt-12 border-t border-slate-200 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SectionTriad label="Live Demos & Reviews" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Watch Our Work in Action
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Real mobile &amp; desktop walkthroughs of live stores and dashboards built by RBTECHS.
              </p>
            </div>
            <Link
              to="/review"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FFF8CC] hover:bg-[#FFD21F] text-slate-900 border border-[#FFD21F] text-xs font-bold transition-colors self-start sm:self-auto shrink-0"
            >
              <MessageSquarePlus size={15} />
              <span>Leave a Review</span>
            </Link>
          </div>

          {/* Vertical 9:16 TikTok Live Demo Reel (Autoplay Muted Loop + 1-Tap Sound Toggle) */}
          {VIDEO_REVIEWS.length > 0 && (
            <div
              ref={videoReelRef}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4"
            >
              {VIDEO_REVIEWS.map((vid, idx) => {
                const topBars = ['bg-[#0B5D7A]', 'bg-[#FFD21F]', 'bg-[#FF3B3F]', 'bg-[#0B5D7A]', 'bg-[#FFD21F]'];
                const isUnmuted = unmutedVideoId === vid.id;
                return (
                  <div
                    key={vid.id}
                    className="relative bg-white rounded-xl border border-slate-200 hover:border-[#0B5D7A]/60 overflow-hidden shadow-xs flex flex-col transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-1 w-full ${topBars[idx % topBars.length]}`}
                    />
                    <div className="relative aspect-[9/16] bg-slate-950">
                      <video
                        ref={(el) => {
                          videoRefs.current[vid.id] = el;
                        }}
                        src={vid.videoUrl}
                        poster={vid.posterUrl}
                        autoPlay
                        muted={!isUnmuted}
                        loop
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                      <span className="pointer-events-none absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF3B3F] text-white text-[10px] font-bold shadow-xs">
                        <Play size={9} className="fill-current" />
                        <span>Demo</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleVideoSound(vid.id)}
                        aria-label={isUnmuted ? `Mute ${vid.reviewer}` : `Unmute ${vid.reviewer}`}
                        className="absolute top-2 right-2 z-10 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white text-[10px] font-semibold backdrop-blur-xs cursor-pointer transition-colors"
                      >
                        {isUnmuted ? <Volume2 size={12} /> : <VolumeX size={12} />}
                        <span className="hidden sm:inline">{isUnmuted ? 'Sound On' : 'Muted'}</span>
                      </button>
                    </div>
                    <div className="p-3 border-t border-slate-100 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {vid.reviewer}
                        </div>
                        <div className="text-[11px] text-[#0B5D7A] font-medium truncate">
                          {vid.role}
                        </div>
                        <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">
                          {vid.project}
                        </p>
                      </div>
                      {vid.url && (
                        <a
                          href={vid.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B5D7A] hover:underline"
                        >
                          <span>Visit live site</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Live Firebase Client Testimonials */}
          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {testimonials.map((t, idx) => {
                const topBars = ['bg-[#0B5D7A]', 'bg-[#FFD21F]', 'bg-[#FF3B3F]'];
                return (
                  <div
                    key={t.id || idx}
                    className="relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-0 right-0 h-1 ${topBars[idx % topBars.length]}`}
                    />
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3 pt-1">
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={
                                i < t.rating
                                  ? 'text-[#FFD21F] fill-[#FFD21F]'
                                  : 'text-slate-200'
                              }
                            />
                          ))}
                        </div>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#EAF4F8] text-[#0B5D7A] truncate max-w-[140px]">
                          {t.project}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                    </div>
                    <div className="pt-3 border-t border-slate-100">
                      <div className="text-xs font-bold text-slate-900">{t.name}</div>
                      {t.business && (
                        <div className="text-[11px] text-slate-500">{t.business}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            VIDEO_REVIEWS.length === 0 && (
              <div className="bg-[#F7FAFC] border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Worked with RBTECHS or tried one of our free apps?
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Share a quick review in 30 seconds — verified client and user reviews appear right here.
                  </p>
                </div>
                <Link
                  to="/review"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B5D7A] hover:bg-[#07445A] text-white text-xs font-semibold shrink-0"
                >
                  <span>Write the First Review</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            )
          )}
        </div>

        {/* Software Architecture Sea Blue + Coral Red & WhatsApp Green CTA Bar */}
        <div className="relative overflow-hidden rounded-2xl bg-[#0B5D7A] text-white border border-[#07445A] shadow-md">
          <div className="h-[5px] w-full rb-triad-bar" aria-hidden="true" />
          {/* Modular software architecture stack & circuit trace diagram */}
          <svg
            aria-hidden="true"
            viewBox="0 0 380 220"
            className="hidden md:block absolute right-0 top-0 h-full w-auto pointer-events-none"
            fill="none"
          >
            {/* Orthogonal circuit traces */}
            <path d="M160 54 H238 V112 H330" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" />
            <path d="M238 54 H304" stroke="#FFD21F" strokeWidth="2.5" />
            <path d="M204 166 H290 V112" stroke="#FF3B3F" strokeWidth="2" />
            {/* Modular app/server blocks */}
            <rect x="284" y="32" width="70" height="44" rx="6" fill="#07445A" stroke="#FFD21F" strokeWidth="1.5" />
            <rect x="294" y="44" width="24" height="5" rx="2.5" fill="#FFD21F" />
            <rect x="294" y="54" width="44" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.45" />
            <rect x="284" y="92" width="70" height="44" rx="6" fill="#07445A" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
            <rect x="294" y="104" width="32" height="5" rx="2.5" fill="#FF3B3F" />
            <rect x="294" y="114" width="48" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.45" />
            <rect x="284" y="152" width="70" height="44" rx="6" fill="#07445A" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.5" />
            <rect x="294" y="164" width="28" height="5" rx="2.5" fill="#25D366" />
            <rect x="294" y="174" width="40" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.45" />
            {/* Junction nodes */}
            <circle cx="238" cy="54" r="5" fill="#FFD21F" />
            <circle cx="238" cy="112" r="5" fill="#FFFFFF" />
            <circle cx="204" cy="166" r="5" fill="#FF3B3F" />
          </svg>

          <div className="relative z-10 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFD21F] text-slate-950 text-[11px] font-bold uppercase tracking-wider mb-3">
                Custom Software &amp; Web
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Need custom software or a website for your business?
              </h2>
              <p className="text-sm sm:text-base text-sky-100/90 mt-2 leading-relaxed">
                Tell us what you are building — school, church, hospital, POS, e-commerce, or Excel automation — and we will get back within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF3B3F] hover:bg-[#E62E32] text-white text-sm font-bold transition-colors shadow-md"
              >
                <span>Start a Project</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href={buildWhatsAppUrl('Hi RBTECHS! I visited rbtechs.online and want to discuss a website or custom software project.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-bold transition-colors shadow-md"
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
