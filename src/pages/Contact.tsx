import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import { SITE_URL } from "@/data/blogPosts";

const url = `${SITE_URL}/contact`;
const title = "Contact Hitesh Jaganiya | Digital Marketing Consultant";
const description = "Contact Hitesh Jaganiya, digital marketing consultant in Ahmedabad, by phone, email or message about SEO, Google Ads, or a correction to an article.";
const schema = { "@context": "https://schema.org", "@type": "ContactPage", "@id": `${url}#contact`, url, name: title, inLanguage: "en-IN", about: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Hitesh Jaganiya", telephone: "+91-9998311492", email: "hphitesh941@gmail.com" } };

const Contact = () => <div className="min-h-screen bg-background"><Helmet>
  <title>{title}</title><meta name="description" content={description} /><meta name="author" content="Hitesh Jaganiya" /><meta name="robots" content="index, follow, max-image-preview:large" /><link rel="canonical" href={url} />
  <meta property="og:type" content="website" /><meta property="og:site_name" content="Hitesh Jaganiya" /><meta property="og:image" content="https://www.hiteshjaganiya.com/hitesh-jaganiya-digital-marketing-consultant.jpg" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content="Hitesh Jaganiya, Digital Marketing Consultant in Ahmedabad" /><meta name="twitter:image" content="https://www.hiteshjaganiya.com/hitesh-jaganiya-digital-marketing-consultant.jpg" /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={url} /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} />
  <script type="application/ld+json">{JSON.stringify(schema)}</script>
</Helmet><Header /><main className="pt-32 md:pt-40">
  <section className="container-custom px-6 pb-14"><p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">Contact</p><h1 className="mb-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">Contact Hitesh Jaganiya</h1><p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">Call, email or send a message. I'm based in Ahmedabad, Gujarat. If you're writing about a mistake in an article, please include the article's link.</p></section>
  <ContactSection />
</main><Footer /></div>;

export default Contact;
