import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const root = process.cwd();
const distDir = path.join(root, "dist");
const serverDir = path.join(root, "dist-server");

const routes = [
  "/",
  "/blog",
  "/about",
  "/contact",
  "/thank-you",
  "/digital-card",
  "/seo-ai-checklist",
  "/blog/top-8-digital-marketing-agencies-in-ahmedabad",
  "/blog/digital-marketing-packages-in-ahmedabad",
  "/blog/google-ads-vs-meta-ads-ahmedabad",
  "/blog/seo-for-real-estate-businesses-in-ahmedabad",
  "/blog/how-to-read-google-analytics-search-console-without-an-agency",
  "/blog/smart-objectives-competitive-benchmarking",
  "/blog/first-year-startup-marketing-budget",
  "/blog/google-ads-optimization-moves-experts",
  "/blog/business-not-showing-google-maps-ahmedabad",
  "/blog/can-ai-content-rank-on-google",
  "/blog/what-is-competitive-benchmarking-beginners-guide",
  "/blog/why-is-google-ads-cpc-high",
  "/blog/seo-strategy-2027",
  "/blog/chatgpt-ads-india-spend-money",
  "/blog/google-ads-quality-score-explained",
  "/blog/how-long-does-seo-take",
  "/blog/local-seo-checklist-ahmedabad",
  "/blog/digital-marketing-for-ca-firms-ahmedabad",
  "/blog/track-whatsapp-enquiries-ga4",
  "/blog/how-to-increase-google-reviews",
  "/blog/google-ads-cost-ahmedabad",
  "/blog/instagram-marketing-ahmedabad",
  "/blog/get-mentioned-chatgpt-ai-search",
  "/blog/google-ads-doctors-clinics-ahmedabad",
  "/blog/google-ads-dentists-ahmedabad",
  "/blog/google-business-profile-photos-posts-ranking",
  "/blog/digital-marketing-interior-designers-architects-ahmedabad",
  "/blog/google-ads-not-getting-impressions",
  "/blog/google-ads-account-structure-small-business",
  "/blog/meta-ads-school-admissions-cbse",
  "/blog/website-redesign-seo-checklist",
  "/blog/keyword-research-local-business-free-tools",
  "/blog/daily-whatsapp-lead-report-n8n",
  "/blog/seo-or-google-ads-first",
];

