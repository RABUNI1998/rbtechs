import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getProductById } from '../data/products';
import { SEO_REGISTRY } from '../data/seoRegistry';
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
    <div className="bg-gray-50 min-h-screen font-sans">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <link rel="canonical" href={`https://rbtechs.online/support/${product.id}`} />
      </Helmet>
      {/* Header */}
      <div className="relative w-full pt-32 pb-16 px-4" style={{ backgroundColor: 'var(--color-brand-primary)', color: 'var(--text-inverse)' }}>
        <div className="max-w-4xl mx-auto">
          <Link to={`/products/${product.id}`} className="inline-flex items-center gap-2 font-semibold hover:opacity-80 transition-opacity text-white/80 mb-8">
            <ArrowLeft size={18} /> Back to {product.name}
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-white/10 text-purple-400 flex items-center justify-center border border-white/20">
              <LifeBuoy size={28} />
            </div>
            <h1 className="text-4xl font-extrabold text-white">Developer Support</h1>
          </div>
          <p className="text-xl text-white/70">How can we help you with {product.name}?</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Contact Cards */}
        <div className="md:col-span-1 space-y-6">
          <a 
            href={`mailto:${supportEmail}?subject=${encodeURIComponent(product.name + ' Support Request')}`}
            className="block bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Mail size={20} />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Email Us</h3>
            <p className="text-sm text-gray-500 mb-4">Expect a reply within 24-48 hours.</p>
            <p className="text-sm font-medium text-blue-600 break-all">{supportEmail}</p>
          </a>

          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
             <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center mb-4">
              <MessageSquare size={20} />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Bug Reports</h3>
            <p className="text-sm text-gray-500 mb-4">Found an issue? Let us know so we can fix it in the next update.</p>
            <a href={`mailto:${supportEmail}?subject=${encodeURIComponent(product.name + ' Bug Report')}`} className="text-sm font-bold text-green-600 hover:underline">
              Report a bug &rarr;
            </a>
          </div>
        </div>

        {/* FAQs */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
            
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
