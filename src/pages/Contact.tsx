import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AlertCircle, CheckCircle2, Clock, CreditCard, Loader2, Mail, MapPin, MessageSquare, Phone, Send, ShieldCheck } from 'lucide-react';
import { SEO_REGISTRY } from '../data/seoRegistry';
import { buildWhatsAppUrl } from '../lib/whatsapp';

const INQUIRY_TOPICS = [
  'Website / Store',
  'Business System',
  'Windows / Mobile App',
  'Excel & VBA',
  'App Support / Bug',
  'General Inquiry',
] as const;

const TOPIC_PLACEHOLDERS: Record<string, string> = {
  'Website / Store':
    'Tell us about the website or online store you need (pages, products, timeline)...',
  'Business System':
    'Describe your workflow (School, Hospital, Church, POS, Inventory) and number of users...',
  'Windows / Mobile App':
    'Tell us what your desktop or Android app should do and which platforms you need...',
  'Excel & VBA':
    'Describe the workbook, dashboard, or manual process you want automated in Excel...',
  'App Support / Bug':
    'Which RBTECHS app are you using, what Windows/Android version, and what happened?',
  'General Inquiry': 'Tell us about your project or how we can help...',
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic');
  const [selectedTopic, setSelectedTopic] = useState<string>(
    initialTopic && (INQUIRY_TOPICS as readonly string[]).includes(initialTopic)
      ? initialTopic
      : 'Website / Store'
  );
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const pageSeo = SEO_REGISTRY['/contact'];

  const handleContinueOnWhatsApp = () => {
    const fd = formRef.current ? new FormData(formRef.current) : null;
    const first = String(fd?.get('First Name') || '').trim();
    const last = String(fd?.get('Last Name') || '').trim();
    const msg = String(fd?.get('Message') || '').trim();
    const fullName = [first, last].filter(Boolean).join(' ');
    const lines = [
      `Hi RBTECHS!${fullName ? ` My name is ${fullName}.` : ''}`,
      `Topic: ${selectedTopic}`,
      msg ? `Details: ${msg}` : 'I visited rbtechs.online and would like a quote or quick chat.',
    ];
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    const paramTopic = searchParams.get('topic');
    if (paramTopic && (INQUIRY_TOPICS as readonly string[]).includes(paramTopic)) {
      setSelectedTopic(paramTopic);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', '19966e8e-e591-4698-a8f6-e1eb5b5553ac');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus('success');
        form.reset();
        window.setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        window.setTimeout(() => setStatus('idle'), 5000);
      }
    } catch {
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rbtechs.online/' },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://rbtechs.online/contact' },
        ],
      },
      {
        '@type': 'ContactPage',
        name: 'Contact RBTECHS',
        url: 'https://rbtechs.online/contact',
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
        <meta property="og:url" content="https://rbtechs.online/contact" />
        <meta property="og:title" content={pageSeo.title} />
        <meta property="og:description" content={pageSeo.description} />
        <meta property="og:image" content={pageSeo.image || 'https://rbtechs.online/og-image.png'} />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://rbtechs.online/contact" />
        <meta property="twitter:title" content={pageSeo.title} />
        <meta property="twitter:description" content={pageSeo.description} />
        <meta property="twitter:image" content={pageSeo.image || 'https://rbtechs.online/og-image.png'} />

        <link rel="canonical" href="https://rbtechs.online/contact" />
        <script type="application/ld+json">{JSON.stringify(contactJsonLd)}</script>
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
              Contact
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Get in Touch with RBTECHS
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Ask about custom software, report an app issue, or request a quote. We typically reply within 24 hours.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} className="text-[#0B5D7A]" />
              <span>Reply within 24 hrs</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CreditCard size={14} className="text-[#9A6700]" />
              <span>Milestone payments (MoMo or Bank)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#25D366]" />
              <span>Post-launch support included</span>
            </span>
          </div>
        </div>
      </section>

      {/* Contact Body */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4">
              <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1 bg-[#0B5D7A]" />
              <div className="w-10 h-10 rounded-lg bg-[#EAF4F8] border border-[#B6DCE9] text-[#0B5D7A] flex items-center justify-center shrink-0">
                <Mail size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">Email</h2>
                <div className="mt-1 space-y-0.5 text-sm">
                  <a
                    href="mailto:support@rbtechs.online"
                    className="block text-[#0B5D7A] font-medium hover:underline"
                  >
                    support@rbtechs.online
                  </a>
                  <a
                    href="mailto:admin@rbtechs.online"
                    className="block text-xs text-slate-500 hover:text-[#0B5D7A]"
                  >
                    admin@rbtechs.online
                  </a>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4">
              <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1 bg-[#FFD21F]" />
              <div className="w-10 h-10 rounded-lg bg-[#FFF8CC] border border-[#FFE14D] text-[#9A6700] flex items-center justify-center shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">Phone</h2>
                <p className="mt-1 text-sm text-slate-600 font-mono">
                  +233 24 525 9221
                  <br />
                  +233 59 299 2566
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4">
              <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1 bg-[#25D366]" />
              <div className="w-10 h-10 rounded-lg bg-[#E9FBF0] border border-[#A6ECC1] text-[#15803D] flex items-center justify-center shrink-0">
                <MessageSquare size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">WhatsApp</h2>
                <p className="mt-1 text-xs text-slate-600 mb-2.5">
                  Prefer a quick chat about a project or app support?
                </p>
                <a
                  href={buildWhatsAppUrl(`Hi RBTECHS! I'm interested in: ${selectedTopic}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-colors"
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4">
              <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1 bg-[#FF3B3F]" />
              <div className="w-10 h-10 rounded-lg bg-[#FFE8E9] border border-[#FFB3B5] text-[#E62E32] flex items-center justify-center shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">Location</h2>
                <p className="mt-1 text-sm text-slate-600">Kumasi, Ghana (Serving clients worldwide)</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-[4px] rb-triad-bar" />
              <h2 className="text-xl font-bold text-slate-900 mb-1">Send a Message</h2>
              <p className="text-xs text-slate-500 mb-6">
                Fill out the form below and it will go straight to our team inbox.
              </p>

              <form ref={formRef} className="space-y-4" onSubmit={handleSubmit}>
                <input type="hidden" name="Topic" value={selectedTopic} />

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-2">
                    What can we help you with?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TOPICS.map((topic) => {
                      const active = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0B5D7A] border-[#0B5D7A] text-white'
                              : 'bg-[#F7FAFC] border-slate-200 text-slate-700 hover:border-[#0B5D7A]/50'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="first_name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      First Name
                    </label>
                    <input
                      required
                      id="first_name"
                      name="First Name"
                      type="text"
                      placeholder="Kwame"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B5D7A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="last_name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Last Name
                    </label>
                    <input
                      required
                      id="last_name"
                      name="Last Name"
                      type="text"
                      placeholder="Mensah"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B5D7A]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    required
                    id="email"
                    name="Email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B5D7A]"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    id="message"
                    name="Message"
                    rows={5}
                    placeholder={TOPIC_PLACEHOLDERS[selectedTopic] || TOPIC_PLACEHOLDERS['General Inquiry']}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B5D7A] resize-y"
                  />
                </div>

                {status === 'success' && (
                  <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    <span>Message sent successfully. We will get back to you soon.</span>
                  </div>
                )}

                {status === 'error' && (
                  <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
                    <AlertCircle size={16} />
                    <span>Could not send message right now. Please email support@rbtechs.online directly.</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#0B5D7A] hover:bg-[#07445A] text-white text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Email</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleContinueOnWhatsApp}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    <MessageSquare size={16} />
                    <span>Continue on WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
