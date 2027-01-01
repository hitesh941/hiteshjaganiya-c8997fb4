import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Award, Mail, MapPin, Linkedin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/data/blogPosts";
import photo from "@/assets/hitesh-new-profile.png";

const url = `${SITE_URL}/about`;
const title = "About Hitesh Jaganiya | Digital Marketing Consultant";
const description = "Hitesh Jaganiya is a digital marketing consultant in Ahmedabad with 11+ years of experience in SEO, Google Ads, AI SEO and GEO. See what he works on and how.";
const schema = { "@context": "https://schema.org", "@type": "ProfilePage", "@id": `${url}#profile`, url, name: title, inLanguage: "en-IN", mainEntity: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Hitesh Jaganiya", url: `${SITE_URL}/`, jobTitle: "Digital Marketing Consultant", address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" }, sameAs: ["https://www.linkedin.com/in/hiteshjaganiya/", "https://www.instagram.com/jaganiyahitesh/"] } };
const linkClass = "font-semibold text-primary hover:underline";

const About = () => <div className="min-h-screen bg-background"><Helmet>
  <title>{title}</title><meta name="description" content={description} /><meta name="author" content="Hitesh Jaganiya" /><meta name="robots" content="index, follow, max-image-preview:large" /><link rel="canonical" href={url} />
  <meta property="og:type" content="profile" /><meta property="og:site_name" content="Hitesh Jaganiya" /><meta property="og:image" content="https://www.hiteshjaganiya.com/hitesh-jaganiya-digital-marketing-consultant.jpg" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content="Hitesh Jaganiya, Digital Marketing Consultant in Ahmedabad" /><meta name="twitter:image" content="https://www.hiteshjaganiya.com/hitesh-jaganiya-digital-marketing-consultant.jpg" /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={url} /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} />
  <script type="application/ld+json">{JSON.stringify(schema)}</script>
