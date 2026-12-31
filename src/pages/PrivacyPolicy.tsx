import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getProductById } from '../data/products';
import { SEO_REGISTRY } from '../data/seoRegistry';
import { ArrowLeft, ShieldCheck, Globe } from 'lucide-react';

export default function PrivacyPolicy() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const supportsCnToggle = id === 'rb-player' || id === 'rb-audio-extractor' || id === 'rb-share';
  const [language, setLanguage] = useState<'en' | 'cn'>('cn'); // Default to CN for Huawei AppGallery apps
  const effectiveLanguage = supportsCnToggle ? language : 'en';

  const isSecurityPolicy = id === 'security-policy' || id === 'security';
  const isGeneralPrivacy = id === 'privacy-policy' || id === 'general';

  if (!product && !isSecurityPolicy && !isGeneralPrivacy) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
        <Link to="/products" className="text-blue-600 font-bold hover:underline">
          &larr; Back to App Store
        </Link>
      </div>
    );
  }

  const developerName = id === 'rb-player' ? 'josephmarfo' : (product?.developer || 'RBTECHS TEAM');
  const appName = isSecurityPolicy
    ? 'RBTECHS Security & Vulnerability Policy'
    : isGeneralPrivacy
    ? 'RBTECHS General Privacy Policy'
    : id === 'rb-player'
    ? 'RB Player - Media Studio'
    : (product?.name || 'RBTECH Application');

  const pathKey = `/privacy/${id || 'general'}`;
  const pageSeo = SEO_REGISTRY[pathKey];
  const pageTitle = pageSeo ? pageSeo.title : `${appName} Privacy Policy | RBTECHS`;
  const pageDescription = pageSeo ? pageSeo.description : `Official Privacy Policy and Data Protection standards for ${appName}.`;
  const pageKeywords = pageSeo ? pageSeo.keywords : `privacy policy, ${appName}, RBTECHS`;

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <link rel="canonical" href={`https://rbtechs.online/privacy/${id}`} />
      </Helmet>
      {/* Header */}
      <div className="w-full bg-[#F2F8FB] border-b border-slate-200/80 py-10 px-4 geo-grid-bg">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <Link to={product ? `/products/${product.id}` : '/products'} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B5D7A] transition-colors">
              <ArrowLeft size={16} /> Back to {product ? appName : 'Apps'}
            </Link>

            {supportsCnToggle && (
              <div className="inline-flex items-center bg-white p-1 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setLanguage('cn')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    language === 'cn'
                      ? 'bg-[#0B5D7A] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Globe size={14} /> 简体中文
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    language === 'en'
                      ? 'bg-[#0B5D7A] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Globe size={14} /> English
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3.5 mb-2">
            <div className="w-11 h-11 rounded-xl bg-[#EAF4F8] text-[#0B5D7A] border border-[#C7E1EC] flex items-center justify-center shrink-0">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {effectiveLanguage === 'cn' ? '隐私政策 (Privacy Policy)' : 'Privacy Policy'}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5">
                {effectiveLanguage === 'cn'
                  ? `应用名称: ${appName} | 开发者: ${developerName}`
                  : `App: ${appName} · Developer: ${developerName}`}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {id === 'rb-disk-cleaner'
              ? 'Effective Date: December 30, 2026'
              : 'Effective Date / 生效日期: August 2026'}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="relative overflow-hidden bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 max-w-none text-slate-700">
          <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-[4px] rb-triad-bar" />
          
          {id === 'rb-disk-cleaner' ? (
            <>
              <div className="bg-blue-50/70 rounded-2xl p-6 md:p-8 my-6 border border-blue-100">
                <h2 className="text-xl font-bold text-blue-900 mt-0 mb-3 flex items-center gap-2">
                  <ShieldCheck className="text-blue-600" size={24} />
                  PRIVACY POLICY FOR RB DISKCLEANER
                </h2>
                <p className="text-gray-800 text-sm leading-relaxed mb-0">
                  RBTECHS ("we", "our", or "us") built <strong>{appName}</strong> as a 100% offline Windows storage utility. Your files, scan results, photo hashes, and drive diagnostics never leave your computer.
                </p>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">1. ZERO TELEMETRY &amp; ZERO CLOUD UPLOADS</h2>
              <p className="text-sm text-gray-700">
                <strong>{appName}</strong> runs completely offline on Windows 10 and Windows 11. We do not collect, transmit, store, or sell personal information, file listings, folder names, hardware serial numbers, crash telemetry, or usage analytics. There are zero advertising SDKs, zero tracking pixels, and zero background updater services.
              </p>

              <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">2. LOCAL-ONLY DATA STORAGE</h2>
              <p className="text-sm text-gray-700">
                All operational files created by <strong>{appName}</strong> stay exclusively inside your local Windows user profile under <code className="bg-gray-100 px-1.5 py-0.5 rounded text-blue-700">%LOCALAPPDATA%\DiskCleaner\</code>:
              </p>
              <ul className="text-sm text-gray-700 space-y-1.5">
                <li><strong>7-Day Recovery Vault:</strong> Review items moved during cleanup so you can restore them in 1 click.</li>
                <li><strong>Storage Growth Snapshots:</strong> Local folder-size totals used by the "What Grew?" diff view.</li>
                <li><strong>Downloads Organizer Undo Log:</strong> Local move history so you can undo any folder sort in 1 click.</li>
                <li><strong>Preferences &amp; Exclusions:</strong> Your theme, custom exclusion paths, and retention settings.</li>
              </ul>

              <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">3. WHAT RB DISKCLEANER NEVER TOUCHES</h2>
              <p className="text-sm text-gray-700">
                Smart Scan never modifies or deletes your personal Documents, Pictures, Videos, Desktop files, source code repositories, browser saved passwords, logins, autofill entries, or bookmarks. Privacy Trace Sweeper and Secure 3-Pass Shredder only run when explicitly selected and confirmed by you.
              </p>

              <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">4. VOLUNTARY FEEDBACK &amp; EXTERNAL LINKS</h2>
              <p className="text-sm text-gray-700">
                The app only opens an external link or your default email client when you explicitly click "Send Feedback" or visit <a href="https://rbtechs.online" className="text-blue-600 font-semibold hover:underline">rbtechs.online</a>. Diagnostic reports copied from <em>Guide &amp; Info → This PC</em> contain only OS/hardware specs and are never sent automatically.
              </p>

              <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">5. CONTACT US &amp; SUPPORT</h2>
              <ul className="text-sm text-gray-700 space-y-1">
                <li><strong>Application Name</strong>: {appName} (v2.1.0)</li>
                <li><strong>Developer</strong>: {developerName}</li>
                <li><strong>Support Email</strong>: <a href="mailto:support@rbtechs.online" className="text-blue-600 font-semibold hover:underline">support@rbtechs.online</a></li>
                <li><strong>Support Portal</strong>: <Link to="/support/rb-disk-cleaner" className="text-blue-600 font-semibold hover:underline">Official Developer Support &amp; SHA-256 Verification</Link></li>
              </ul>
            </>
          ) : id === 'rb-share' ? (
            language === 'cn' ? (
              /* --- RB SHARE CHINESE VERSION --- */
              <>
                <div className="bg-blue-50/70 rounded-2xl p-6 md:p-8 my-6 border border-blue-100">
                  <h2 className="text-xl font-bold text-blue-900 mt-0 mb-3 flex items-center gap-2">
                    <ShieldCheck className="text-blue-600" size={24} />
                    RBSHARE 隐私政策与数据安全声明 (PRIVACY POLICY)
                  </h2>
                  <p className="text-gray-800 text-sm leading-relaxed mb-0">
                    RB-TECHS（以下简称“我们”）高度重视并承诺保护您的个人隐私。<strong>{appName}</strong> 是一款以隐私和速度为核心的高速本地局域网点对点文件互传工具。
                  </p>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">1. 100% 局域网本地传输 (100% LOCAL LAN)</h2>
                <p className="text-sm text-gray-700">
                  <strong>{appName}</strong> 的全部文件传输、剪贴板同步及设备发现仅在您的私有局域网（Wi-Fi 或手机热点）内直接在两台设备之间点对点进行。您的文件与剪贴板内容绝不经过任何外部中继服务器或第三方云端存储。
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">2. 仅访问您选择的文件与文件夹 (ONLY FILES YOU CHOOSE)</h2>
                <p className="text-sm text-gray-700">
                  {appName} 仅读取您主动选择发送的文件，并仅将接收到的文件保存到您指定的下载文件夹（Windows 默认为 Downloads\RBShare）。您的偏好设置仅保存在本机。
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">3. 无广告与无隐蔽追踪 (NO ADS & NO HIDDEN TRACKING)</h2>
                <p className="text-sm text-gray-700">
                  应用内不集成任何广告网络或行为追踪工具。仅当您主动打开 RB 应用商店、发表公开评分评论或检查版本更新时，才会使用可选的网络连接。
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">4. 联系与支持 (CONTACT & SUPPORT)</h2>
                <p className="text-sm text-gray-700">
                  如有疑问，欢迎通过以下方式联系开发团队：
                </p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li><strong>应用名称</strong>: {appName}</li>
                  <li><strong>开发者团队</strong>: {developerName}</li>
                  <li><strong>官方技术支持邮箱</strong>: <a href="mailto:support@rbtechs.online" className="text-blue-600 font-semibold hover:underline">support@rbtechs.online</a></li>
                  <li><strong>支持中心</strong>: <Link to={`/support/${product?.id || id}`} className="text-blue-600 font-semibold hover:underline">开发者官方支持页面</Link></li>
                </ul>
              </>
            ) : (
              /* --- RB SHARE ENGLISH VERSION --- */
              <>
                <div className="bg-blue-50/70 rounded-2xl p-6 md:p-8 my-6 border border-blue-100">
                  <h2 className="text-xl font-bold text-blue-900 mt-0 mb-3 flex items-center gap-2">
                    <ShieldCheck className="text-blue-600" size={24} />
                    PRIVACY POLICY FOR RBSHARE
                  </h2>
                  <p className="text-gray-800 text-sm leading-relaxed mb-0">
                    RB-TECHS ("we", "our", or "us") is committed to protecting your privacy. <strong>{appName}</strong> is built from the ground up as a private, high-speed local Wi-Fi file sharing tool.
                  </p>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">1. 100% LOCAL PEER-TO-PEER TRANSMISSION</h2>
                <p className="text-sm text-gray-700">
                  All file transfers, clipboard synchronization, and device discoveries occur strictly over your local Wi-Fi or mobile hotspot. No file content or clipboard data is ever sent to or stored on external cloud servers.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">2. ONLY THE FILES YOU PICK</h2>
                <p className="text-sm text-gray-700">
                  {appName} only reads files you choose to send and only saves incoming files to your chosen Save Folder (default: Downloads\RBShare on Windows). App settings stay stored locally on your device.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">3. NO ADS & NO HIDDEN TRACKING</h2>
                <p className="text-sm text-gray-700">
                  {appName} has no ads and no tracking SDKs. Optional internet access is only used when you open the built-in RB Apps Store, submit a public app review, or check for software updates.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">4. CONTACT US & SUPPORT</h2>
                <p className="text-sm text-gray-700">
                  If you have questions regarding this Privacy Policy, please contact the developer team:
                </p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li><strong>Application Name</strong>: {appName}</li>
                  <li><strong>Developer Name</strong>: {developerName}</li>
                  <li><strong>Support Email</strong>: <a href="mailto:support@rbtechs.online" className="text-blue-600 font-semibold hover:underline">support@rbtechs.online</a></li>
                  <li><strong>Support Portal</strong>: <Link to={`/support/${product?.id || id}`} className="text-blue-600 font-semibold hover:underline">Official Developer Support Page</Link></li>
                </ul>
              </>
            )
          ) : id === 'rb-audio-extractor' ? (
            language === 'cn' ? (
              /* --- RB AUDIO EXTRACTOR CHINESE VERSION --- */
              <>
                <div className="bg-emerald-50/70 rounded-2xl p-6 md:p-8 my-6 border border-emerald-100">
                  <h2 className="text-xl font-bold text-emerald-900 mt-0 mb-3 flex items-center gap-2">
                    <ShieldCheck className="text-emerald-600" size={24} />
                    RB AUDIOEXTRACTOR 隐私政策 (PRIVACY POLICY)
                  </h2>
                  <p className="text-gray-800 text-sm leading-relaxed mb-0">
                    RB-TECHS（以下简称“我们”）高度重视并承诺保护您的个人隐私。本隐私政策旨在说明 <strong>{appName}</strong> 如何处理您的信息。
                  </p>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">1. 零数据收集 (ZERO DATA COLLECTION)</h2>
                <p className="text-sm text-gray-700">
                  <strong>{appName}</strong> 是一款 100% 本地离线运行的桌面应用程序。我们绝不收集、传输、存储或处理任何个人信息、遥测数据、使用统计或分析数据。
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">2. 本地媒体处理 (LOCAL MEDIA PROCESSING)</h2>
                <p className="text-sm text-gray-700">
                  所有音频提取、视频处理、裁切以及 ID3 标签编辑均使用内置的原生 C++ 引擎在您的本地计算机上独立完成。您的视频与音频文件绝不会被上传至任何外部服务器或第三方云端服务。
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">3. 隐私与安全保障 (PRIVACY & SECURITY)</h2>
                <p className="text-sm text-gray-700">
                  由于所有操作均在您的设备本地完成，您的私密媒体文件、元数据及提取后的音频完全由您掌控。
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">4. 联系我们与技术支持 (CONTACT US & SUPPORT)</h2>
                <p className="text-sm text-gray-700">
                  如果您对本隐私政策有任何疑问或需要技术支持，随时可以通过以下方式联系 RB-TECHS 团队：
                </p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li><strong>应用名称</strong>: {appName}</li>
                  <li><strong>开发者团队</strong>: {developerName}</li>
                  <li><strong>官方技术支持邮箱</strong>: <a href="mailto:support@rbtechs.online" className="text-blue-600 font-semibold hover:underline">support@rbtechs.online</a></li>
                  <li><strong>在线支持中心</strong>: <Link to={`/support/${product?.id || id}`} className="text-blue-600 font-semibold hover:underline">开发者官方支持页面</Link></li>
                </ul>
              </>
            ) : (
              /* --- RB AUDIO EXTRACTOR ENGLISH VERSION --- */
              <>
                <div className="bg-emerald-50/70 rounded-2xl p-6 md:p-8 my-6 border border-emerald-100">
                  <h2 className="text-xl font-bold text-emerald-900 mt-0 mb-3 flex items-center gap-2">
                    <ShieldCheck className="text-emerald-600" size={24} />
                    PRIVACY POLICY FOR RB AUDIOEXTRACTOR
                  </h2>
                  <p className="text-gray-800 text-sm leading-relaxed mb-0">
                    RB-TECHS ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how <strong>{appName}</strong> handles your information.
                  </p>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">1. ZERO DATA COLLECTION</h2>
                <p className="text-sm text-gray-700">
                  <strong>{appName}</strong> is a 100% offline desktop application. We do NOT collect, transmit, store, or process any personal information, telemetry, usage statistics, or analytics.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">2. LOCAL MEDIA PROCESSING</h2>
                <p className="text-sm text-gray-700">
                  All audio extraction, video processing, trimming, and ID3 tag editing occur exclusively on your local computer using embedded C++ native engines. Your video and audio files are never uploaded to any external server or third-party cloud service.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">3. PRIVACY & SECURITY</h2>
                <p className="text-sm text-gray-700">
                  Because all operations are performed locally on your device, your private media files, metadata, and extracted audio remain entirely under your control.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">4. CONTACT US & SUPPORT</h2>
                <p className="text-sm text-gray-700">
                  If you have any questions regarding this Privacy Policy or need technical support, you may contact RB-TECHS support:
                </p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li><strong>Application Name</strong>: {appName}</li>
                  <li><strong>Developer Name</strong>: {developerName}</li>
                  <li><strong>Support Email</strong>: <a href="mailto:support@rbtechs.online" className="text-blue-600 font-semibold hover:underline">support@rbtechs.online</a></li>
                  <li><strong>Support Portal</strong>: <Link to={`/support/${product?.id || id}`} className="text-blue-600 font-semibold hover:underline">Official Developer Support Page</Link></li>
                </ul>
              </>
            )
          ) : id === 'rb-player' ? (
            language === 'cn' ? (
              /* --- CHINESE VERSION --- */
              <>
                <div className="bg-blue-50/70 rounded-2xl p-6 md:p-8 my-6 border border-blue-100">
                  <h2 className="text-xl font-bold text-blue-900 mt-0 mb-3 flex items-center gap-2">
                    <ShieldCheck className="text-blue-600" size={24} />
                    应用商店与华为应用市场 (AppGallery) 隐私说明
                  </h2>
                  <p className="text-gray-800 text-sm leading-relaxed mb-0">
                    本隐私政策适用于由 <strong>{developerName}</strong> 开发和运营的应用程序 <strong>{appName}</strong>。我们高度重视您的个人隐私与数据安全。<strong>{appName}</strong> 旨在打造一款以隐私保护为核心的本地媒体播放与网络流媒体工具。您的本地文件索引、媒体播放、AES-256 私密保险箱加密均在您的设备本地完成，我们绝不会未经授权收集、出售或共享您的个人数据。
                  </p>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">1. 个人信息收集与处理规则</h2>
                <p className="text-sm text-gray-700">为向您提供核心的播放与管理服务，<strong>{appName}</strong> 可能会在征得您明确同意的前提下申请以下必要权限：</p>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>
                    <strong>本地存储与媒体文件读取权限 (Storage / Media Access)</strong>：用于扫描并展现您设备上的本地视频与音频文件、提取封面缩略图、管理播放列表以及将您指定的私密文件加密存入私密保险箱。所有媒体文件与索引数据均存储在您的本地设备中，绝不上传至任何外部服务器。
                  </li>
                  <li>
                    <strong>网络访问权限 (Network Access)</strong>：用于您使用“通用网络流媒体播放”功能时解析您输入的在线视频/音频链接、下载字幕文件（通过 OpenSubtitles API）以及流媒体数据缓存。
                  </li>
                  <li>
                    <strong>设备诊断与性能数据 (Device Diagnostics)</strong>：仅在发生严重崩溃时收集必要的系统版本与硬件型号，用于改善播放器解码稳定性与提升用户体验，不包含任何个人身份标识信息。
                  </li>
                </ul>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">2. 信息的存储与安全保障</h2>
                <p className="text-sm text-gray-700">
                  我们采取行业标准的安全加密措施来保护您的数据。<strong>{appName}</strong> 内置的“私密保险箱”功能采用 AES-256 高强度加密算法。您的 PIN 密码以及加密后的文件均完全保存在本地存储空间中。即使开发者也无法远程获取或解密您的私密文件。
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">3. 第三方 SDK 与服务说明</h2>
                <p className="text-sm text-gray-700">
                  <strong>{appName}</strong> 仅集成维持基础功能所必需的开源模块与服务：
                </p>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li><strong>MediaKit / FFmpeg 原生解码引擎</strong>：用于本地与网络视频的硬件/软件解码，全部处理过程在本地完成。</li>
                  <li><strong>OpenSubtitles API</strong>：用于在线搜索与匹配电影字幕，不传输任何用户个人信息。</li>
                </ul>
                <p className="text-sm text-gray-700">我们绝不集成任何未经授权的数据追踪、广告分析或数据抓取第三方 SDK。</p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">4. 用户权利：访问、撤回与删除</h2>
                <p className="text-sm text-gray-700">
                  您对自己的个人信息与应用数据拥有完全的控制权：
                </p>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li><strong>撤回权限</strong>：您随时可以在 Android/Windows 系统设置中关闭 <strong>{appName}</strong> 的存储或网络权限。</li>
                  <li><strong>清除历史与缓存</strong>：在应用内“设置”页面中，您可以一键清除全部播放历史、缓存与应用配置。</li>
                  <li><strong>删除保险箱数据</strong>：删除保险箱内的文件将永久从您的设备中彻底清理。</li>
                </ul>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">5. 未成年人隐私保护</h2>
                <p className="text-sm text-gray-700">
                  <strong>{appName}</strong> 适合通用人群使用。我们不会故意收集 14 周岁以下未成年人的个人数据。如果家长或监护人发现未成年人向我们提供了数据，请通过下方联系方式联系我们，我们将立即处理。
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">6. 隐私政策的更新</h2>
                <p className="text-sm text-gray-700">
                  我们可能会不时更新本隐私政策。更新后的隐私政策将在本页面发布，并在显著位置提示生效日期。建议您定期查阅以了解最新内容。
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">7. 联系开发者 (Contact Us)</h2>
                <p className="text-sm text-gray-700">
                  如您对本隐私政策或个人信息保护有任何疑问、意见或建议，请通过以下方式联系开发者团队：
                </p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li><strong>开发者名称</strong>：{developerName}</li>
                  <li><strong>应用名称</strong>：{appName}</li>
                  <li><strong>支持页面</strong>：<Link to={`/support/${product?.id || id}`} className="text-blue-600 hover:underline">在线支持与反馈 ({appName} Support)</Link></li>
                </ul>
              </>
            ) : (
              /* --- ENGLISH VERSION --- */
              <>
                <div className="bg-blue-50/70 rounded-2xl p-6 md:p-8 my-6 border border-blue-100">
                  <h2 className="text-xl font-bold text-blue-900 mt-0 mb-3 flex items-center gap-2">
                    <ShieldCheck className="text-blue-600" size={24} />
                    App Store & Huawei AppGallery Privacy Compliance Notice
                  </h2>
                  <p className="text-gray-800 text-sm leading-relaxed mb-0">
                    This Privacy Policy governs your use of the application <strong>{appName}</strong>, developed and operated by <strong>{developerName}</strong>. We respect your privacy and are committed to protecting your personal information. <strong>{appName}</strong> is built as a privacy-first universal media player. All local file indexing, playback decoding, and AES-256 Private Vault encryption are performed locally on your device. We do not harvest, sell, or share user personal data.
                  </p>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">1. Personal Information Collection & Usage</h2>
                <p className="text-sm text-gray-700">To provide core video/audio playback and media management services, <strong>{appName}</strong> requests access to necessary device permissions with your explicit consent:</p>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>
                    <strong>Storage & Media Access (`READ_MEDIA_VIDEO`, `READ_MEDIA_AUDIO`, `MANAGE_EXTERNAL_STORAGE`)</strong>: Used exclusively to scan, display, and play your local audio and video files, extract poster thumbnails, organize playlists, and encrypt user-selected files inside the local Private Vault. Your media files remain on your device and are never uploaded to remote servers.
                  </li>
                  <li>
                    <strong>Network Access</strong>: Used when you paste links into the "Universal Link Streamer" to resolve media streams, download subtitle files via the OpenSubtitles API, or buffer online streams.
                  </li>
                  <li>
                    <strong>Device Identifiers & Diagnostics</strong>: Technical hardware and OS version details are collected only in case of critical app crashes to improve software stability and user experience, with no personal identification details attached.
                  </li>
                </ul>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">2. Data Security & Local Storage</h2>
                <p className="text-sm text-gray-700">
                  We implement industry-standard encryption protocols. Files stored in the <strong>{appName}</strong> Private Vault are secured using AES-256 bit encryption. Encryption keys and PIN codes remain strictly within your device local storage.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">3. Third-Party SDKs & Services</h2>
                <p className="text-sm text-gray-700">
                  <strong>{appName}</strong> integrates only essential, verified open-source libraries required for core playback:
                </p>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li><strong>MediaKit / FFmpeg Native Engine</strong>: Powers hardware/software video decoding locally.</li>
                  <li><strong>OpenSubtitles API</strong>: Fetches matched subtitle files directly without collecting user identity.</li>
                </ul>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">4. User Rights: Control & Data Deletion</h2>
                <p className="text-sm text-gray-700">
                  You retain complete control over your personal data:
                </p>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li><strong>Permission Revocation</strong>: You can revoke storage or network permissions at any time via Android/Windows System Settings.</li>
                  <li><strong>Clear History & Cache</strong>: You can clear all playback history and app caches with a single tap inside the App Settings screen.</li>
                </ul>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">5. Developer Contact Information</h2>
                <p className="text-sm text-gray-700">
                  If you have questions or suggestions regarding this Privacy Policy, please contact the developer team:
                </p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li><strong>Application Name</strong>: {appName}</li>
                  <li><strong>Developer Name</strong>: {developerName}</li>
                  <li><strong>Support Portal</strong>: <Link to={`/support/${product?.id || id}`} className="text-blue-600 hover:underline">Official Support Page</Link></li>
                </ul>
              </>
            )
          ) : isSecurityPolicy ? (
            /* --- RBTECHS SECURITY & VULNERABILITY POLICY --- */
            <>
              <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 my-6 border border-slate-800">
                <h2 className="text-xl font-bold text-white mt-0 mb-3 flex items-center gap-2">
                  <ShieldCheck className="text-emerald-400" size={24} />
                  RBTECHS Security & Vulnerability Disclosure Policy
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed mb-0">
                  RBTECHS is dedicated to maintaining the highest security and privacy standards across all our mobile, web, and desktop software. We operate in accordance with <strong>RFC 9116</strong> security disclosure guidelines.
                </p>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">1. Binary Integrity & Transparency</h2>
              <p className="text-sm text-gray-700">
                All application releases distributed through <strong>rbtechs.online</strong> and our official GitHub repositories are clean, transparent, and independently verified. Binaries are compiled directly from source and scanned with 70+ antivirus engines via VirusTotal.
              </p>

              <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">2. Reporting Security Vulnerabilities</h2>
              <p className="text-sm text-gray-700">
                If you are a security researcher or user and believe you have discovered a security or privacy vulnerability, please contact our security team directly:
              </p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li><strong>Security Contact</strong>: <a href="mailto:security@rbtechs.online" className="text-blue-600 font-semibold hover:underline">security@rbtechs.online</a></li>
                <li><strong>Administrative Contact</strong>: <a href="mailto:admin@rbtechs.online" className="text-blue-600 font-semibold hover:underline">admin@rbtechs.online</a></li>
                <li><strong>Canonical Security RFC</strong>: <a href="/.well-known/security.txt" className="text-blue-600 font-semibold hover:underline">/.well-known/security.txt</a></li>
              </ul>

              <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">3. Safe Harbor Guarantee</h2>
              <p className="text-sm text-gray-700">
                We will not initiate legal action against security researchers who report vulnerabilities in good faith and allow a reasonable remediation period before public disclosure.
              </p>
            </>
          ) : (
            /* --- GENERIC PRIVACY POLICY FOR OTHER APPS --- */
            <>
              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Data Collection</h2>
              <p>
                <strong>{product?.name || 'RBTECHS Software'}</strong> operates entirely locally on your device. We do not collect, transmit, or store any personal information, telemetry, usage data, or analytics. Your files and data remain strictly on your device.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Permissions</h2>
              <p>
                The application may require local storage permissions to function correctly. These permissions are used exclusively for core functionality as requested by the user.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Contact Us</h2>
              <p>
                Contact developer <strong>{developerName}</strong> at our <Link to={product ? `/support/${product.id}` : '/contact'} className="text-blue-600 hover:underline">Support Page</Link>.
              </p>
            </>
          )}

          <hr className="my-10 border-gray-200" />
          <p className="text-xs text-gray-400">
            © 2026 {developerName}. All rights reserved. Registered Privacy Statement for {appName}.
          </p>
        </div>
      </div>
    </div>
  );
}
