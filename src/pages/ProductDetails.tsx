import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Info,
  LifeBuoy,
  Monitor,
  Plus,
  Share2,
  ShieldCheck,
  Smartphone,
  Star,
  X,
} from 'lucide-react';
import { getProductById, productsData } from '../data/products';
import { SEO_REGISTRY } from '../data/seoRegistry';
import {
  trackAppDownload,
  getAppDownloads,
  getProductReviews,
  addProductReview,
  type Review,
} from '../lib/firebase';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');

  const [downloads, setDownloads] = useState<{ total: number; [k: string]: number }>({ total: 0 });
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({ user: '', rating: 5, text: '' });
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [notice, setNotice] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [showVerifyDrawer, setShowVerifyDrawer] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      showNotice('Could not access clipboard.');
    }
  };

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3200);
  };

  useEffect(() => {
    if (!product) return;
    let active = true;
    const load = async () => {
      try {
        const [dl, revs] = await Promise.all([
          getAppDownloads(product.id),
          getProductReviews(product.id),
        ]);
        if (!active) return;
        if (dl) setDownloads(dl as { total: number; [k: string]: number });
        setReviews(revs);
      } catch (err) {
        console.error(err);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [product]);

  const handleDownload = async (platform: string) => {
    if (!product) return;
    try {
      await trackAppDownload(product.id, platform);
      setDownloads((prev) => ({
        ...prev,
        [platform]: (prev[platform] || 0) + 1,
        total: (prev.total || 0) + 1,
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleShare = async () => {
    if (!product) return;
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} by RBTECHS`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showNotice('Page link copied to clipboard.');
      }
    } catch {
      // User dismissed share sheet
    }
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setIsSubmittingReview(true);
    try {
      await addProductReview(product.id, { ...reviewForm, date: new Date() });
      const revs = await getProductReviews(product.id);
      setReviews(revs);
      setShowReviewForm(false);
      setReviewForm({ user: '', rating: 5, text: '' });
      showNotice('Thank you! Your review has been posted.');
    } catch (err) {
      console.error(err);
      showNotice('Could not submit review right now. Please try again.');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-2">App Not Found</h1>
        <p className="text-sm text-slate-600 mb-5">
          The software page you requested does not exist.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B5D7A] text-white text-sm font-semibold"
        >
          <ArrowLeft size={16} /> Back to Apps
        </Link>
      </div>
    );
  }

  const similarApps = productsData.filter((p) => p.id !== product.id && !p.comingSoon).slice(0, 3);
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : product.rating.toFixed(1);

  const productJsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rbtechs.online/' },
          { '@type': 'ListItem', position: 2, name: 'Apps', item: 'https://rbtechs.online/products' },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.name,
            item: `https://rbtechs.online/products/${product.id}`,
          },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        name: product.name,
        operatingSystem: product.platforms.join(', '),
        applicationCategory: product.category,
        softwareVersion: product.version,
        fileSize: product.size,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: averageRating,
          ratingCount: reviews.length > 0 ? reviews.length : 35,
          bestRating: '5',
          worstRating: '1',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
        author: {
          '@type': 'Organization',
          name: product.developer,
          url: 'https://rbtechs.online/',
        },
        description: product.description,
        sameAs: Object.values(product.downloadUrls || {}).filter((url) => url.startsWith('http')),
      },
      ...(product.faqs && product.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: product.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  const pageSeo = SEO_REGISTRY[`/products/${product.id}`];
  const pageTitle = pageSeo ? pageSeo.title : `Download ${product.name} (Free) | RBTECHS`;
  const pageDescription = pageSeo
    ? pageSeo.description
    : `Download ${product.name} for ${product.platforms.join(', ')}. Fast, offline, and free.`;
  const pageKeywords = pageSeo
    ? pageSeo.keywords
    : `${product.name}, download ${product.name}, free software, RBTECHS`;
  const pageImage =
    pageSeo?.image ||
    (product.iconUrl.startsWith('http')
      ? product.iconUrl
      : `https://rbtechs.online${product.iconUrl}`);

  return (
    <div className="w-full bg-white text-slate-900 pb-20">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />

        <meta property="og:type" content="product" />
        <meta property="og:url" content={`https://rbtechs.online/products/${product.id}`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={pageImage} />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={`https://rbtechs.online/products/${product.id}`} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={pageImage} />

        <link rel="canonical" href={`https://rbtechs.online/products/${product.id}`} />
        <script type="application/ld+json">{JSON.stringify(productJsonLdGraph)}</script>
      </Helmet>

      {/* Clean Product Header */}
      <section className="relative overflow-hidden w-full bg-[#F2F8FB] border-b border-slate-200/80 geo-grid-bg">
        {/* Subtle software-circuit blueprint accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 180"
          className="hidden lg:block absolute top-0 right-0 w-72 h-44 pointer-events-none"
          fill="none"
        >
          <path d="M60 36 H180 V96 H260" stroke="#0B5D7A" strokeOpacity="0.16" strokeWidth="2" />
          <path d="M180 36 H244" stroke="#FFD21F" strokeWidth="2.5" />
          <circle cx="180" cy="36" r="4.5" fill="#0B5D7A" />
          <circle cx="180" cy="96" r="4.5" fill="#FFD21F" />
          <circle cx="244" cy="36" r="4.5" fill="#FF3B3F" />
        </svg>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center justify-between gap-4 mb-8">
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B5D7A] transition-colors"
            >
              <ArrowLeft size={16} />
              <span>All Apps</span>
            </Link>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              <Share2 size={14} />
              <span>Share</span>
            </button>
          </div>

          {notice && (
            <div className="mb-6 px-4 py-2.5 rounded-lg bg-[#EAF4F8] border border-[#C7E1EC] text-[#0B5D7A] text-xs font-semibold">
              {notice}
            </div>
          )}

          <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8">
            <img
              src={product.iconUrl}
              alt={product.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border border-slate-200 bg-white shadow-sm object-cover shrink-0"
            />

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {product.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-md bg-[#FFE8E9] border border-[#FFB3B5] text-xs font-mono font-bold text-[#E62E32]">
                  v{product.version}
                </span>
                {product.comingSoon && (
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-200 text-slate-700 text-xs font-semibold">
                    Coming Soon
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Download Buttons */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                {product.platforms.map((platform, idx) => {
                  const downloadUrl = product.downloadUrls?.[platform];
                  const isAvailable = Boolean(downloadUrl && downloadUrl !== '#' && !product.comingSoon);
                  const isExternal = Boolean(downloadUrl?.startsWith('http'));

                  return (
                    <a
                      key={platform}
                      href={isAvailable ? downloadUrl : '#'}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (!isAvailable) {
                          e.preventDefault();
                          showNotice(`${product.name} for ${platform} is currently in development.`);
                        } else {
                          handleDownload(platform);
                        }
                      }}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                        !isAvailable
                          ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                          : idx === 0
                          ? 'bg-[#0B5D7A] hover:bg-[#07445A] text-white'
                          : 'bg-white hover:bg-slate-50 text-slate-800 border border-slate-300'
                      }`}
                    >
                      <Download size={16} />
                      <span>{product.comingSoon ? 'Coming Soon' : `Download · ${platform}`}</span>
                    </a>
                  );
                })}
              </div>

              {/* Trust + Compact Metadata Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200/80">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                    <ShieldCheck size={15} className="text-[#0B5D7A]" />
                    <span>Official GitHub Release · Zero Adware</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                    <Star size={14} className="text-amber-500 fill-amber-400" />
                    <span>{averageRating}</span>
                    {reviews.length > 0 && (
                      <span className="font-normal text-slate-500">({reviews.length})</span>
                    )}
                  </span>
                  <span className="font-mono">{product.size}</span>
                  <span>
                    {downloads.total > 0
                      ? `${downloads.total}+ tracked downloads`
                      : `Free · ${product.category}`}
                  </span>
                </div>

                {!product.comingSoon && (
                  <button
                    type="button"
                    onClick={() => setShowVerifyDrawer((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5D7A] hover:text-[#07445A] cursor-pointer"
                  >
                    <span>
                      {product.checksums ? 'Verify SHA-256 & SmartScreen' : 'SmartScreen & Install Guide'}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${showVerifyDrawer ? 'rotate-180' : ''}`}
                    />
                  </button>
                )}
              </div>

              {/* Expandable SHA-256 & SmartScreen Verification Drawer */}
              {showVerifyDrawer && !product.comingSoon && (
                <div className="mt-4 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        Download Integrity &amp; Windows SmartScreen
                      </h2>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        New independent Windows utilities without a paid EV certificate may show a blue SmartScreen prompt on first launch. Click{' '}
                        <strong className="text-slate-900">More info</strong> &rarr;{' '}
                        <strong className="text-slate-900">Run anyway</strong>, or verify the binary hash below.
                      </p>
                    </div>
                  </div>

                  {product.checksums && product.checksums.length > 0 && (
                    <div className="space-y-2.5">
                      {product.checksums.map((item) => (
                        <div
                          key={item.filename}
                          className="bg-[#F7FAFC] border border-slate-200 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="font-semibold text-slate-900">{item.label}</span>
                              <span className="font-mono text-[11px] text-slate-500">
                                {item.filename} ({item.size})
                              </span>
                            </div>
                            <code className="block mt-1 text-[11px] font-mono text-[#0B5D7A] break-all">
                              {item.sha256}
                            </code>
                          </div>
                          <button
                            type="button"
                            onClick={() => copyText(item.sha256, item.filename)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-200 hover:border-[#0B5D7A]/50 text-xs font-semibold text-slate-700 shrink-0 self-start sm:self-center cursor-pointer"
                          >
                            {copiedKey === item.filename ? (
                              <>
                                <Check size={13} className="text-[#0B5D7A]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy size={13} />
                                <span>Copy SHA-256</span>
                              </>
                            )}
                          </button>
                        </div>
                      ))}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
                        <span>
                          PowerShell check:{' '}
                          <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">
                            Get-FileHash .\{product.checksums[0].filename} -Algorithm SHA256
                          </code>
                        </span>
                        <Link
                          to={product.supportUrl}
                          className="font-semibold text-[#0B5D7A] hover:underline"
                        >
                          Full Support Guide &rarr;
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Preview Screenshots */}
      {product.screenshots.length > 0 && (
        <section className="border-b border-slate-200/80 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Screenshots</h2>
              <span className="text-xs text-slate-500">Click any image to enlarge</span>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-3 snap-x clean-scrollbar">
              {product.screenshots.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setLightboxImage(img)}
                  className="snap-start shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-[#0B5D7A]/50 transition-colors cursor-zoom-in"
                >
                  <img
                    src={img}
                    alt={`${product.name} screenshot ${index + 1}`}
                    loading="lazy"
                    className="h-64 sm:h-80 w-auto object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content + Sidebar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-10">
            {/* About */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Overview</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {product.longDescription}
              </p>
            </div>

            {/* Key Features */}
            <div className="bg-[#F7FAFC] rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Key Features</h2>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#EAF4F8] text-[#0B5D7A] flex items-center justify-center shrink-0">
                      <Check size={13} strokeWidth={2.5} />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* System Requirements */}
            {product.systemRequirements && (
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-4">System Requirements</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(product.systemRequirements).map(([os, reqs]) => (
                    <div key={os} className="bg-white border border-slate-200 rounded-xl p-5">
                      <div className="flex items-center gap-2.5 mb-3 text-[#0B5D7A]">
                        {os.toLowerCase().includes('windows') ? (
                          <Monitor size={18} />
                        ) : (
                          <Smartphone size={18} />
                        )}
                        <h3 className="font-bold text-sm text-slate-900">{os}</h3>
                      </div>
                      <dl className="space-y-1.5 text-xs text-slate-600">
                        <div>
                          <dt className="inline font-semibold text-slate-800">OS: </dt>
                          <dd className="inline">{reqs.os}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-slate-800">Memory: </dt>
                          <dd className="inline">{reqs.ram}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-slate-800">Storage: </dt>
                          <dd className="inline">{reqs.storage}</dd>
                        </div>
                        {reqs.architecture && (
                          <div>
                            <dt className="inline font-semibold text-slate-800">Architecture: </dt>
                            <dd className="inline">{reqs.architecture}</dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {product.faqs && product.faqs.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white">
                  {product.faqs.map((faq, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div key={index}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <span className="text-sm font-semibold text-slate-900">{faq.question}</span>
                          <ChevronDown
                            size={18}
                            className={`text-slate-400 shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Live User Reviews */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="text-lg font-bold text-slate-900">
                  User Reviews {reviews.length > 0 && `(${reviews.length})`}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowReviewForm((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#EAF4F8] hover:bg-[#DCEEF5] text-[#0B5D7A] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Plus size={14} />
                  <span>{showReviewForm ? 'Cancel' : 'Write a Review'}</span>
                </button>
              </div>

              {showReviewForm && (
                <form
                  onSubmit={submitReview}
                  className="bg-[#F7FAFC] border border-slate-200 rounded-xl p-5 mb-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        value={reviewForm.user}
                        onChange={(e) => setReviewForm({ ...reviewForm, user: e.target.value })}
                        placeholder="e.g. Kwame A."
                        className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B5D7A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Rating
                      </label>
                      <select
                        value={reviewForm.rating}
                        onChange={(e) =>
                          setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
                        }
                        className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B5D7A]"
                      >
                        {[5, 4, 3, 2, 1].map((r) => (
                          <option key={r} value={r}>
                            {r} Stars
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Review
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={reviewForm.text}
                      onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })}
                      placeholder="Share your honest experience with this app..."
                      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B5D7A] resize-y"
                    />
                  </div>

                  <button
                    disabled={isSubmittingReview}
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#0B5D7A] hover:bg-[#07445A] text-white text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              )}

              <div className="space-y-3">
                {reviews.length === 0 ? (
                  <p className="text-sm text-slate-500 bg-[#F7FAFC] border border-slate-200 rounded-xl p-5">
                    No user reviews yet. Be the first to share feedback on {product.name}.
                  </p>
                ) : (
                  reviews.map((review, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-slate-200 rounded-xl p-5"
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">{review.user}</h3>
                          <span className="text-xs text-slate-400">
                            {review.date?.toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={
                                i < review.rating
                                  ? 'text-amber-500 fill-amber-400'
                                  : 'text-slate-200'
                              }
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{review.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right 4 Columns — Sticky Info Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              {/* Information Table */}
              <div className="relative overflow-hidden bg-white rounded-xl border border-slate-200 p-5">
                <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-[3px] rb-triad-bar" />
                <h3 className="text-sm font-bold text-slate-900 mb-4 pt-1">App Details</h3>
                <dl className="divide-y divide-slate-100 text-xs">
                  <div className="py-2.5 flex justify-between gap-3">
                    <dt className="text-slate-500">Publisher</dt>
                    <dd className="font-semibold text-slate-900 text-right">{product.developer}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-3">
                    <dt className="text-slate-500">Version</dt>
                    <dd className="font-mono font-semibold text-slate-900">{product.version}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-3">
                    <dt className="text-slate-500">File Size</dt>
                    <dd className="font-mono font-semibold text-slate-900 text-right">{product.size}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-3">
                    <dt className="text-slate-500">Updated</dt>
                    <dd className="font-mono text-slate-900">{product.releaseDate}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-3">
                    <dt className="text-slate-500">Price</dt>
                    <dd className="font-semibold text-[#0B5D7A]">Free</dd>
                  </div>
                  {product.languages && (
                    <div className="pt-2.5 flex justify-between gap-3">
                      <dt className="text-slate-500 shrink-0">Languages</dt>
                      <dd className="text-slate-800 text-right">{product.languages.join(', ')}</dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Changelog */}
              {product.changelog && product.changelog.length > 0 && (
                <div className="bg-[#F7FAFC] rounded-xl border border-slate-200 p-5">
                  <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Info size={15} className="text-[#0B5D7A]" />
                    <span>What&apos;s New</span>
                  </h3>
                  <div className="space-y-4">
                    {product.changelog.map((log, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[11px] font-semibold bg-[#EAF4F8] text-[#0B5D7A] px-2 py-0.5 rounded">
                            v{log.version}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">{log.date}</span>
                        </div>
                        <ul className="list-disc list-inside text-xs text-slate-600 space-y-1 leading-relaxed">
                          {log.changes.map((change, i) => (
                            <li key={i}>{change}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Privacy & Support Links */}
              <div className="space-y-2.5">
                <Link
                  to={product.privacyPolicyUrl}
                  className="flex items-center justify-between p-4 bg-white border border-slate-200 hover:border-[#0B5D7A]/50 rounded-xl transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#EAF4F8] text-[#0B5D7A] flex items-center justify-center">
                      <ShieldCheck size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">Privacy Policy</div>
                      <div className="text-[11px] text-slate-500">Offline &amp; data standards</div>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-400 group-hover:text-[#0B5D7A]" />
                </Link>

                <Link
                  to={product.supportUrl}
                  className="flex items-center justify-between p-4 bg-white border border-slate-200 hover:border-[#0B5D7A]/50 rounded-xl transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#FFF8CC] border border-[#FFE14D] text-[#9A6700] flex items-center justify-center">
                      <LifeBuoy size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">Support &amp; Verification</div>
                      <div className="text-[11px] text-slate-500">SHA-256, SmartScreen &amp; help</div>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-400 group-hover:text-[#0B5D7A]" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* More from RBTECHS */}
      {similarApps.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 border-t border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-5">More Software from RBTECHS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {similarApps.map((app) => (
              <Link
                to={`/products/${app.id}`}
                key={app.id}
                className="flex items-center gap-3.5 bg-white p-4 rounded-xl border border-slate-200 hover:border-[#0B5D7A]/50 transition-colors"
              >
                <img
                  src={app.iconUrl}
                  alt={app.name}
                  className="w-12 h-12 rounded-xl border border-slate-200 object-cover shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 truncate">{app.name}</h3>
                  <p className="text-xs text-slate-500 truncate">{app.category}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Screenshot Lightbox */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-lg cursor-pointer"
          >
            <X size={20} />
          </button>
          <img
            src={lightboxImage}
            alt="Enlarged screenshot"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] rounded-xl shadow-2xl border border-white/10 object-contain"
          />
        </div>
      )}
    </div>
  );
}
