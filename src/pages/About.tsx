import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Award, BookOpenCheck, Mail, MapPin, Search, Target, Linkedin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/data/blogPosts";
import photo from "@/assets/hitesh-new-profile.png";

const url = `${SITE_URL}/about`;
const title = "About Hitesh Jaganiya | Digital Marketing Consultant";
const description = "Hitesh Jaganiya is a digital marketing consultant in Ahmedabad with 11+ years of experience in SEO and Google Ads. See how he works and how this blog is written.";
const schema = { "@context": "https://schema.org", "@type": "ProfilePage", "@id": `${url}#profile`, url, name: title, inLanguage: "en-IN", mainEntity: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Hitesh Jaganiya", url: `${SITE_URL}/`, jobTitle: "Digital Marketing Consultant", address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" }, sameAs: ["https://www.linkedin.com/in/hiteshjaganiya/", "https://www.instagram.com/jaganiyahitesh/"] } };
const linkClass = "font-semibold text-primary hover:underline";

const About = () => <div className="min-h-screen bg-background"><Helmet>
  <title>{title}</title><meta name="description" content={description} /><meta name="author" content="Hitesh Jaganiya" /><meta name="robots" content="index, follow, max-image-preview:large" /><link rel="canonical" href={url} />
  <meta property="og:type" content="profile" /><meta property="og:site_name" content="Hitesh Jaganiya" /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={url} /><meta name="twitter:card" content="summary" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} />
  <script type="application/ld+json">{JSON.stringify(schema)}</script>
</Helmet><Header /><main className="pt-28 md:pt-36">
  <section className="section-padding pt-0"><div className="container-custom"><div className="mx-auto max-w-5xl">
    <div className="grid items-center gap-10 md:grid-cols-[300px_minmax(0,1fr)] md:gap-14">
      <img src={photo} alt="Hitesh Jaganiya, digital marketing consultant in Ahmedabad" width="450" height="580" className="aspect-[4/5] w-full max-w-[300px] rounded-3xl border border-border bg-secondary object-cover object-top" />
      <div><p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">About</p><h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">Hitesh Jaganiya</h1>
        <p className="mb-4 text-lg leading-relaxed text-muted-foreground">I'm a digital marketing consultant in Ahmedabad with 11+ years of experience in SEO, Google Ads and helping businesses turn online visibility into real enquiries.</p>
        <p className="mb-6 text-lg leading-relaxed text-muted-foreground">I've worked with businesses at very different stages, from founders planning their first marketing budget to established companies that want to grow what already works.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-base text-foreground"><li className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" aria-hidden="true" />Ahmedabad, Gujarat</li><li><a href="mailto:hphitesh941@gmail.com" className="inline-flex items-center gap-2 hover:text-primary"><Mail className="h-4 w-4 text-primary" aria-hidden="true" />Email</a></li><li><a href="https://www.linkedin.com/in/hiteshjaganiya/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary"><Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />LinkedIn</a></li></ul></div>
    </div>
    <div className="mt-16 grid gap-6 md:grid-cols-3">
      <section className="rounded-3xl border border-border bg-card p-7"><Search className="mb-4 h-6 w-6 text-primary" aria-hidden="true" /><h2 className="mb-3 text-xl font-bold text-foreground">What I work on</h2><p className="text-base leading-relaxed text-muted-foreground">SEO, local SEO, Google Ads, Meta Ads, social media and marketing automation. I also work on AI SEO and GEO, so businesses can <Link to="/blog/get-mentioned-chatgpt-ai-search" className={linkClass}>get mentioned in ChatGPT and AI search</Link>.</p></section>
      <section className="rounded-3xl border border-border bg-card p-7"><Target className="mb-4 h-6 w-6 text-primary" aria-hidden="true" /><h2 className="mb-3 text-xl font-bold text-foreground">How I work</h2><p className="text-base leading-relaxed text-muted-foreground">I start with the business, its customers and its goals. Then I run the smallest useful test, check what the data shows, and build on what works.</p></section>
      <section className="rounded-3xl border border-border bg-card p-7"><Award className="mb-4 h-6 w-6 text-primary" aria-hidden="true" /><h2 className="mb-3 text-xl font-bold text-foreground">Certifications and tools</h2><p className="text-base leading-relaxed text-muted-foreground">Certified in Google Ads, Google Analytics, Meta Blueprint, Microsoft Advertising Search and HubSpot Inbound Marketing. I use tools such as HubSpot and SEMrush for strategy and reporting.</p></section>
    </div>
    <section className="mt-16 rounded-3xl border border-primary/20 bg-primary/5 p-7 md:p-10"><BookOpenCheck className="mb-4 h-7 w-7 text-primary" aria-hidden="true" /><h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">About This Blog</h2>
      <div className="space-y-4 text-lg leading-relaxed text-muted-foreground"><p>I publish this blog for business owners who want to understand their marketing before they spend on it. The articles are published under my name, and I'm responsible for what they say.</p>
        <ul className="list-disc space-y-2 pl-6"><li><strong className="text-foreground">Sources:</strong> for platform rules and policies, I link to the official page wherever I can.</li><li><strong className="text-foreground">Client privacy:</strong> I don't name clients or share their private data in articles.</li><li><strong className="text-foreground">Updates:</strong> when an article changes in an important way, I show the updated date.</li><li><strong className="text-foreground">Corrections:</strong> if you find a mistake, <a href="mailto:hphitesh941@gmail.com" className={linkClass}>email me</a> and I'll check it.</li></ul>
        <p>You can <Link to="/blog" className={linkClass}>read the blog</Link> or <Link to="/contact" className={linkClass}>contact me</Link> if you have a question.</p></div></section>
  </div></div></section>
</main><Footer /></div>;

export default About;
