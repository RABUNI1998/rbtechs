import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Download, Search, ShieldCheck, Star, X } from 'lucide-react';
import { productsData } from '../data/products';
import { SEO_REGISTRY } from '../data/seoRegistry';

type PlatformFilter = 'all' | 'windows' | 'android';

export default function Products() {
  const [filter, setFilter] = useState<PlatformFilter>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const shippedApps = useMemo(() => {
    const released = productsData.filter((p) => !p.comingSoon);
    return released.filter((p) => {
      const matchesPlatform =
        filter === 'all' ||
        p.platforms.some((plat) => plat.toLowerCase().includes(filter));
      const matchesQuery =
        !normalizedQuery ||
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.category.toLowerCase().includes(normalizedQuery) ||
        p.description.toLowerCase().includes(normalizedQuery);
      return matchesPlatform && matchesQuery;
    });
  }, [filter, normalizedQuery]);

  const upcomingApps = useMemo(
    () =>
      productsData.filter((p) => {
        if (!p.comingSoon) return false;
        if (!normalizedQuery) return true;
        return (
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.description.toLowerCase().includes(normalizedQuery)
        );
      }),
    [normalizedQuery]
  );

  const featuredApp = filter === 'all' && !normalizedQuery ? shippedApps[0] : null;
  const gridApps = featuredApp ? shippedApps.slice(1) : shippedApps;

  const pageSeo = SEO_REGISTRY['/products'];
  const productsJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rbtechs.online/' },
          { '@type': 'ListItem', position: 2, name: 'Apps', item: 'https://rbtechs.online/products' },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'RBTECHS App Store',
        url: 'https://rbtechs.online/products',
        description: pageSeo.description,
      },
    ],
  };

  return (
    <div className="w-full min-h-screen bg-white text-slate-900">
      <Helmet>
        <title>{pageSeo.title}</title>
        <meta name="title" content={pageSeo.title} />
        <meta name="description" content={pageSeo.description} />
        <meta name="keywords" content={pageSeo.keywords} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rbtechs.online/products" />
        <meta property="og:title" content={pageSeo.title} />
        <meta property="og:description" content={pageSeo.description} />
        <meta property="og:image" content={pageSeo.image || 'https://rbtechs.online/og-image.png'} />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://rbtechs.online/products" />
        <meta property="twitter:title" content={pageSeo.title} />
        <meta property="twitter:description" content={pageSeo.description} />
        <meta property="twitter:image" content={pageSeo.image || 'https://rbtechs.online/og-image.png'} />

        <link rel="canonical" href="https://rbtechs.online/products" />
        <script type="application/ld+json">{JSON.stringify(productsJsonLd)}</script>
      </Helmet>

      {/* Clean Header */}
      <section className="w-full bg-[#F2F8FB] border-b border-slate-200/80 geo-grid-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  <span className="w-6 h-1.5 rounded-xs bg-[#0B5D7A]" />
                  <span className="w-3 h-1.5 rounded-xs bg-[#FFD21F]" />
                  <span className="w-2 h-1.5 rounded-xs bg-[#FF3B3F]" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0B5D7A]">
                  RBTECHS Software
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Free Desktop &amp; Mobile Apps
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
                Lightweight, offline-first utilities built by RBTECHS. Official installers hosted on GitHub Releases — zero adware, zero bundled offers.
              </p>
            </div>

            {/* Search + Platform Filter Pills */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search apps..."
                  aria-label="Search RBTECHS apps"
                  className="w-full sm:w-52 pl-9 pr-8 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0B5D7A]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="inline-flex items-center p-1 rounded-lg bg-white border border-slate-200 self-start">
                {(
                  [
                    ['all', 'All'],
                    ['windows', 'Windows'],
                    ['android', 'Android'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      filter === key
                        ? 'bg-[#0B5D7A] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* Featured App Horizontal Card */}
        {featuredApp && (
          <Link
            to={`/products/${featuredApp.id}`}
            className="geo-card relative group grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl border border-slate-200 hover:border-[#0B5D7A]/60 hover:shadow-md overflow-hidden"
          >
            <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-[3px] rb-triad-bar z-10" />
            <div className="lg:col-span-7 bg-[#EAF4F8] aspect-[16/9] lg:aspect-auto overflow-hidden">
              <img
                src={featuredApp.bannerUrl || featuredApp.iconUrl}
                alt={featuredApp.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FF3B3F] text-white text-[11px] font-bold">
                    Latest Release
                  </span>
                  <span className="text-xs font-mono text-slate-500">v{featuredApp.version}</span>
                </div>

                <div className="flex items-center gap-3.5 mb-4">
                  <img
                    src={featuredApp.iconUrl}
                    alt={featuredApp.name}
                    className="w-12 h-12 rounded-xl border border-slate-200 object-cover shrink-0"
                  />
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 group-hover:text-[#0B5D7A] transition-colors">
                      {featuredApp.name}
                    </h2>
                    <p className="text-xs font-medium text-slate-500">{featuredApp.category}</p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {featuredApp.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {featuredApp.platforms.map((p) => (
                    <span
                      key={p}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <ShieldCheck size={15} className="text-[#0B5D7A]" />
                  <span>{featuredApp.size}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B5D7A] group-hover:bg-[#07445A] text-white text-xs font-semibold transition-colors">
                  <Download size={14} />
                  <span>Download</span>
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Shipped Apps Grid */}
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-5">
            {featuredApp ? 'More Shipped Apps' : 'Available Apps'}
          </h2>
          {gridApps.length === 0 && !featuredApp ? (
            <div className="bg-[#F7FAFC] border border-slate-200 rounded-xl p-8 text-center">
              <p className="text-sm text-slate-600 mb-3">
                No shipped apps match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
                className="px-4 py-2 rounded-lg bg-[#0B5D7A] text-white text-xs font-semibold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
              {gridApps.map((product, idx) => {
                const topBars = ['bg-[#0B5D7A]', 'bg-[#FFD21F]', 'bg-[#FF3B3F]'];
                return (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    className="geo-card relative overflow-hidden group bg-white rounded-xl border border-slate-200 hover:border-[#0B5D7A]/60 hover:shadow-md p-4 sm:p-5 flex flex-col justify-between"
                  >
                    <span aria-hidden="true" className={`absolute top-0 left-0 right-0 h-1 ${topBars[idx % topBars.length]}`} />
                    <div>
                      <div className="flex items-start gap-3 mb-3.5 pt-1">
                        <img
                          src={product.iconUrl}
                          alt={product.name}
                          className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl border border-slate-200 object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#0B5D7A] transition-colors truncate">
                            {product.name}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-[#0B5D7A] font-medium mt-0.5 truncate">{product.category}</p>
                          <div className="flex items-center gap-1.5 mt-1 text-[10px] sm:text-[11px] font-mono text-slate-500">
                            <span>v{product.version}</span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-0.5 text-slate-700 font-sans font-semibold">
                              <Star size={11} className="text-[#FFD21F] fill-[#FFD21F]" />
                              {product.rating}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                        {product.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {product.platforms.slice(0, 2).map((p) => (
                          <span
                            key={p}
                            className="text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 truncate max-w-full"
                          >
                            {p.replace(' (GitHub)', '')}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] sm:text-xs gap-1">
                      <span className="font-mono text-slate-500 truncate">{product.size.split(' / ')[0]}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0B5D7A] shrink-0">
                        <span>Get</span>
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Quiet In-Development Section */}
        {upcomingApps.length > 0 && (
          <section className="pt-8 border-t border-slate-200">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
              In Development
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingApps.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="bg-[#F7FAFC] hover:bg-[#F2F8FB] rounded-xl border border-slate-200 p-4 flex items-center gap-4 transition-colors"
                >
                  <img
                    src={product.iconUrl}
                    alt={product.name}
                    className="w-12 h-12 rounded-xl border border-slate-200 object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 truncate">{product.name}</h3>
                      <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-200/80 text-slate-600">
                        Coming Soon
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{product.description}</p>
                  </div>
                  <ArrowRight size={16} className="text-slate-400 shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