const seoOverrides = {
  "/blog/website-redesign-seo-checklist": {
    title: "Redesigning Your Website? An SEO Checklist Before You Launch",
    description: "A practical website redesign SEO checklist for small businesses: what to record before you start, how to handle URLs and 301 redirects, what to test before launch, and what to watch after.",
    h1: "Redesigning Your Website? An SEO Checklist Before You Launch",
    alt: "Website redesign SEO checklist before launch — protect rankings, URLs, redirects and organic traffic",
  },
  "/blog/meta-ads-school-admissions-cbse": {
    title: "Meta Ads for School Admissions: What Works for CBSE Schools",
    description: "How CBSE schools can use Facebook and Instagram ads for admissions: parent targeting, campaign timing, campus visits, lead forms vs WhatsApp, follow-up and measuring confirmed admissions.",
    h1: "Meta Ads for School Admissions: What Works for CBSE Schools",
    alt: "Meta Ads for school admissions — a practical Facebook and Instagram campaign guide for CBSE schools",
  },
  "/blog/google-ads-account-structure-small-business": {
    title: "Google Ads Account Structure for a Small Business: How to Set Up Campaigns and Ad Groups",
    description: "Learn how to structure a Google Ads account for a small business, from campaign count and ad groups to targeting, budgets, conversion tracking and common setup mistakes.",
    h1: "Google Ads Account Structure for a Small Business: How to Set Up Campaigns and Ad Groups",
    alt: "Google Ads account structure showing account, campaign, ad group, ads and keywords",
  },
  "/blog/google-ads-not-getting-impressions": {
    title: "Google Ads Approved but Not Getting Impressions? 9 Fixes",
    description: "Ads approved but not showing? Check status, billing, budget, bids, keywords and targeting in this order to find what's blocking your Google Ads impressions.",
    h1: "Google Ads Not Getting Impressions: 9 Reasons and Fixes",
    alt: "Checklist for Google Ads campaigns that are approved but not getting impressions",
  },

  "/blog/digital-marketing-interior-designers-architects-ahmedabad": {
    title: "Digital Marketing for Interior Designers and Architects in Ahmedabad",
    description: "A practical digital marketing guide for interior designers and architects in Ahmedabad, covering professional rules, project portfolios, local SEO, Instagram, paid ads and lead handling.",
    h1: "Digital Marketing for Interior Designers and Architects in Ahmedabad",
    alt: "Digital marketing for interior designers and architects in Ahmedabad — portfolio, local search and lead generation",
  },
  "/blog/google-ads-dentists-ahmedabad": {
    title: "Google Ads for Dentists in Ahmedabad: Treatments, Keywords and Budget",
    description: "How dental clinics in Ahmedabad can run Google Ads that bring booked appointments, from treatment-level keywords and emergency searches to landing pages, tracking and budget.",
    h1: "Google Ads for Dentists in Ahmedabad: Treatments, Keywords and Budget",
    alt: "Google Ads for dentists in Ahmedabad — dental treatment campaigns, local keywords and appointment tracking",
  },

  "/digital-card": {
    title: "Digital Card | Hitesh Jaganiya",
    description: "Digital business card for Hitesh Jaganiya, Digital Marketing Consultant in Ahmedabad. Call, WhatsApp, email, save contact and connect online.",
  },
  "/": {
    title: "Digital Marketing Consultant in Ahmedabad | Hitesh Jaganiya",
    description: "Digital marketing consultant in Ahmedabad with 11+ years of experience in SEO, AI SEO (GEO) and Google Ads. See how I work and what affects the cost.",
  },
  "/blog/top-8-digital-marketing-agencies-in-ahmedabad": {
    title: "Top 8 Digital Marketing Agencies in Ahmedabad (2026): An Independent Guide",
    description: "Eight digital marketing agencies in Ahmedabad compared by focus, best-fit business and what to ask before hiring. Independent guide, updated October 2026.",
    h1: "Top 8 Digital Marketing Agencies in Ahmedabad (2026)",
    alt: "Top 8 Digital Marketing Agencies in Ahmedabad — independent guide",
  },
  "/blog/digital-marketing-packages-in-ahmedabad": {
    title: "Digital Marketing Packages Ahmedabad: ₹15K vs ₹50K vs ₹1L+",
    description: "Compare digital marketing packages in Ahmedabad from ₹15K to ₹1L+, including SEO, ad spend, deliverables, pricing, and how to choose the right tier.",
    alt: "Digital marketing packages in Ahmedabad — ₹15K, ₹50K and ₹1L+",
  },
  "/blog/google-ads-vs-meta-ads-ahmedabad": {
    title: "Google Ads vs Meta Ads for Ahmedabad Businesses",
    description: "A practical comparison of Google Ads and Meta Ads for Ahmedabad businesses deciding where to spend their first advertising rupee.",
    alt: "Google Ads vs Meta Ads for Ahmedabad businesses",
  },
  "/blog/seo-for-real-estate-businesses-in-ahmedabad": {
    title: "SEO for Real Estate Businesses in Ahmedabad: Practical Guide",
    description: "Practical SEO guide for Ahmedabad real estate businesses covering local keywords, project pages, Google Business Profile, technical SEO and content.",
    alt: "SEO for real estate businesses in Ahmedabad — practical guide",
  },
  "/blog/how-to-read-google-analytics-search-console-without-an-agency": {
    title: "How to Read Google Analytics and Search Console Yourself",
    description: "A practical guide to reading Google Analytics 4 and Search Console yourself, with the key numbers business owners should understand.",
    h1: "How to Read Google Analytics and Search Console Yourself",
    alt: "How to read Google Analytics and Search Console without an agency",
  },
  "/blog/smart-objectives-competitive-benchmarking": {
    title: "Benchmarking Marketing KPIs: What the Research Says",
    description: "Research-led guide to benchmarking marketing KPIs against competitors, including benchmark selection, capability benchmarking and target setting.",
    h1: "What Research Says About Benchmarking KPIs Against Competitors",
    alt: "Research on benchmarking KPIs against competitors",
  },
  "/blog/first-year-startup-marketing-budget": {
    title: "First-Year Startup Marketing Budget: How Much to Spend",
    description: "First-year startup marketing budget guide covering foundation costs, testing spend, scaling, customer value, runway and when to hire outside help.",
    alt: "First-year startup marketing budget guide",
  },
  "/blog/google-ads-optimization-moves-experts": {
    title: "10 Google Ads Optimization Moves Most Accounts Miss",
    description: "Ten practical Google Ads optimization moves to reduce wasted spend, improve relevance, and find missed opportunities in active campaigns.",
    h1: "10 Google Ads Optimization Moves Most Accounts Miss",
    alt: "10 Google Ads Optimization Moves Every Expert Makes — practical account audit guide",
  },
  "/blog/business-not-showing-google-maps-ahmedabad": {
    title: "Business Not Showing on Google Maps in Ahmedabad? 7 Fixes",
    description: "Troubleshoot an Ahmedabad business missing from Google Maps: verification, NAP, categories, reviews, service areas, duplicates, and suspensions.",
    h1: "Business Not Showing on Google Maps in Ahmedabad? 7 Fixes",
    alt: "Business not showing on Google Maps in Ahmedabad — local SEO troubleshooting guide",
  },
  "/blog/can-ai-content-rank-on-google": {
    title: "Can AI Content Rank on Google? Honest Answer for 2026",
    description: "Can AI content rank on Google? A practical look at Google's guidance, ranking evidence, common AI-content failures, and useful AI-assisted publishing.",
    h1: "Can AI Content Rank on Google? A Consultant's Honest Answer for 2026",
    alt: "Share of AI-generated content in Google's top 20 search results, 2019 to 2025",
  },
  "/blog/what-is-competitive-benchmarking-beginners-guide": {
    title: "What Is Competitive Benchmarking? A Beginner's Guide",
    description: "What is competitive benchmarking? Learn how to compare competitors, choose useful KPIs, run a benchmarking analysis, and avoid common mistakes.",
    h1: "What Is Competitive Benchmarking? A Beginner's Guide",
  },
  "/blog/seo-strategy-2027": {
    title: "SEO Strategy 2027: 5 Shifts That Will Matter Most",
    description: "Five SEO shifts for 2027: human-first content, bottom-of-funnel intent, original data, and what they mean for Indian businesses.",
    h1: "The 5 SEO Shifts That Will Matter Most in 2027 (And What They Mean for Indian Businesses)",
    alt: "The 5 SEO Shifts That Will Matter Most in 2027 — practical SEO strategy guide for Indian businesses",
  },
  "/blog/chatgpt-ads-india-spend-money": {
    title: "ChatGPT Ads in India: Should You Actually Spend?",
    description: "ChatGPT Ads are available in India. See what early performance data shows, who might test the channel, and how paid placement differs from organic AI visibility.",
    h1: "ChatGPT Ads in India: Should You Actually Spend?",
    alt: "ChatGPT Ads in India — evaluating paid AI advertising, budget, audience and performance",
  },
  "/blog/google-ads-quality-score-explained": {
    title: "Google Ads Quality Score: How to Improve It",
    description: "Google Ads Quality Score explained in plain English: what the 1–10 score means, the three components behind it, what improves it, and what does not.",
    h1: "Google Ads Quality Score: How to Improve It",
    alt: "Google Ads Quality Score explained with Expected CTR, Ad Relevance and Landing Page Experience",
  },
  "/blog/google-business-profile-photos-posts-ranking": {
    title: "Do Google Business Profile Photos and Posts Actually Help You Rank?",
    description: "Do Google Business Profile photos and posts improve local rankings? See Google's stated ranking factors, the limits of independent testing, and what to prioritise instead.",
    h1: "Do Google Business Profile Photos and Posts Actually Help You Rank?",
    alt: "Do Google Business Profile photos and posts help rankings? Evidence-led local SEO guide",
  },
  "/blog/google-ads-doctors-clinics-ahmedabad": {
    title: "Google Ads for Doctors and Clinics in Ahmedabad: What's Allowed and What Works",
    description: "How doctors and clinics in Ahmedabad can run Google Ads within medical advertising rules and Google's healthcare policy, with keyword, landing page, tracking and budget guidance.",
    h1: "Google Ads for Doctors and Clinics in Ahmedabad: What's Allowed and What Works",
    alt: "Google Ads for doctors and clinics in Ahmedabad — policy-aware healthcare PPC and appointment enquiries",
  },
  "/blog/get-mentioned-chatgpt-ai-search": {
    title: "How to Get Your Business Mentioned in ChatGPT and AI Search Results",
    description: "A practical guide to AI search visibility: how ChatGPT, Gemini and Perplexity may surface businesses, what can influence visibility, and what no one can guarantee.",
    h1: "How to Get Your Business Mentioned in ChatGPT and AI Search Results",
    alt: "How to get mentioned in ChatGPT and AI search — credibility, consistent business information and useful citations",
  },
  "/blog/instagram-marketing-ahmedabad": {
    title: "Instagram Marketing for Ahmedabad Businesses: What Actually Works",
    description: "An honest guide to Instagram marketing for businesses in Ahmedabad: who it suits, what to post, the WhatsApp conversion path, and when to skip it.",
    h1: "Instagram Marketing for Ahmedabad Businesses: What Actually Works",
    alt: "Instagram marketing for Ahmedabad businesses — local content, Reels and WhatsApp enquiries",
  },
  "/blog/google-ads-cost-ahmedabad": {
    title: "Google Ads Cost in Ahmedabad: What Local Businesses Actually Pay",
    description: "What Google Ads really costs for Ahmedabad businesses: indicative cost per click by industry, practical budgets, management fees and seasonal competition.",
    h1: "Google Ads Cost in Ahmedabad: What Local Businesses Actually Pay",
    alt: "Google Ads cost in Ahmedabad — indicative cost per click by industry, budgets and management fees",
  },
  "/blog/how-to-increase-google-reviews": {
    title: "How to Increase Google Reviews (Without Breaking Google's Rules)",
    description: "Learn how to increase Google reviews for an Indian business with WhatsApp, QR codes and a consistent process—without incentives, fake reviews or review gating.",
    h1: "How to Increase Google Reviews (Without Breaking Google's Rules)",
    alt: "How to increase Google reviews without breaking Google's rules — WhatsApp requests, QR codes and genuine customer feedback",
  },
  "/blog/track-whatsapp-enquiries-ga4": {
    title: "Track WhatsApp Enquiries in GA4: Step-by-Step Guide",
    description: "Learn how to track WhatsApp link clicks in GA4 with and without Google Tag Manager, mark them as key events, import them into Google Ads, and understand what clicks cannot prove.",
    h1: "How to Track WhatsApp Enquiries as Conversions in GA4",
    alt: "How to Track WhatsApp Enquiries as Conversions in GA4 — website click, GA4 key event and campaign insights",
  },
  "/blog/local-seo-checklist-ahmedabad": {
    title: "Local SEO Checklist for Ahmedabad Businesses",
    description: "Use this practical local SEO checklist for Ahmedabad businesses to improve Google Business Profile, reviews, NAP consistency, website, local content and links.",
    h1: "Local SEO Checklist for Ahmedabad Businesses",
    alt: "Local SEO Checklist for Ahmedabad Businesses — Google Business Profile, reviews, website and local search",
  },
  "/blog/how-long-does-seo-take": {
    title: "How Long Does SEO Take? Google SEO Timeline",
    description: "Google shared internal data on how long crawling, indexing and ranking changes take. Here's what those numbers mean for a business owner waiting on SEO results.",
    h1: "How Long Does SEO Actually Take? Google Just Published Its Own Numbers",
    alt: "How long does SEO take? Google's indicative timelines for crawling, indexing and serving",
  },
  "/blog/digital-marketing-for-ca-firms-ahmedabad": {
    title: "Digital Marketing for CA Firms in Ahmedabad | ICAI 2026",
    description: "Practical digital marketing guide for CA firms in Ahmedabad under ICAI's 2026 ethics rules: what's permitted, what's restricted, and what works.",
    h1: "Digital Marketing for CA Firms in Ahmedabad: What ICAI Actually Allows",
    alt: "Digital Marketing for CA Firms in Ahmedabad — ICAI rules and practical marketing guide",
  },
  "/blog/why-is-google-ads-cpc-high": {
    title: "Why Is My Google Ads CPC So High? 8 Causes & Fixes",
    description: "Why is Google Ads CPC high? Check Quality Score, match types, auction competition, landing pages, bidding, competitors, and conversion tracking.",
    h1: "Why Is My Google Ads CPC So High? 8 Causes & Fixes",
    alt: "Why Is My Google Ads Cost Per Click So High? Eight causes and fixes for high CPC",
  },
};

