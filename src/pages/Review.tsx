import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, CheckCircle2, Loader2, Send, Star } from 'lucide-react';
import { addClientTestimonial } from '../lib/firebase';
import { SEO_REGISTRY } from '../data/seoRegistry';

const PROJECT_OPTIONS = [
  'Website / E-Commerce Store',
  'Church Website + Admin Dashboard',
  'Voting / SaaS Platform',
  'Business System / POS',
  'Excel & VBA Automation',
  'RB DiskCleaner',
  'RBShare',
  'RB Audio Extractor',
  'RB Player',
] as const;

export default function Review() {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [project, setProject] = useState<string>(PROJECT_OPTIONS[0]);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [text, setText] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const pageSeo = SEO_REGISTRY['/review'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    setStatus('submitting');
    try {
      await addClientTestimonial({
        name: name.trim(),
        business: business.trim(),
        project,
        rating,
        text: text.trim(),
      });
      setStatus('success');
      setName('');
      setBusiness('');
      setText('');
      setRating(5);
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="w-full min-h-screen bg-white text-slate-900 pb-20">
      <Helmet>
        <title>{pageSeo?.title || 'Leave a Review | RBTECHS'}</title>
        <meta
          name="description"
          content={
            pageSeo?.description ||
            'Share your experience working with RBTECHS or using our Windows and Android software.'
          }
        />
        <link rel="canonical" href="https://rbtechs.online/review" />
      </Helmet>

      {/* Header */}
      <section className="w-full bg-[#F2F8FB] border-b border-slate-200/80 geo-grid-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B5D7A] mb-6"
          >
            <ArrowLeft size={16} />
            <span>Back Home</span>
          </Link>

          <div className="inline-flex items-center gap-2 mb-2 block">
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              <span className="w-6 h-1.5 rounded-xs bg-[#0B5D7A]" />
              <span className="w-3 h-1.5 rounded-xs bg-[#FFD21F]" />
              <span className="w-2 h-1.5 rounded-xs bg-[#FF3B3F]" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0B5D7A]">
              Client &amp; User Reviews
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Share Your Experience with RBTECHS
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Takes less than 30 seconds. Your honest feedback helps other businesses and users discover our work.
          </p>
        </div>
      </section>

      {/* Review Form Card */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="relative overflow-hidden bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-[4px] rb-triad-bar" />

          {status === 'success' ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#E9FBF0] border border-[#A6ECC1] text-[#15803D] flex items-center justify-center mx-auto">
                <CheckCircle2 size={26} />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Thank you for your review!
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Your testimonial has been submitted and is now live on RBTECHS. We truly appreciate your support.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  to="/"
                  className="px-5 py-2.5 rounded-lg bg-[#0B5D7A] hover:bg-[#07445A] text-white text-sm font-semibold"
                >
                  View on Home
                </Link>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold cursor-pointer"
                >
                  Write Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 pt-1">
              {/* Interactive Star Rating */}
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  Overall Rating
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= (hoverRating || rating);
                    return (
                      <button
                        key={star}
                        type="button"
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} out of 5 stars`}
                        className="p-1 rounded hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star
                          size={28}
                          className={
                            active
                              ? 'text-[#FFD21F] fill-[#FFD21F]'
                              : 'text-slate-300'
                          }
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 font-mono text-xs font-bold text-slate-600">
                    {rating} / 5
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="reviewer_name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="reviewer_name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Abigail Mensah"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#0B5D7A]"
                  />
                </div>
                <div>
                  <label htmlFor="reviewer_business" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Business / Organization (Optional)
                  </label>
                  <input
                    id="reviewer_business"
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="e.g. Muabbys Store, Kumasi"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#0B5D7A]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reviewer_project" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Project or App
                </label>
                <select
                  id="reviewer_project"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#0B5D7A]"
                >
                  {PROJECT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="reviewer_text" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Your Review *
                </label>
                <textarea
                  id="reviewer_text"
                  required
                  rows={4}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Quick guide: What did we build for you (or which app did you try), and what do you like most about it?"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#0B5D7A] resize-y"
                />
              </div>

              {status === 'error' && (
                <p className="text-xs font-medium text-[#E62E32] bg-[#FFE8E9] border border-[#FFB3B5] rounded-lg px-3.5 py-2.5">
                  Could not submit right now. Please check your connection and try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#0B5D7A] hover:bg-[#07445A] text-white text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Publish Review</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