</Helmet><Header /><main className="pt-28 md:pt-36">
  <section className="section-padding pt-0"><div className="container-custom"><div className="mx-auto max-w-5xl">
    <div className="grid items-center gap-10 md:grid-cols-[300px_minmax(0,1fr)] md:gap-14">
      <img src={photo} alt="Hitesh Jaganiya, digital marketing consultant in Ahmedabad" width="450" height="580" className="aspect-[4/5] w-full max-w-[300px] rounded-3xl border border-border bg-secondary object-cover object-top" />
      <div><p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">About</p><h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">Hitesh Jaganiya</h1>
        <p className="mb-4 text-lg leading-relaxed text-muted-foreground">I'm a <Link to="/" className={linkClass}>digital marketing consultant in Ahmedabad</Link> with 11+ years of experience in SEO, Google Ads and helping businesses turn online visibility into real enquiries.</p>
        <p className="mb-6 text-lg leading-relaxed text-muted-foreground">I've worked with businesses at very different stages, from founders planning their first marketing budget to established companies that want to grow what already works.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-base text-foreground"><li className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" aria-hidden="true" />Ahmedabad, Gujarat</li><li><a href="mailto:hphitesh941@gmail.com" className="inline-flex items-center gap-2 hover:text-primary"><Mail className="h-4 w-4 text-primary" aria-hidden="true" />Email</a></li><li><a href="https://www.linkedin.com/in/hiteshjaganiya/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary"><Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />LinkedIn</a></li></ul></div>
    </div>
    <dl className="mt-14 grid gap-8 border-y border-border py-8 sm:grid-cols-3">
      {[["11+", "years in digital marketing"], ["500+", "client campaigns managed"], ["₹2 crore+", "total ad spend managed"]].map(([value, label]) => <div key={label}><dt className="text-base text-muted-foreground">{label}</dt><dd className="mt-1 text-4xl font-bold tracking-tight text-foreground">{value}</dd></div>)}
    </dl>

    <div className="mt-4 grid gap-y-4 md:mt-14 md:grid-cols-[220px_minmax(0,1fr)] md:gap-x-14 md:gap-y-12">
      <h2 className="mt-8 text-2xl font-bold text-foreground md:mt-0">What I work on</h2>
      <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
        <p>Most of my work is in three areas: <Link to="/seo-consultant-ahmedabad" className={linkClass}>SEO</Link>, <Link to="/google-ads-consultant-ahmedabad" className={linkClass}>Google Ads</Link>, and <Link to="/ai-seo-geo-consultant-ahmedabad" className={linkClass}>AI SEO and GEO</Link>, which helps businesses get found in ChatGPT and Google's AI answers.</p>
        <p>I also work on Meta Ads, social media and marketing automation when they fit the business. I've worked with apparel, e-commerce, FMCG, real estate and local service businesses.</p>
      </div>

      <h2 className="mt-8 text-2xl font-bold text-foreground md:mt-0">Running a site of my own</h2>
      <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
        <p>In 2020 I launched a Bollywood entertainment news website and used browser push notifications to bring readers back. I still apply what I learned there to client work: a second visit matters as much as the first.</p>
      </div>

      <h2 className="mt-8 text-2xl font-bold text-foreground md:mt-0">How I work</h2>
      <ol className="list-decimal space-y-3 pl-6 text-lg leading-relaxed text-muted-foreground marker:font-semibold marker:text-primary">
        <li>I start with the business, its customers and its goals, before any talk of channels.</li>
        <li>I check where enquiries come from today and what isn't being tracked.</li>
        <li>I run the smallest useful test, so we know which change caused the result.</li>
        <li>What works gets more time and budget. What doesn't is stopped.</li>
      </ol>

      <h2 className="mt-8 text-2xl font-bold text-foreground md:mt-0">What I won't promise</h2>
      <p className="text-lg leading-relaxed text-muted-foreground">Guaranteed rankings, results in thirty days, or a number I can't defend. You'll get a plan you understand, reports you can read yourself, and a straight answer when something isn't working.</p>

      <h2 className="mt-8 text-2xl font-bold text-foreground md:mt-0">Certifications and tools</h2>
      <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
        <div className="grid max-w-lg grid-cols-2 gap-6">{[["/google-ads-search-certified-badge.png", "Google Ads Search"], ["/microsoft-advertising-search-certification-badge.png", "Microsoft Advertising Search"]].map(([src, name]) => <figure key={src}><img src={src} alt={`${name} certification badge`} width="320" height="320" className="h-28 w-28 object-contain md:h-36 md:w-36" /><figcaption className="mt-3 text-base font-semibold text-foreground">{name}</figcaption></figure>)}</div>
        <ul className="grid gap-y-2">{["Google Analytics", "Meta Blueprint", "HubSpot Inbound Marketing"].map((c) => <li key={c} className="flex items-center gap-3 text-foreground"><Award className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />{c}</li>)}</ul>
        <p>I use tools such as HubSpot and SEMrush for strategy and reporting.</p>
      </div>

      <h2 className="mt-8 text-2xl font-bold text-foreground md:mt-0">What I write about</h2>
      <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
        <p>I write practical guides so business owners can check things themselves before paying anyone. These are good places to start:</p>
        <ul className="list-disc space-y-2 pl-6 marker:text-primary">
          <li><Link to="/blog/seo-or-google-ads-first" className={linkClass}>SEO or Google Ads first?</Link> One real project with its budget and timeline.</li>
          <li><Link to="/blog/local-seo-checklist-ahmedabad" className={linkClass}>Local SEO checklist for Ahmedabad businesses</Link></li>
          <li><Link to="/blog/daily-whatsapp-lead-report-n8n" className={linkClass}>Get a daily WhatsApp lead report using n8n</Link></li>
        </ul>
      </div>
    </div>
  </div></div></section>
</main><Footer /></div>;

export default About;
