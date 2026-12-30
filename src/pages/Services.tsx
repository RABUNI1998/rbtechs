import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Check, Code2, Globe, Smartphone, Table2 } from 'lucide-react';
import { SEO_REGISTRY } from '../data/seoRegistry';
import { buildWhatsAppUrl } from '../lib/whatsapp';

import imgSoftware from '../assets/service-software.png';
import imgMobile from '../assets/sercice-mobile.png';
import imgWeb from '../assets/service-web.png';
import imgExcel from '../assets/service-excel.png';

const SERVICES = [
  {
    id: 'software',
    topic: 'Business System',
    icon: Code2,
    title: 'Custom Business Software',
    description:
      'Reliable desktop and web systems tailored to your daily operations — built to run fast and stay easy for staff to use.',
    features: [
      'School Management Systems',
      'Hospital & Clinic Management',
      'Church Administration Software',
      'POS & Inventory Control',
    ],
    image: imgSoftware,
  },
  {
    id: 'mobile',
    topic: 'Windows / Mobile App',
    icon: Smartphone,
    title: 'Windows & Mobile Apps',
    description:
      'Native Windows desktop tools and Android applications built for offline reliability and low hardware overhead.',
    features: [
      'Windows 10/11 Desktop Applications',
      'Android Mobile Applications',
      'Offline-First Data & File Utilities',
      'Clean UI/UX & Release Packaging',
    ],
    image: imgMobile,
  },
  {
    id: 'web',
    topic: 'Website / Store',
    icon: Globe,
    title: 'Websites & Web Platforms',
    description:
      'Fast, mobile-friendly websites and online stores engineered for clean SEO, quick loading, and simple maintenance.',
    features: [
      'Business & Corporate Websites',
      'E-Commerce & Online Catalogs',
      'Church & NGO Portals',
      'Custom Web Dashboards',
    ],
    image: imgWeb,
  },
  {
    id: 'excel',
    topic: 'Excel & VBA',
    icon: Table2,
    title: 'Excel & VBA Automation',
    description:
      'Turn repetitive spreadsheets into automated workbooks with clean dashboards, macros, and error-proof reporting.',
    features: [
      'Custom VBA Macros & Forms',
      'Automated Financial & Sales Dashboards',
      'Payroll, Stock & Billing Workbooks',
      'Data Cleanup & Reporting Workflows',
    ],
    image: imgExcel,
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Scope & Quote',
    desc: 'We discuss your workflow, list exact deliverables, and agree on a clear timeline and budget.',
  },
  {
    num: '02',
    title: 'Build & Review',
    desc: 'We build in short milestones and share working previews so you can test and give feedback early.',
  },
  {
    num: '03',
    title: 'Launch & Support',
    desc: 'We handle deployment, staff handoff, and ongoing support as your organization grows.',
  },
];

export default function Services() {
  const pageSeo = SEO_REGISTRY['/services'];

  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rbtechs.online/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://rbtechs.online/services' },
        ],
      },
      {
        '@type': 'Service',
        name: 'Custom Software & Mobile App Development',
        provider: { '@type': 'Organization', name: 'RBTECHS' },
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
        <meta property="og:url" content="https://rbtechs.online/services" />
        <meta property="og:title" content={pageSeo.title} />
        <meta property="og:description" content={pageSeo.description} />
        <meta property="og:image" content={pageSeo.image || 'https://rbtechs.online/og-image.png'} />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://rbtechs.online/services" />
        <meta property="twitter:title" content={pageSeo.title} />
        <meta property="twitter:description" content={pageSeo.description} />
        <meta property="twitter:image" content={pageSeo.image || 'https://rbtechs.online/og-image.png'} />

        <link rel="canonical" href="https://rbtechs.online/services" />
        <script type="application/ld+json">{JSON.stringify(servicesJsonLd)}</script>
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
              Custom Development
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Services Built Around Your Workflow
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Alongside our free public apps, we build custom websites, business management software, mobile/desktop apps, and Excel automation for organizations in Ghana and worldwide.
          </p>
        </div>
      </section>

      {/* Scannable 2x2 Services Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            const topBars = ['bg-[#0B5D7A]', 'bg-[#FFD21F]', 'bg-[#FF3B3F]', 'bg-[#0B5D7A]'];
            return (
              <div
                key={service.id}
                className="geo-card relative bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <span aria-hidden="true" className={`absolute top-0 left-0 right-0 h-1 z-10 ${topBars[idx % topBars.length]}`} />
                <div className="h-48 bg-[#F7FAFC] border-b border-slate-200/80 p-6 flex items-center justify-center">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-[#EAF4F8] text-[#0B5D7A] flex items-center justify-center shrink-0">
                      <Icon size={18} />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">{service.title}</h2>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6 flex-1">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-sm text-slate-700">
                        <Check size={15} className="text-[#0B5D7A] shrink-0" strokeWidth={2.5} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/contact?topic=${encodeURIComponent(service.topic)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5D7A] hover:text-[#07445A]"
                  >
                    <span>Request a quote</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Simple 3-Step Process */}
      <section className="w-full bg-[#F7FAFC] border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0B5D7A] mb-1">
              How We Work
            </p>
            <h2 className="text-2xl font-extrabold text-slate-900">Straightforward Delivery</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step, idx) => {
              const stepStyles = [
                { bar: 'bg-[#0B5D7A]', pill: 'bg-[#EAF4F8] text-[#0B5D7A]' },
                { bar: 'bg-[#FFD21F]', pill: 'bg-[#FFF8CC] text-[#9A6700]' },
                { bar: 'bg-[#FF3B3F]', pill: 'bg-[#FFE8E9] text-[#E62E32]' },
              ];
              const s = stepStyles[idx % stepStyles.length];
              return (
                <div key={step.num} className="relative overflow-hidden bg-white rounded-xl border border-slate-200 p-6">
                  <span aria-hidden="true" className={`absolute top-0 left-0 right-0 h-1 ${s.bar}`} />
                  <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded ${s.pill}`}>
                    {step.num}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-4 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="relative overflow-hidden rounded-2xl bg-[#0B5D7A] text-white border border-[#07445A]">
          <div className="h-[4px] w-full rb-triad-bar" aria-hidden="true" />
          <div className="p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-extrabold">Have a project in mind?</h2>
              <p className="text-sm text-sky-100/85 mt-1.5 max-w-xl">
                Send a short note about what you need and we will reply with a practical plan and estimate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF3B3F] hover:bg-[#E62E32] text-white text-sm font-bold transition-colors shadow-md"
              >
                <span>Start a Project</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href={buildWhatsAppUrl('Hi RBTECHS! I viewed your Services page and would like a project quote.')}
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