const postsSource = await fs.readFile(path.join(root, "src/data/blogPosts.ts"), "utf8");
const missingRoutes = [...postsSource.matchAll(/^\s+slug: "([^"]+)"/gm)].map((m) => `/blog/${m[1]}`).filter((route) => !routes.includes(route));
if (missingRoutes.length) throw new Error(`Add these posts to the prerender routes: ${missingRoutes.join(", ")}`);

await build({
  build: { ssr: "src/entry-server.tsx", outDir: serverDir, emptyOutDir: true },
});

const serverEntry = path.join(serverDir, "entry-server.js");
const { render } = await import(pathToFileURL(serverEntry).href);
const templatePath = path.join(distDir, "index.html");
let template = await fs.readFile(templatePath, "utf8");

function cleanTemplate(source) {
  return source
    .replace(/\s*<title\b[^>]*>[\s\S]*?<\/title>/i, "")
    .replace(/\s*<meta\s+name=["']description["'][^>]*>/i, "")
    .replace(/\s*<meta\s+name=["']author["'][^>]*>/i, "")
    .replace(/\s*<meta\s+name=["']robots["'][^>]*>/i, "")
    .replace(/\s*<script\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/gi, "")
    .replace(/<div id=["']root["']><\/div>/i, "<!--__PRERENDERED_ROOT__-->");
}

function helmetToHead(helmet) {
  return [helmet?.base?.toString?.() || "", helmet?.title?.toString?.() || "", helmet?.meta?.toString?.() || "", helmet?.link?.toString?.() || "", helmet?.style?.toString?.() || "", helmet?.script?.toString?.() || "", helmet?.noscript?.toString?.() || ""].filter(Boolean).join("\n");
}

function addImageDimensions(page) {
  return page.replace(/<img\b([^>]*?)>/gi, (match, attrs) => {
    if (/\bwidth\s*=|\bheight\s*=/i.test(attrs)) return match;
    const src = (attrs.match(/\bsrc=["']([^"']+)["']/i) || [])[1] || "";
    const className = (attrs.match(/\bclass=["']([^"']+)["']/i) || [])[1] || "";
    let dimensions = null;
    if (/blog-top-8|digital-marketing-packages|google-ads-vs-meta-ads|seo-real-estate|google-analytics-search-console|smart-objectives-competitive-benchmarking|first-year-startup-marketing-budget|google-ads-optimization-moves-experts|google-ads-optimization-workflow|business-not-showing-google-maps-ahmedabad|business-not-showing-google-maps-workflow|ai-content-google-rankings-chart|competitive-benchmarking-beginners-guide|competitive-benchmarking-framework|competitive-benchmarking-scorecard|seo-strategy-2027-cover|google-ads-high-cpc-cover|google-ads-cpc-diagnosis|digital-marketing-ca-firms-ahmedabad|ca-firm-digital-marketing-pull-vs-push|how-long-does-seo-take|local-seo-checklist-ahmedabad|how-to-increase-google-reviews|google-reviews-process-infographic|google-ads-cost-ahmedabad|google-ads-cost-ahmedabad-industry-chart|instagram-marketing-ahmedabad|instagram-marketing-ahmedabad-funnel|get-mentioned-chatgpt-ai-search|get-mentioned-chatgpt-ai-search-framework|ai-search-training-vs-retrieval|google-ads-doctors-clinics-ahmedabad-framework/i.test(src)) {
      dimensions = /google-ads-optimization-workflow|business-not-showing-google-maps-workflow|google-ads-cpc-diagnosis|ca-firm-digital-marketing-pull-vs-push|google-reviews-process-infographic|google-ads-cost-ahmedabad-industry-chart|instagram-marketing-ahmedabad-funnel|get-mentioned-chatgpt-ai-search-framework|ai-search-training-vs-retrieval|google-ads-doctors-clinics-ahmedabad-framework/i.test(src) ? [1200, 675] : /ai-content-google-rankings-chart/i.test(src) ? [1600, 900] : [1200, 630];
    } else if (/hitesh-new-profile/i.test(src) && /rounded-full/i.test(className)) {
      dimensions = [96, 96];
    } else if (/hitesh-new-profile/i.test(src)) {
      dimensions = [450, 580];
    }
    if (!dimensions) return match;
    return `<img${attrs} width="${dimensions[0]}" height="${dimensions[1]}">`;
  });
}

function applySeoOverrides(page, route) {
  const override = seoOverrides[route];
  let output = addImageDimensions(page);
  let canonicalMatch = output.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["'][^>]*>/i);
  if (!canonicalMatch) {
    const canonicalUrl = `https://www.hiteshjaganiya.com${route === "/" ? "/" : route}`;
    output = output.replace("</head>", `<link rel="canonical" href="${canonicalUrl}">
</head>`);
    canonicalMatch = [null, canonicalUrl];
  }
  // This site is English (India) only. Keep exactly one self-referencing en-IN
  // alternate and one x-default alternate on every indexable page.
  output = output.replace(/<link\s+rel=["']alternate["'][^>]*hreflang=["'][^"']+["'][^>]*>/gi, "");
  output = output.replace("</head>", `<link rel="alternate" hrefLang="en-IN" href="${canonicalMatch[1]}">
<link rel="alternate" hrefLang="x-default" href="${canonicalMatch[1]}">
</head>`);
  if (!override) return output;
  output = output.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title>${override.title}</title>`);
  output = output.replace(/<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${override.description}">`);
  output = output.replace(/<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${override.title}">`);
  output = output.replace(/<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${override.description}">`);
  output = output.replace(/<meta\s+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${override.title}">`);
  output = output.replace(/<meta\s+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${override.description}">`);
  if (override.h1) output = output.replace(/<h1\b([^>]*)>[\s\S]*?<\/h1>/i, `<h1$1>${override.h1}</h1>`);
  if (override.alt && route === "/blog/top-8-digital-marketing-agencies-in-ahmedabad") {
    // Hitesh asked for this page to stay exactly as it is because it ranks well. Don't change its output.
    output = output.replace(/<img\b([^>]*?)alt=["'][^"']*["']([^>]*)>/gi, `<img$1alt="${override.alt}"$2>`);
  } else if (override.alt) {
    const coverPath = (output.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']https?:\/\/[^/]+(\/[^"']+)["']/i) || [])[1];
    let coverDone = false;
    output = output.replace(/<img\b[^>]*>/gi, (img) => {
      if (coverDone || !coverPath || !img.includes(`src="${coverPath}"`)) return img;
      coverDone = true;
      return img.replace(/\balt=["'][^"']*["']/i, `alt="${override.alt}"`);
    });
  }
  return output;
}

template = cleanTemplate(template);

for (const route of routes) {
  const { html, helmet } = render(route);
  const head = helmetToHead(helmet);
  const page = applySeoOverrides(template.replace("<!--__PRERENDERED_ROOT__-->", `<div id="root">${html}</div>`).replace("</head>", `${head}
</head>`), route);
  const outputDir = path.join(distDir, route.replace(/^\//, ""));
  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(path.join(outputDir, "index.html"), page, "utf8");
  if (route === "/blog/top-8-digital-marketing-agencies-in-ahmedabad") {
    await fs.writeFile(path.join(distDir, "top-8-digital-marketing-agencies-in-ahmedabad.html"), page, "utf8");
    await fs.writeFile(path.join(distDir, "agency-guide-ahmedabad.html"), page, "utf8");
  }
  console.log(`Prerendered ${route}`);
}

// Real 404 page: vercel.json serves this with status 404 for any unknown URL.
const notFound = render("/404");
await fs.writeFile(
  path.join(distDir, "404.html"),
  template.replace("<!--__PRERENDERED_ROOT__-->", `<div id="root">${notFound.html}</div>`).replace("</head>", `${helmetToHead(notFound.helmet)}\n</head>`),
  "utf8",
);
console.log("Prerendered /404.html");

await fs.rm(serverDir, { recursive: true, force: true });
