import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { CalendarDays, Clock, User, ArrowLeft, Check, MapPin, Target, Ban, AlarmClock, BarChart3 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthorCard from "@/components/AuthorCard";
import BlogSidebar from "@/components/BlogSidebar";
import BlogBreadcrumbs from "@/components/BlogBreadcrumbs";
import { getPostBySlug, SITE_URL } from "@/data/blogPosts";

const post = getPostBySlug("seo-or-google-ads-first")!;
const url = `${SITE_URL}/blog/${post.slug}`;
const cover = `${SITE_URL}${post.cover}`;
const published = "2026-12-13T09:00:00+05:30";
const modified = "2027-01-01T13:00:00+05:30";

const faqs: [string, string][] = [
  ["Is SEO better than Google Ads for a small business?", "Neither is always better. Ads can bring enquiries quickly but stop when you stop paying. SEO is slower, but you don't pay for each click."],
  ["Can I do SEO and Google Ads together on a small budget?", "Yes, if you keep both narrow. Run ads for one service in one area, and improve the page for that same service. If the budget is too small for both, choose based on how soon you need enquiries."],
  ["How much should a small business spend on Google Ads in India?", "There isn't one right figure. Check the click price for your main searches in Keyword Planner, decide how many enquiries you need, and work backwards using the sum above. Remember to add GST."],
  ["Should a new website start with SEO or Google Ads?", "Usually ads for early enquiries, with SEO started at the same time. If there's no money for ads, start with your Google Business Profile and one strong service page."],
  ["Will my Google ranking drop if I stop Google Ads?", "Stopping ads doesn't lower your unpaid ranking, because Google keeps the two separate. Your total visitors can still fall, because the ad clicks are gone."],
  ["How long did SEO take in this project?", "About 7 to 10 months to reach page one for the main search, in a competitive city. Your time could be shorter or longer."],
  ["Should I stop ads once I reach page one?", "Not straight away. Reduce the budget first, watch total enquiries for a few weeks, and stop only if they hold up."],
];

const person = { "@type": "Person", "@id": SITE_URL + "/#person", name: "Hitesh Jaganiya", url: SITE_URL + "/" };
const articleSchema = { "@context": "https://schema.org", "@type": "BlogPosting", "@id": url + "#article", headline: post.title, description: post.description, image: [cover], url, datePublished: published, dateModified: modified, inLanguage: "en-IN", articleSection: post.category, keywords: post.keywords.join(", "), mainEntityOfPage: { "@type": "WebPage", "@id": url }, author: person, publisher: person };
const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" }, { "@type": "ListItem", position: 2, name: "Blog", item: SITE_URL + "/blog" }, { "@type": "ListItem", position: 3, name: post.title, item: url }] };

const linkClass = "font-semibold text-primary hover:underline";
const Ext = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>;
const B = ({ children }: { children: ReactNode }) => <strong className="text-foreground">{children}</strong>;
const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => <section id={id} className="scroll-mt-28 space-y-5"><h2 className="text-2xl font-bold leading-snug text-foreground md:text-3xl">{title}</h2>{children}</section>;
const Table = ({ head, rows, min = "sm:min-w-[520px]" }: { head: string[]; rows: string[][]; min?: string }) => <div className="overflow-x-auto rounded-2xl border border-border"><table className={`w-full ${min} text-left text-sm leading-relaxed sm:text-base`}><thead className="bg-secondary text-foreground"><tr>{head.map((h, i) => <th key={i} scope="col" className="p-2.5 sm:p-4 font-bold">{h}</th>)}</tr></thead><tbody className="divide-y divide-border">{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i === 0 ? <th key={i} scope="row" className="p-2.5 sm:p-4 font-semibold text-foreground">{c}</th> : <td key={i} className="p-2.5 sm:p-4">{c}</td>)}</tr>)}</tbody></table></div>;

const toc = [["difference", "SEO vs Google Ads"], ["project", "The real project"], ["results", "The results"], ["choose", "Which one to start with"], ["afford", "Can you afford ads?"], ["small-budget", "Small budgets"], ["settings", "Five money-saving settings"], ["diy-seo", "SEO you can do yourself"], ["plan", "Month-by-month plan"], ["stop-ads", "When to stop ads"], ["faqs", "FAQs"]];

