import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Download, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[65vh] bg-white geo-grid-bg flex items-center justify-center px-4 py-16">
      <Helmet>
        <title>Page Not Found (404) | RBTECHS</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <div className="relative overflow-hidden max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-5 shadow-sm">
        <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-[4px] rb-triad-bar" />
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFE8E9] text-[#E62E32] border border-[#FFB3B5]">
          404 · Not Found
        </span>

        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          That page doesn&apos;t exist.
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed">
          The link may be outdated or mistyped. Jump back to the homepage or browse our free Windows &amp; Android software.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B5D7A] hover:bg-[#07445A] text-white text-sm font-semibold transition-colors"
          >
            <Home size={15} />
            <span>Back Home</span>
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-semibold transition-colors"
          >
            <Download size={15} />
            <span>Browse Apps</span>
          </Link>
        </div>

        <div className="pt-4">
          <Link
            to="/products/rb-disk-cleaner"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B5D7A] hover:underline"
          >
            <ArrowLeft size={13} />
            <span>Looking for RB DiskCleaner v2.1.0?</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
