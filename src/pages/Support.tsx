import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getProductById } from '../data/products';
import { SEO_REGISTRY } from '../data/seoRegistry';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { ArrowLeft, LifeBuoy, Mail, MessageSquare } from 'lucide-react';

export default function Support() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
        <Link to="/products" className="text-blue-600 font-bold hover:underline">
          &larr; Back to App Store
        </Link>
      </div>
    );
  }

  const supportEmail = 'support@rbtechs.online';
  const pageSeo = SEO_REGISTRY[`/support/${product.id}`];
  const pageTitle = pageSeo ? pageSeo.title : `${product.name} Customer Support & Help Center | RBTECHS`;
  const pageDescription = pageSeo ? pageSeo.description : `Get developer help, troubleshooting guides, and technical assistance for ${product.name}.`;
  const pageKeywords = pageSeo ? pageSeo.keywords : `${product.name} support, ${product.name} help, RBTECHS`;

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <link rel="canonical" href={`https://rbtechs.online/support/${product.id}`} />
      </Helmet>
      {/* Header */}
      <div className="w-full bg-[#F2F8FB] border-b border-slate-200/80 py-10 px-4 geo-grid-bg">
        <div className="max-w-4xl mx-auto">
          <Link to={`/products/${product.id}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B5D7A] transition-colors mb-6">
            <ArrowLeft size={16} /> Back to {product.name}
          </Link>
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#EAF4F8] text-[#0B5D7A] border border-[#C7E1EC] flex items-center justify-center shrink-0">
              <LifeBuoy size={22} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {product.name} Support
              </h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Troubleshooting, checksum verification, and direct developer help.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Contact Cards */}
        <div className="md:col-span-1 space-y-4">
          <a 
            href={`mailto:${supportEmail}?subject=${encodeURIComponent(product.name + ' Support Request')}`}
            className="relative overflow-hidden block bg-white rounded-xl p-5 border border-slate-200 hover:border-[#0B5D7A]/50 transition-colors group"
          >
            <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1 bg-[#0B5D7A]" />
            <div className="w-9 h-9 rounded-lg bg-[#EAF4F8] border border-[#B6DCE9] text-[#0B5D7A] flex items-center justify-center mb-3">
              <Mail size={18} />
            </div>
            <h3 className="text-sm font-bold text-slate-900 mb-1">Email Support</h3>
            <p className="text-xs text-slate-600 mb-3">Replies typically within 24–48 hours.</p>
            <p className="text-xs font-semibold text-[#0B5D7A] break-all">{supportEmail}</p>
          </a>

          <div className="relative overflow-hidden bg-white rounded-xl p-5 border border-slate-200">
            <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1 bg-[#FF3B3F]" />
            <div className="w-9 h-9 rounded-lg bg-[#FFE8E9] border border-[#FFB3B5] text-[#E62E32] flex items-center justify-center mb-3">
              <MessageSquare size={18} />
            </div>
            <h3 className="text-sm font-bold text-slate-900 mb-1">Bug Reports</h3>
            <p className="text-xs text-slate-600 mb-3">Found an issue? Send details so we can fix it in the next release.</p>
            <a href={`mailto:${supportEmail}?subject=${encodeURIComponent(product.name + ' Bug Report')}`} className="text-xs font-semibold text-[#E62E32] hover:underline">
              Report a bug &rarr;
            </a>
          </div>

          <a
            href={buildWhatsAppUrl(`Hi RBTECHS! I need quick help with ${product.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden block bg-white rounded-xl p-5 border border-slate-200 hover:border-[#25D366] transition-colors"
          >
            <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1 bg-[#25D366]" />
            <h3 className="text-sm font-bold text-slate-900 mb-1">WhatsApp Help</h3>
            <p className="text-xs text-slate-600 mb-3">Need quick installation help?</p>
            <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#25D366] text-white text-xs font-bold">
              Chat on WhatsApp &rarr;
            </span>
          </a>
        </div>

        {/* FAQs */}
        <div className="md:col-span-2">
          <div className="relative overflow-hidden bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
            <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-[4px] rb-triad-bar" />
            <h2 className="text-xl font-bold text-slate-900 mb-6 pt-1">Frequently Asked Questions</h2>
            
            {id === 'rb-disk-cleaner' ? (
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Windows SmartScreen showed "Windows protected your PC". Is it safe?</h3>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    Yes. New independent Windows utilities without a paid EV code-signing certificate can trigger Microsoft SmartScreen until download reputation builds up. Click <strong>More info</strong> &rarr; <strong>Run anyway</strong> to launch safely.
                  </p>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs font-mono text-gray-700 space-y-1.5 overflow-x-auto">
                    <div className="font-sans font-bold text-gray-900 text-xs uppercase tracking-wider mb-1">Official v2.1.0 SHA-256 Checksums</div>
                    <div><strong>Setup (2.90 MB):</strong> 5E8B72FA1440E876A65E8190CB74A4CDC7F3487B844B123F0E873BB982C5A674</div>
                    <div><strong>Portable (12.87 MB):</strong> 9A683CC091A516E8274535BD1DC8FFD21EB9F1F0C4F1C1720144E4286966CF4F</div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How does the 7-Day Recovery Vault work?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Instead of permanently erasing reviewable items, RB DiskCleaner moves them into a local quarantine folder inside <code className="bg-gray-100 px-2 py-0.5 rounded text-sm text-blue-600">%LOCALAPPDATA%\DiskCleaner</code> for 7 days. Open the <strong>Recovery</strong> tab anytime to restore files back to their original location in 1 click.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">What does Windows CompactOS and NTFS Folder Shrinking do?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Both use Microsoft&apos;s built-in NTFS LZX transparent compression (<code className="bg-gray-100 px-2 py-0.5 rounded text-sm text-blue-600">compact.exe</code>). Your apps, games, and Windows system files keep working identically while using 20–40% less disk space (2–4 GB saved on C: with CompactOS). Both are 100% reversible inside Power Tools.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Should I download the Setup Installer or the Portable EXE?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Choose <strong>Windows Setup (2.89 MB)</strong> for normal installation with Start Menu shortcuts and clean Add/Remove Programs uninstall. Choose <strong>Windows Portable (12.87 MB)</strong> to run directly from a USB stick or folder without installing anything.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How do I share diagnostics when reporting a bug?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Inside RB DiskCleaner, open <strong>Guide &amp; Info &rarr; This PC</strong> and click <strong>Copy System Report</strong>, then paste it into an email to <a href={`mailto:${supportEmail}`} className="text-blue-600 font-semibold hover:underline">{supportEmail}</a>.
                  </p>
                </div>
              </div>
            ) : id === 'rb-share' ? (
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Do I need an active internet connection to share files?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    No. RBShare operates 100% offline over your local Wi-Fi network or direct mobile phone Wi-Fi hotspot. Zero cellular data or internet bandwidth is used.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How do I send files to an iPhone or Mac without installing the app?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Open RBShare on Windows or Android, tap WebShare, and scan the QR code with the iPhone's camera or type the local IP in Safari. The recipient can immediately download or upload files with zero setup.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Where are received files stored?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    On Windows, files are saved directly to your user Downloads folder under <code className="bg-gray-100 px-2 py-0.5 rounded text-sm text-blue-600">Downloads\RBShare</code>. On Android, they are saved in the RBShare storage directory.
                  </p>
                </div>
              </div>
            ) : id === 'rb-player' ? (
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How do network streaming and video downloads work in RB Player?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Simply paste any compatible media link (MP4, HLS, or web streams) into the player to stream online media or download content directly to your device for offline playback.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Where do downloaded files go?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Downloads are saved to your device's default Downloads folder under a dedicated "RBPlayerDownloads" subdirectory.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">I forgot my Private Vault PIN/Biometric.</h3>
                  <p className="text-gray-600 leading-relaxed">
                    For your security, the Private Vault uses strong AES-256 encryption. We do not store your PIN on our servers, and there is no "backdoor" to recover it. If you lose your PIN and cannot use Biometrics, the vaulted files cannot be recovered.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Is {product.name} free to use?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Yes, {product.name} offers a robust free tier. Certain advanced features may require an optional Pro upgrade.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How do I update the app?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    You can download the latest updates directly from our official Release Hub or website. Running the installer will automatically upgrade your existing installation without losing your settings.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
