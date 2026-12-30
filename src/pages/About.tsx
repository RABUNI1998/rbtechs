import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Lock, ShieldCheck, Wrench, Zap } from 'lucide-react';
import { SEO_REGISTRY } from '../data/seoRegistry';
import profileImg from '../assets/profile.png';

const PRINCIPLES = [
  {
    icon: Zap,
    title: 'Fast & Lightweight',
    desc: 'We write native desktop and mobile tools (Rust, C++, Flutter, TypeScript) that launch quickly and run well on everyday PCs.',
  },
  {
    icon: Lock,
    title: 'Offline & Private First',
    desc: 'Our utilities process your files locally without accounts, hidden background trackers, or cloud uploads.',
  },
  {
    icon: Wrench,
    title: 'Built for Real Workflows',
    desc: 'Whether it is cleaning a full laptop drive or running a school or POS system, we focus on solving the actual job cleanly.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Releases',
    desc: 'Public releases are distributed through GitHub with published SHA-256 checksums and clear privacy documentation.',
  },
];

export default function About() {
  const pageSeo = SEO_REGISTRY['/about'];

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rbtechs.online/' },
          { '@type': 'ListItem', position: 2, name: 'About', item: 'https://rbtechs.online/about' },
        ],
      },
      {
        '@type': 'AboutPage',
        name: 'About RBTECHS',
        url: 'https://rbtechs.online/about',
        description: pageSeo.description,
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
        <meta property="og:url" content="https://rbtechs.online/about" />
        <meta property="og:title" content={pageSeo.title} />
        <meta property="og:description" content={pageSeo.description} />
        <meta property="og:image" content={pageSeo.image || 'https://rbtechs.online/og-image.png'} />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://rbtechs.online/about" />
        <meta property="twitter:title" content={pageSeo.title} />
        <meta property="twitter:description" content={pageSeo.description} />
        <meta property="twitter:image" content={pageSeo.image || 'https://rbtechs.online/og-image.png'} />

        <link rel="canonical" href="https://rbtechs.online/about" />
        <script type="application/ld+json">{JSON.stringify(aboutJsonLd)}</script>
      </Helmet>

      {/* Clean Header */}
      <section className="w-full bg-[#F2F8FB] border-b border-slate-200/80 geo-grid-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              <span className="w-6 h-1.5 rounded-xs bg-[#0B5D7A]" />
              <span className="w-3 h-1.5 rounded-xs bg-[#FFD21F]" />
              <span className="w-2 h-1.5 rounded-xs bg-[#FF3B3F]" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0B5D7A]">
              About RBTECHS
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Desktop Software, Websites &amp; Custom Business Systems
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
            RBTECHS (Rabuni Tech Solutions) is a software development studio building practical websites, desktop &amp; mobile apps, and custom business systems for individuals and organizations worldwide.
          </p>
        </div>
      </section>

      {/* Founder & Story */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-7 space-y-5">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Honest software without bloat.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Founded by <strong className="text-slate-900">Joseph Marfo</strong>, RBTECHS started with a straightforward goal: build dependable software that respects the user&apos;s computer, time, and privacy.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Today we maintain free public tools — including <strong className="text-slate-900">RB DiskCleaner</strong>, <strong className="text-slate-900">RBShare</strong>, <strong className="text-slate-900">RB Audio Extractor</strong>, and <strong className="text-slate-900">RB Player</strong> — alongside SaaS platforms like <strong className="text-slate-900">Rabuni Shops</strong> and <strong className="text-slate-900">VotecastHub GH</strong>, custom e-commerce stores, church dashboards, and Excel automation.
              Today we maintain free public tools — including <strong className="text-slate-900">RB DiskCleaner</strong>, <strong className="text-slate-900">RBShare</strong>, <strong className="text-slate-900">RB Audio Extractor</strong>, and <strong className="text-slate-900">RB Player</strong> — alongside SaaS platforms like <strong className="text-slate-900">Rabuni Shops</strong> and <strong className="text-slate-900">VotecastHub GH</strong>, custom e-commerce stores, church websites with admin dashboards, and Excel automation.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B5D7A] hover:bg-[#07445A] text-white text-sm font-semibold transition-colors"
              >
                <span>Explore Our Apps</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF3B3F] hover:bg-[#E62E32] text-white text-sm font-semibold transition-colors"
              >
                <span>Start a Project</span>
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <figure className="relative bg-white rounded-2xl border border-slate-200 overflow-hidden max-w-sm md:ml-auto shadow-sm">
              <span aria-hidden="true" className="block h-[4px] w-full rb-triad-bar" />
              <div className="aspect-[4/4.5] overflow-hidden bg-slate-100">
                <img
                  src={profileImg}
                  alt="Joseph Marfo, Founder of RBTECHS"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="p-4 border-t border-slate-100">
                <div className="text-sm font-bold text-slate-900">Joseph Marfo</div>
                <div className="text-xs text-[#0B5D7A] font-medium">
                  Founder &amp; Lead Engineer · RBTECHS
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="w-full bg-[#F7FAFC] border-t border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <h2 className="text-xl font-extrabold text-slate-900 mb-6">How We Build</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              const styles = [
                { bar: 'bg-[#0B5D7A]', chip: 'bg-[#EAF4F8] text-[#0B5D7A] border-[#B6DCE9]' },
                { bar: 'bg-[#FFD21F]', chip: 'bg-[#FFF8CC] text-[#9A6700] border-[#FFE14D]' },
                { bar: 'bg-[#FF3B3F]', chip: 'bg-[#FFE8E9] text-[#E62E32] border-[#FFB3B5]' },
                { bar: 'bg-[#0B5D7A]', chip: 'bg-[#EAF4F8] text-[#0B5D7A] border-[#B6DCE9]' },
              ];
              const s = styles[idx % styles.length];
              return (
                <div key={item.title} className="geo-card relative overflow-hidden bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
                  <span aria-hidden="true" className={`absolute top-0 left-0 right-0 h-1 ${s.bar}`} />
                  <div className={`w-9 h-9 rounded-lg border flex items-center justify-center mb-3.5 mt-1 ${s.chip}`}>
                    <Icon size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1.5">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