const settings: { icon: typeof MapPin; title: string; body: ReactNode }[] = [
  { icon: MapPin, title: "Location", body: <>By default, Google can also show your ads to people who have only <em>shown interest</em> in your area. If you serve local customers, change it to <Ext href="https://support.google.com/google-ads/answer/9376662?hl=en">"Presence: People in or regularly in your targeted locations"</Ext>.</> },
  { icon: Target, title: "Keyword match type", body: <>Keywords are set to <Ext href="https://support.google.com/google-ads/answer/7478529?hl=en">broad match by default</Ext>, which can show your ad on loosely related searches. On a small budget, I'd start with phrase or exact match.</> },
  { icon: Ban, title: "Negative keywords", body: <>Block searches you can't serve. Common ones are "free", "jobs", "course", "salary" and cities you don't cover.</> },
  { icon: AlarmClock, title: "Ad timing", body: <>If enquiries come by phone and nobody answers after 8 pm, don't pay for calls at 10 pm.</> },
  { icon: BarChart3, title: "Conversion tracking", body: <>Count calls, forms and WhatsApp messages from day one. Without this, you're only counting clicks.</> },
];

const TimelineFigure = () => <figure className="rounded-3xl border border-border bg-card p-4 md:p-7">
  <svg viewBox="0 0 760 300" role="img" aria-labelledby="tl-title tl-desc" className="hidden h-auto w-full sm:block">
    <title id="tl-title">How Google Ads and SEO worked together in this project</title>
    <desc id="tl-desc">Google Ads ran from the start while SEO was being built. The main search reached page one after about 7 to 10 months, and the ads were then stopped while SEO continued.</desc>
    <rect x="452" y="42" width="128" height="206" rx="10" fill="hsl(140 20% 94%)" />
    <text x="516" y="28" textAnchor="middle" fontSize="15" fontWeight="700" fill="hsl(150 20% 20%)">Page one reached</text>
    <text x="28" y="76" fontSize="16" fontWeight="700" fill="hsl(150 20% 20%)">Google Ads</text>
    <text x="28" y="98" fontSize="14" fill="hsl(150 10% 40%)">₹7,000 a day</text>
    <rect x="160" y="62" width="418" height="36" rx="6" fill="#4a6fd0" />
    <text x="176" y="85" fontSize="15" fontWeight="600" fill="#fff">Enquiries while SEO was being built</text>
    <text x="592" y="85" fontSize="14" fontWeight="600" fill="hsl(150 20% 20%)">Ads stopped</text>
    <text x="28" y="156" fontSize="16" fontWeight="700" fill="hsl(150 20% 20%)">SEO</text>
    <text x="28" y="178" fontSize="14" fill="hsl(150 10% 40%)">Pages and profile</text>
    <path d="M160 224 L160 210 C300 206 400 190 470 160 C560 126 640 122 730 120 L730 224 Z" fill="#3b9b63" />
    <text x="176" y="196" fontSize="14" fontWeight="600" fill="hsl(150 20% 20%)">Slow start</text>
    <text x="604" y="180" fontSize="15" fontWeight="700" fill="#fff">SEO working</text>
    <line x1="160" y1="248" x2="730" y2="248" stroke="hsl(140 15% 80%)" strokeWidth="2" />
    <text x="160" y="274" fontSize="14" fill="hsl(150 10% 40%)">Start</text>
    <text x="516" y="274" textAnchor="middle" fontSize="14" fontWeight="600" fill="hsl(150 20% 20%)">About month 7 to 10</text>
    <text x="730" y="274" textAnchor="end" fontSize="14" fill="hsl(150 10% 40%)">After</text>
  </svg>
  <ol className="space-y-3 text-base leading-relaxed sm:hidden">
    <li className="rounded-xl bg-secondary/60 p-4"><B>Start:</B> Google Ads at ₹7,000 a day bring enquiries. SEO work begins.</li>
    <li className="rounded-xl bg-secondary/60 p-4"><B>The wait:</B> ads keep running while the pages and profile improve.</li>
    <li className="rounded-xl bg-primary/10 p-4"><B>About month 7 to 10:</B> the main search reaches page one.</li>
    <li className="rounded-xl bg-primary/10 p-4"><B>After:</B> SEO is working, and the ads are stopped.</li>
  </ol>
  <figcaption className="mt-4 text-center text-sm leading-relaxed">How the two channels worked together. This is a simple illustration, not a traffic graph.</figcaption>
</figure>;

const ResultsFigure = () => <figure className="rounded-3xl border border-border bg-card p-5 md:p-7">
  <dl className="grid gap-3 sm:grid-cols-3">
    {[["7–10 months", "to reach page one for the main search"], ["About 12×", "unpaid Google clicks, January to October"], ["Ads stopped", "once SEO was working"]].map(([v, l]) => <div key={v} className="flex flex-col-reverse justify-end rounded-2xl bg-secondary/60 p-5"><dt className="text-base leading-snug">{l}</dt><dd className="mb-1 text-2xl font-bold text-foreground">{v}</dd></div>)}
  </dl>
  <div className="mt-7"><p className="mb-4 font-bold text-foreground">Unpaid Google impressions per month</p>
    <div className="space-y-4 text-base">
      <div title="January: about 85,000 impressions"><div className="mb-1 flex justify-between gap-3"><span>January</span><span className="font-bold text-foreground">About 85,000</span></div><div className="h-5 rounded-r bg-primary" style={{ width: "8.5%" }} /></div>
      <div title="October: more than 10 lakh impressions"><div className="mb-1 flex justify-between gap-3"><span>October</span><span className="font-bold text-foreground">More than 10 lakh</span></div><div className="h-5 w-full rounded-r bg-primary" /></div>
    </div></div>
  <figcaption className="mt-5 text-sm leading-relaxed">Source: the business's Google Search Console.</figcaption>
</figure>;

export default function SeoOrGoogleAdsFirst() {
  return <div className="min-h-screen bg-background"><Helmet>
    <title>{`${post.title} | Hitesh Jaganiya`}</title><meta name="description" content={post.description} /><meta name="keywords" content={post.keywords.join(", ")} /><meta name="author" content="Hitesh Jaganiya" /><meta name="robots" content="index, follow, max-image-preview:large" /><link rel="canonical" href={url} /><link rel="alternate" hrefLang="en-IN" href={url} /><link rel="alternate" hrefLang="x-default" href={url} />
    <meta property="og:type" content="article" /><meta property="og:site_name" content="Hitesh Jaganiya" /><meta property="og:title" content={post.title} /><meta property="og:description" content={post.description} /><meta property="og:url" content={url} /><meta property="og:image" content={cover} /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content={post.coverAlt} /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={post.title} /><meta name="twitter:description" content={post.description} /><meta name="twitter:image" content={cover} /><meta property="article:published_time" content={published} /><meta property="article:modified_time" content={modified} />
    <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
  </Helmet><Header /><main className="pt-28 md:pt-36"><article className="section-padding pt-0"><div className="container-custom"><BlogBreadcrumbs /><div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]"><div className="min-w-0">
    <Link to="/blog" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" />Back to blog</Link>
    <header className="mb-10"><span className="mb-5 inline-block rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">{post.category}</span><h1 className="mb-6 max-w-5xl text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">{post.title}</h1><p className="mb-7 max-w-4xl text-lg leading-relaxed text-muted-foreground md:text-xl">{post.excerpt}</p><div className="mb-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground"><span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" />13 December 2026 (updated 1 January 2027)</span><span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" />{post.readingTime}</span><span className="inline-flex items-center gap-2"><User className="h-4 w-4" />Hitesh Jaganiya</span></div><img src={post.cover} alt={post.coverAlt} width="1200" height="630" fetchPriority="high" className="w-full rounded-3xl border border-border" /></header>
    <div className="max-w-4xl space-y-12 text-[17px] leading-[1.85] text-muted-foreground md:text-lg">
      <div className="space-y-6">
        <p>If you can only pay for one thing right now, should it be SEO or Google Ads?</p>
        <p>I'm Hitesh Jaganiya, a <Link to="/" className={linkClass}>digital marketing consultant in Ahmedabad</Link> with 11+ years of experience. I'll answer this with one real project, a local business we worked with in 2019–2020. Its name and industry stay private, but the numbers are real.</p>
        <aside aria-label="Quick answer" className="rounded-2xl border border-primary/20 bg-primary/5 p-6"><p className="mb-2 font-bold text-foreground">Quick answer</p><p>If you need enquiries soon, start with Google Ads, and start the SEO work in the same month. If you can wait several months, you can start with SEO alone. In this project, ads ran while the SEO was being built. Page one took about 7 to 10 months, and the ads were stopped once SEO was working. This project spent ₹7,000 a day on ads, but the same approach works on a much smaller budget if you keep it to one service and one area.</p></aside>
        <nav aria-label="In this guide" className="rounded-2xl border border-border p-6"><p className="mb-4 font-bold text-foreground">In this guide</p><ul className="flex flex-wrap gap-2.5 text-base leading-snug">{toc.map(([id, label]) => <li key={id}><a href={`#${id}`} className="inline-block rounded-full border border-border bg-secondary/40 px-4 py-2 font-medium text-foreground transition-colors hover:border-primary hover:text-primary">{label}</a></li>)}</ul></nav>
      </div>

      <Section id="difference" title="SEO vs Google Ads: The Difference That Matters">
        <Table head={["", "SEO", "Google Ads"]} rows={[["What you pay for", "The work: pages, content, fixes", "Every click, plus the work of managing it"], ["First enquiries", "Usually takes months", "Can come in the first days"], ["When you stop paying", "Rankings usually fade slowly", "Your ads disappear"], ["What you can control", "Your website, not your position", "Searches, areas, timings and budget"], ["What you learn", "Which pages people find useful", "Which searches bring enquiries"], ["Main risk", "Giving up before it works", "Paying for the wrong clicks"]]} />
        <p>So the real question isn't which one is better. It's how long your business can wait, and what you'll do while you wait. Here is how that worked in practice.</p>
      </Section>

      <Section id="project" title="Where the Business Started">
        <p>The business was in a competitive city market. Older, better-known competitors already held the top results for its main search, which was its service plus the city name.</p>
        <p>It had a common problem: SEO was the right long-term answer, but it was going to take months, and the business needed enquiries before that.</p>
        <p>So we didn't pick one. We gave each channel a different job.</p>
        <TimelineFigure />
      </Section>

      <Section id="step-ads" title="Step 1: Google Ads Covered the Waiting Period">
        <p>We ran Google Ads at <B>₹7,000 a day</B>, which is about ₹2.1 lakh a month.</p>
        <p>If you set a daily budget yourself, don't panic when one day costs more. Google can <Ext href="https://support.google.com/google-ads/answer/1704443?hl=en">spend up to twice your daily budget on a single day</Ext>, but over the month it won't charge more than 30.4 times the daily amount for most campaigns.</p>
        <p>The budget went to a small group of searches from people already looking for the business's services in its city. We didn't spread it over dozens of loosely related keywords.</p>
        <p>That is a serious budget, and most businesses don't need it. The part worth copying is the focus: fewer searches, chosen because the person is ready to enquire. I've covered smaller budgets, and no ad budget at all, further down.</p>
      </Section>

      <Section id="step-seo" title="Step 2: SEO Was Built at the Same Time">
        <p>While the ads ran, we worked on the website and the local listing:</p>
        <div className="grid gap-4 sm:grid-cols-2">{[["One page per service", "Each main service got its own page instead of sharing one general page."], ["On-page work and meta tags", "Titles, descriptions and headings were matched to what people actually search."], ["Better content", "Each page answered questions about that one service."], ["Google Business Profile", "We improved the profile for local searches."]].map(([t, d]) => <div key={t} className="rounded-2xl border border-border bg-card p-5"><h3 className="mb-1.5 font-bold text-foreground">{t}</h3><p className="text-base leading-relaxed">{d}</p></div>)}</div>
        <p>If you're planning something similar, start with the searches. I've explained a free way to do that in <Link to="/blog/keyword-research-local-business-free-tools" className={linkClass}>keyword research for a local business</Link>.</p>
      </Section>

      <Section id="results" title="What Happened">
        <ResultsFigure />
        <p>An impression means the site appeared in someone's search results, and a click means they visited the site.</p>
        <p>Your own timeline will depend on your city, your competitors and the condition of your website today.</p>
      </Section>

      <Section id="ads-help-seo" title="Did the Ads Help the SEO?">
        <p>Not directly. Google says <Ext href="https://support.google.com/google-ads/answer/3097241?hl=en">paid search has no impact on organic ranking</Ext>, and its advice on hiring an SEO <Ext href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo">says the same</Ext>. If anyone tells you that running ads will lift your rankings, that's wrong.</p>
        <p>What ads can give you is information. Google's <Ext href="https://support.google.com/google-ads/answer/2472708?hl=en">search terms report</Ext> shows the real searches that triggered your ads. Use it like this:</p>
        <ol className="list-decimal space-y-2 pl-6"><li>Look at the searches that led to calls, forms or WhatsApp messages, not only clicks.</li><li>Check whether your website has a page that properly answers each one.</li><li>If it doesn't, that's the next SEO page to build.</li><li>If a search brings clicks but never an enquiry, don't spend months trying to rank for it.</li></ol>
      </Section>

      <Section id="choose" title="Which One Should You Start With?">
        <p>This is how I'd decide:</p>
        <Table head={["Your situation", "Start with"]} min="sm:min-w-[440px]" rows={[["You need enquiries this month", "Google Ads, with SEO basics alongside"], ["New website and strong competitors", "Google Ads, with SEO started the same month"], ["You already have steady work and can wait", "SEO"], ["Nobody searches for what you sell yet", "Neither. Build demand first, for example on social media"], ["Your website is slow, unclear or has no easy way to contact you", "Fix the website first"], ["You can't tell which enquiries came from where", "Set up tracking first"]]} />
        <p>The last two come up before any SEO or ads decision, because both channels send people to the same website. If most of your enquiries come on WhatsApp, here is <Link to="/blog/track-whatsapp-enquiries-ga4" className={linkClass}>how to track WhatsApp enquiries in GA4</Link>.</p>
      </Section>

      <Section id="afford" title="Can You Afford Google Ads? Do This Sum First">
        <p>You need three numbers: your profit from one customer, how many enquiries become customers, and what an enquiry costs you.</p>
        <div className="rounded-3xl border border-border bg-card p-5 md:p-7"><p className="mb-4 text-base"><B>Example.</B> These are made-up numbers to show the method, not results.</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-secondary/60 p-5"><p className="text-base font-semibold text-foreground">The most you can pay</p><p className="my-1 text-3xl font-bold text-foreground">₹3,000</p><p className="text-base leading-relaxed">per enquiry. You earn ₹15,000 profit from one customer, and one in five enquiries becomes a customer.</p></div>
            <div className="rounded-2xl bg-primary/10 p-5"><p className="text-base font-semibold text-foreground">What you actually pay</p><p className="my-1 text-3xl font-bold text-foreground">₹800</p><p className="text-base leading-relaxed">per enquiry. A click costs ₹40, and 5 out of 100 visitors enquire.</p></div>
          </div></div>
        <p>In this example, ads make sense. Now change one number. If only 1 out of 100 visitors enquires, the same enquiry costs ₹4,000 and you lose money on every customer.</p>
        <p>Nothing changed in the ads there. The website did. That's why a weak page should be fixed before you increase the budget. Google Keyword Planner can show you the expected click prices for your own searches.</p>
        <p>Use profit here, not the sale amount. A ₹50,000 sale with ₹8,000 profit can't support the same ad cost as one with ₹25,000 profit.</p>
      </Section>

      <Section id="small-budget" title="What a Smaller Ad Budget Can Really Buy">
        <p>₹7,000 a day is out of reach for most small businesses. So before you spend, work out how many visitors your own budget can bring.</p>
        <p>The table below is simple maths, not a promise. It shows roughly how many clicks a month each budget buys at three different click prices:</p>
        <Table min="sm:min-w-[600px]" head={["Daily budget", "Per month", "Clicks at ₹20", "Clicks at ₹40", "Clicks at ₹100"]} rows={[["₹300", "About ₹9,100", "456", "228", "91"], ["₹500", "About ₹15,200", "760", "380", "152"], ["₹1,000", "About ₹30,400", "1,520", "760", "304"], ["₹2,000", "About ₹60,800", "3,040", "1,520", "608"]]} />
        <p>Now apply your enquiry rate. If 5 out of 100 visitors enquire, ₹500 a day at ₹40 per click gives about 19 enquiries a month. At ₹100 per click, the same budget gives about 7 or 8.</p>
        <p>Two things to remember:</p>
        <ul className="list-disc space-y-3 pl-6"><li><B>GST is extra.</B> Google <Ext href="https://support.google.com/google-ads/answer/2375370?hl=en">charges GST on ad spend in India</Ext>. At 18%, a ₹15,200 month becomes about ₹17,900. If your business is GST registered, add your GSTIN to your billing details and ask your CA about claiming it.</li><li><B>Few clicks means slow learning.</B> With 91 clicks a month, you can't judge ten keywords. You can judge one or two.</li></ul>
      </Section>

      <Section id="budget-plans" title="How I'd Plan It at Each Budget">
        <p>These are starting points, not fixed rules.</p>
        <div className="grid gap-5">
          <div className="rounded-3xl border border-primary/25 bg-primary/5 p-6 md:p-7"><h3 className="mb-3 text-xl font-bold text-foreground">No money for ads yet</h3><p className="mb-3">Put your time into free work first:</p><ul className="list-disc space-y-2 pl-6"><li>Complete your Google Business Profile. Google says local results depend mainly on <Ext href="https://support.google.com/business/answer/7091?hl=en">relevance, distance and popularity</Ext>, and that complete, accurate information helps you show up.</li><li>Ask every happy customer for an honest review, and reply to each one.</li><li>Build one strong page for your best service before building ten weak ones.</li><li>Connect Search Console now, so your data starts collecting.</li></ul></div>
          <div className="rounded-3xl border border-border bg-card p-6 md:p-7"><h3 className="mb-3 text-xl font-bold text-foreground">Around ₹300 to ₹500 a day</h3><p>Advertise <B>one service in one area</B>. Use only a handful of searches where the person clearly wants to buy or book. Skip general searches such as "what is" or "how to", because those belong in your SEO content.</p><p className="mt-3">If clicks in your category cost ₹100 or more, this budget may bring only three to five visitors a day. In that case, I'd run ads for your most profitable service only, or save the money and work on SEO and your Business Profile first.</p></div>
          <div className="rounded-3xl border border-border bg-card p-6 md:p-7"><h3 className="mb-3 text-xl font-bold text-foreground">Around ₹1,000 to ₹2,000 a day</h3><p>You can test two or three services, with a separate ad group and page for each. Give them a few weeks, then move money away from the one that brings the weakest enquiries. Keep building SEO pages for the services that do well.</p></div>
          <div className="rounded-3xl border border-border bg-card p-6 md:p-7"><h3 className="mb-3 text-xl font-bold text-foreground">Above that</h3><p>Now you can cover more services or areas, but only add one when the earlier ones pay for themselves. A bigger budget on a weak page just loses money faster.</p></div>
        </div>
      </Section>

      <Section id="settings" title="Five Settings That Stop a Small Budget from Leaking">
        <p>A big budget can survive some waste. A ₹500 budget can't. Check these before your first ad runs:</p>
        <ol className="space-y-4">{settings.map(({ icon: Icon, title, body }, i) => <li key={title} className="flex gap-4 rounded-2xl border border-border bg-card p-5"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span><div><h3 className="mb-1 font-bold text-foreground">{i + 1}. {title}</h3><p className="text-base leading-relaxed">{body}</p></div></li>)}</ol>
        <p>After that, check your search terms once a week. Ten minutes is enough on a small account.</p>
      </Section>

      <Section id="diy-seo" title="SEO Work You Can Do Yourself">
        <p>You don't need a large SEO budget to begin. Start with the page for your main service and check that it has:</p>
        <ul className="grid gap-3 rounded-3xl border border-border bg-card p-6 text-base leading-relaxed md:p-7">{["The service and city in the title and main heading, written naturally", "A clear first paragraph that says what you do, where, and for whom", "Your process, so people know what happens after they contact you", "A price, a starting price, or what the price depends on", "Real photos of your work, team or place instead of stock images", "Answers to the questions customers ask you on the phone", "A phone number and WhatsApp button that are easy to find on a mobile"].map((t) => <li key={t} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span>{t}</span></li>)}</ul>
        <p>Then open Search Console once a month. Look for searches where your page appears often but gets few clicks, or sits just below the first page. Improving a page that Google already shows is usually quicker than starting a new one.</p>
      </Section>

      <Section id="plan" title="A Simple Month-by-Month Plan">
        <p>This is a plan you can adapt, based on how we used the two channels in this project. The timing will move with your competition.</p>
        <ol className="space-y-0">{[["Month 1", "Set up tracking, then start with one or two services", "Fix website problems, complete the Business Profile"], ["Months 2–3", "Remove searches that waste money", "Build one proper page per main service"], ["Months 4–6", "Keep the searches that bring enquiries", "Improve pages using what the ads taught you"], ["Months 7–10", "Test a smaller budget where you rank well", "Strengthen the pages closest to page one"], ["After that", "Stop, or keep only what still pays", "Keep pages updated and watch enquiries"]].map(([when, ads, seo]) => <li key={when} className="relative border-l-2 border-primary/25 pb-7 pl-7 last:pb-0"><span aria-hidden="true" className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-4 border-background bg-primary" /><h3 className="mb-3 text-lg font-bold text-foreground">{when}</h3><div className="grid gap-3 text-base leading-relaxed sm:grid-cols-2"><p className="rounded-xl bg-secondary/60 p-4"><span className="block text-sm font-bold text-foreground">Google Ads</span>{ads}</p><p className="rounded-xl bg-primary/10 p-4"><span className="block text-sm font-bold text-foreground">SEO</span>{seo}</p></div></li>)}</ol>
        <p>Check both channels once a month with one question: how many enquiries came from each, and how many became customers? Rankings and clicks are useful, but they don't pay your bills.</p>
        <p>You don't need special software for this. A simple sheet with five columns works: date, name, where they found you, service, and whether they became a customer. If you aren't sure where someone came from, ask them.</p>
      </Section>

      <Section id="stop-ads" title="When Is It Safe to Stop the Ads?">
        <p>Ads stop bringing visitors the day you stop paying, so check these first:</p>
        <ol className="list-decimal space-y-2 pl-6"><li><B>Your main searches have stayed on page one</B> for a few months, not a few days.</li><li><B>Enquiries from unpaid search are steady</B>, not only impressions.</li><li><B>You've tested a smaller budget</B> for a few weeks and total enquiries held up.</li></ol>
        <p>Google Ads also has a free <Ext href="https://support.google.com/google-ads/answer/3097241?hl=en">paid and organic report</Ext> that shows your text ads and unpaid listings for the same searches. You need to link Search Console to your Google Ads account, and it only collects unpaid data from the day you connect it. So link them now, even if you won't need the report until later.</p>
      </Section>

      <Section id="mistakes" title="Mistakes to Avoid">
        <p><B>Switching every two months.</B> Running ads for two months, trying SEO for two months, then going back to ads gives neither enough time. Decide at the start what each one is for. In this project, ads were for enquiries during the wait, and SEO was for the years after it.</p>
        <p><B>Sending every ad to the homepage.</B> Someone searching for one service should land on the page about that service.</p>
        <p><B>Judging SEO like ads.</B> Ads show you something in the first weeks. Early SEO progress looks different: more pages indexed, more impressions, then clicks, then enquiries.</p>
        <p><B>Stopping ads the day you reach page one.</B> One good week isn't a stable ranking. Use the three checks above first.</p>
        <p>If you want to know why the wait is so long, I've covered it in <Link to="/blog/how-long-does-seo-take" className={linkClass}>how long SEO actually takes</Link>.</p>
      </Section>

      <Section id="faqs" title="Frequently Asked Questions">
        <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 md:px-7">{faqs.map(([q, a]) => <div key={q} className="py-5"><h3 className="mb-1.5 font-bold text-foreground">{q}</h3><p className="text-base leading-relaxed">{a}</p></div>)}</div>
      </Section>

      <AuthorCard />
    </div></div><BlogSidebar currentSlug={post.slug} /></div></div></article></main><Footer /></div>;
}
