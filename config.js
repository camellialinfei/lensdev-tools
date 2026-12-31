// Centralized Monetization, Affiliate & Site Configuration
// Covers AI Creator, Developer Infrastructure, Active Trader & Self-Custody Hardware stacks.
// Replace any pending `url` below (and the matching line in `_redirects`) once approved.
window.SITE_CONFIG = {
  siteName: "LensDev.tools",
  siteUrl: "https://lensdev-tools.pages.dev/",
  authorName: "ForgeStack Lab Editorial",
  contactEmail: "camellialinfei@users.noreply.github.com",
  siteDescription: "Fast, private, browser-based calculators for AI LLM costs, active trading position risk, SRT subtitle pacing, YouTube RPM, camera optics, and video bitrates.",

  // Optional Google AdSense (kept disabled until approved)
  adsense: {
    enabled: false,
    client: "ca-pub-XXXXXXXXXXXXXXXX",
    topBannerSlot: "0000000000",
    sidebarSlot: "0000000001",
    bottomSlot: "0000000002",
  },

  // High-Commission Creator, Developer, Trading & Hardware Affiliates
  affiliates: [
    {
      id: "elevenlabs",
      slug: "elevenlabs",
      network: "PartnerStack",
      status: "live",
      name: "ElevenLabs",
      category: "voice",
      badge: "22% Recurring",
      tagline: "Studio-grade AI voiceovers & dubbing for high-RPM YouTube & audiobooks.",
      bestFor: "Faceless YouTube, Shorts & Multilingual Dubbing",
      priceNote: "Free tier · Starter from $5/mo",
      cta: "Try ElevenLabs →",
      url: "https://try.elevenlabs.io/xzzg6pihqjon",
    },
    {
      id: "tradingview",
      slug: "tradingview",
      network: "Direct",
      status: "live",
      name: "TradingView",
      category: "trading",
      badge: "30% Recurring",
      tagline: "Multi-exchange charting, Pine Script alerts, and market replay for disciplined execution.",
      bestFor: "Charting, Alerts & Strategy Backtesting",
      priceNote: "Free basic plan · Paid tiers available",
      cta: "Explore TradingView →",
      url: "https://www.tradingview.com/?aff_id=1178542",
    },
    {
      id: "ledger",
      slug: "ledger",
      network: "Direct",
      status: "live",
      name: "Ledger",
      category: "hardware",
      badge: "10% Hardware",
      tagline: "Secure Element cold storage wallets with Bluetooth mobile signing and Ledger Live management.",
      bestFor: "Active Self-Custody & Long-Term Spot Storage",
      priceNote: "Hardware devices from ~$79",
      cta: "View Ledger Wallets →",
      url: "https://shop.ledger.com/?r=6c8c32ddabb4",
    },
    {
      id: "trezor",
      slug: "trezor",
      network: "Direct",
      status: "pending",
      name: "Trezor",
      category: "hardware",
      badge: "Open-Source Cold Wallet",
      tagline: "Auditable open-source firmware hardware wallets designed for transparent cold storage.",
      bestFor: "Open-Source Verification & BTC/ETH Vaults",
      priceNote: "Hardware devices from ~$59",
      cta: "View Trezor Devices →",
      // TODO: Replace with approved Trezor Affiliate link (and update /go/trezor in _redirects)
      url: "https://trezor.io/",
    },
    {
      id: "heygen",
      slug: "heygen",
      network: "PartnerStack",
      status: "pending",
      name: "HeyGen",
      category: "video",
      badge: "20% Recurring",
      tagline: "AI video translation, lip-sync dubbing, and presenter avatars for global explainers.",
      bestFor: "Multilingual Video Localization & Tutorials",
      priceNote: "Free trial · Creator plans available",
      cta: "Try HeyGen →",
      // TODO: Replace with approved HeyGen PartnerStack link (and update /go/heygen in _redirects)
      url: "https://www.heygen.com/",
    },
    {
      id: "runway",
      slug: "runway",
      network: "Direct",
      status: "pending",
      name: "Runway",
      category: "video",
      badge: "AI Video Studio",
      tagline: "Generative video scenes, motion brush, and visual editing tools for high-retention B-roll.",
      bestFor: "Cinematic B-Roll & Visual Explainers",
      priceNote: "Free credits · Standard plans from $12/mo",
      cta: "Explore Runway →",
      // TODO: Replace with approved Runway Affiliate link (and update /go/runway in _redirects)
      url: "https://runwayml.com/",
    },
    {
      id: "descript",
      slug: "descript",
      network: "Direct",
      status: "pending",
      name: "Descript",
      category: "video",
      badge: "Creator Favorite",
      tagline: "Edit video & podcasts like a text doc with studio sound and instant captions.",
      bestFor: "Talking-Head, Tutorials & Podcast Repurposing",
      priceNote: "Free tier · Hobbyist from $12/mo",
      cta: "Explore Descript →",
      // TODO: Replace with approved Descript Affiliate URL (and update /go/descript in _redirects)
      url: "https://www.descript.com/",
    },
    {
      id: "notion",
      slug: "notion",
      network: "PartnerStack",
      status: "pending",
      name: "Notion",
      category: "productivity",
      badge: "Up to 50% Commission",
      tagline: "All-in-one workspace for script calendars, trade journals, SOPs, and publishing.",
      bestFor: "Solo Creators, Indie Devs & Trade Journaling",
      priceNote: "Free personal plan · Plus from $10/mo",
      cta: "Start with Notion →",
      // TODO: Replace with approved Notion PartnerStack link (and update /go/notion in _redirects)
      url: "https://www.notion.so/",
    },
    {
      id: "digitalocean",
      slug: "digitalocean",
      network: "Impact",
      status: "pending",
      name: "DigitalOcean",
      category: "dev",
      badge: "Dev Infrastructure",
      tagline: "Predictable cloud droplets and managed databases for indie SaaS & automation.",
      bestFor: "Indie Hackers, Static Backends & Cron Workers",
      priceNote: "$200 free 60-day credit for new accounts",
      cta: "Claim Cloud Credit →",
      // TODO: Replace with approved DigitalOcean Referral URL (and update /go/digitalocean in _redirects)
      url: "https://www.digitalocean.com/",
    },
    {
      id: "namecheap",
      slug: "namecheap",
      network: "Impact",
      status: "pending",
      name: "Namecheap",
      category: "dev",
      badge: "Domains & DNS",
      tagline: "Affordable custom domains, free domain privacy, and simple DNS setup for creator sites.",
      bestFor: "Landing Pages, Brand Domains & Side Projects",
      priceNote: "Domains from ~$10/yr with WHOIS privacy",
      cta: "Check Domains →",
      // TODO: Replace with approved Namecheap Impact link (and update /go/namecheap in _redirects)
      url: "https://www.namecheap.com/",
    },
    {
      id: "kling",
      slug: "kling",
      network: "Direct",
      status: "pending",
      name: "Kling AI (Global)",
      category: "video",
      badge: "AI Video Gen",
      tagline: "High-motion cinematic B-roll generation for faceless explainers and trailers.",
      bestFor: "Cinematic B-Roll & Visual Storytelling",
      priceNote: "Daily free credits · Pro plans available",
      cta: "Try Kling AI →",
      // TODO: Replace with approved Kling Global Affiliate URL (and update /go/kling in _redirects)
      url: "https://klingai.com/",
    },
  ],

  // Own Digital Products (100% Margin Flagship Value Ladder)
  gumroadProducts: [
    {
      id: "faceless-engine-pro",
      name: "Faceless Dynamic Video Engine Pro (2026)",
      price: "$29",
      badge: "FLAGSHIP SOURCE KIT",
      summary: "Local Python renderer + WordBoundary pop-in captions + procedural SFX + 119-gene 5D Bandit. Zero monthly SaaS fees.",
      cta: "Get Full Source Kit →",
      url: "https://patake.gumroad.com/l/faceless-video-engine-pro",
      featured: true,
    },
    {
      id: "ledger-noir-book",
      name: "Ledger Noir: 12 Financial Collapses & Risk Lessons",
      price: "$9",
      badge: "EBOOK · EPUB + PDF",
      summary: "23,099-word DRM-free companion book (EPUB 3 + 6×9 PDF) dissecting 12 market blowups from LTCM (1998) to SVB (2023) plus Chapter 12 survival checklists.",
      cta: "Get Companion Book →",
      url: "https://patake.gumroad.com/l/ledger-noir-book",
      featured: false,
    },
    {
      id: "ai-dev-creator-toolkit",
      name: "AI Developer & Creator Automation Toolkit (2026)",
      price: "$0+",
      badge: "FREE LEAD MAGNET",
      summary: "Reusable prompt packs, workflow templates, and solo-builder automation checklists. Grab free or pay what you want.",
      cta: "Download Free Toolkit →",
      url: "https://patake.gumroad.com/l/ai-dev-creator-toolkit",
      featured: false,
    },
    {
      id: "crypto-research-journal",
      name: "Crypto & Macro Market Research Journal + Watchlist Kit",
      price: "$9",
      badge: "TRADER WORKFLOW KIT",
      summary: "Repeatable research templates, thesis checklists, and risk-first trade review logs for disciplined crypto & macro execution.",
      cta: "Get Research Kit →",
      url: "https://patake.gumroad.com/l/crypto-research-journal",
      featured: false,
    },
    {
      id: "yt-blueprint",
      name: "YouTube & Shorts Creator Blueprint (2026)",
      price: "$7",
      badge: "PLAYBOOK",
      summary: "Channel architecture, high-RPM niche checklists, and thumbnail templates for solo creators.",
      cta: "View Blueprint →",
      url: "https://patake.gumroad.com/l/youtube-creator-blueprint",
      featured: false,
    },
  ],
};

// Use Cloudflare Pages native /go/<slug> 302 routes in production custom domains / pages.dev.
// Fall back to direct URLs on local file://, localhost/127.0.0.1, and GitHub Pages (*.github.io).
window.resolveAffiliateUrl = function resolveAffiliateUrl(item) {
  if (!item) return "#";
  try {
    const host = (window.location && window.location.hostname) || "";
    const isLocalOrGhPages =
      !host ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.endsWith(".github.io");
    if (!isLocalOrGhPages && item.slug) {
      return `/go/${item.slug}`;
    }
  } catch (_) {}
  return item.url || "#";
};
