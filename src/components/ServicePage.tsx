import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/data/blogPosts";
import photo from "@/assets/hitesh-new-profile.png";

const shareImage = `${SITE_URL}/hitesh-jaganiya-digital-marketing-consultant.jpg`;
const linkClass = "font-semibold text-primary hover:underline";

export const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>
);
export const In = ({ to, children }: { to: string; children: ReactNode }) => <Link to={to} className={linkClass}>{children}</Link>;

export const Section = ({ title, intro, tint, children }: { title: string; intro?: ReactNode; tint?: boolean; children: ReactNode }) => (
  <section className={`py-14 md:py-20 ${tint ? "border-y border-border/60 bg-secondary/40" : ""}`}>
    <div className="container-custom px-6"><div className="mx-auto max-w-5xl">
      <h2 className="max-w-3xl text-3xl font-bold leading-tight text-foreground text-balance md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
      <div className="mt-9">{children}</div>
    </div></div>
  </section>
);

export const WorkList = ({ items }: { items: { title: string; body: ReactNode }[] }) => (
  <div className="grid gap-x-12 md:grid-cols-2">
    {items.map((item) => (
      <div key={item.title} className="border-t border-border py-6">
        <h3 className="mb-2 text-xl font-semibold text-foreground">{item.title}</h3>
        <p className="leading-relaxed text-muted-foreground">{item.body}</p>
      </div>
    ))}
  </div>
);

export const DataTable = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="overflow-hidden rounded-2xl border border-border bg-background">
    <table className="block w-full border-collapse text-left md:table">
      <thead className="hidden bg-secondary/60 md:table-header-group"><tr>{head.map((h) => <th key={h} scope="col" className="p-5 font-semibold text-foreground">{h}</th>)}</tr></thead>
      <tbody className="block md:table-row-group">{rows.map((row, r) => (
        <tr key={r} className="block border-t border-border align-top first:border-t-0 md:table-row md:first:border-t">
          {row.map((cell, c) => c === 0
            ? <th key={c} scope="row" className="block bg-secondary/60 px-5 py-3 font-semibold text-foreground md:table-cell md:w-[28%] md:bg-transparent md:p-5">{cell}</th>
            : <td key={c} data-label={head[c]} className="block px-5 py-3 leading-relaxed text-muted-foreground before:block before:text-sm before:font-semibold before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-5 md:before:hidden">{cell}</td>)}
        </tr>))}</tbody>
    </table>
  </div>
);

export const FitLists = ({ yes, no }: { yes: string[]; no: string[] }) => (
  <div className="grid gap-10 md:grid-cols-2">
    {([["Good fit", yes, Check, "text-primary"], ["Not the right time", no, X, "text-muted-foreground"]] as const).map(([label, list, Icon, color]) => (
      <div key={label}><h3 className="mb-4 text-xl font-semibold text-foreground">{label}</h3>
        <ul className="space-y-3">{list.map((text) => <li key={text} className="flex gap-3 leading-relaxed text-muted-foreground"><Icon className={`mt-1 h-5 w-5 shrink-0 ${color}`} aria-hidden="true" />{text}</li>)}</ul></div>
    ))}
  </div>
);

type Props = { slug: string; title: string; description: string; h1: string; serviceType: string; intro: ReactNode; faqs: [string, string][]; guides: [string, string][]; video?: { id: string; title: string; description: string; uploadDate: string }; children: ReactNode };

const ServicePage = ({ slug, title, description, h1, serviceType, intro, faqs, guides, video, children }: Props) => {
  const url = `${SITE_URL}/${slug}`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Service", "@id": `${url}#service`, name: h1, serviceType, description, url, areaServed: { "@type": "City", name: "Ahmedabad" }, provider: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Hitesh Jaganiya", url: `${SITE_URL}/`, jobTitle: "Digital Marketing Consultant" } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: h1, item: url }] },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ...(video ? [{ "@type": "VideoObject", "@id": `${url}#video`, name: video.title, description: video.description, thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/oardefault.jpg`, uploadDate: video.uploadDate, embedUrl: `https://www.youtube.com/embed/${video.id}`, creator: { "@id": `${SITE_URL}/#person` } }] : []),
  ] };
  return (
    <div className="min-h-screen bg-background"><Helmet>
      <title>{title}</title><meta name="description" content={description} /><meta name="author" content="Hitesh Jaganiya" /><meta name="robots" content="index, follow, max-image-preview:large" /><link rel="canonical" href={url} />
      <meta property="og:type" content="website" /><meta property="og:site_name" content="Hitesh Jaganiya" /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={url} /><meta property="og:image" content={shareImage} /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content="Hitesh Jaganiya, Digital Marketing Consultant in Ahmedabad" />
      <meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} /><meta name="twitter:image" content={shareImage} />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet><Header /><main className="pt-28 md:pt-32">
      <section className="pb-14 md:pb-16"><div className="container-custom px-6"><div className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground"><Link to="/" className="hover:text-primary">Home</Link><span className="mx-2">/</span><span aria-current="page">{h1}</span></nav>
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_240px] md:gap-16">
          <div><h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-5xl lg:text-6xl">{h1}</h1>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">{intro}</div>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5">Contact Hitesh<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>
          <figure className="order-first md:order-none"><img src={photo} alt={`Hitesh Jaganiya, ${serviceType} consultant in Ahmedabad`} width="450" height="580" className="aspect-[4/5] w-40 rounded-3xl border border-border bg-secondary object-cover object-top md:w-full" />
            <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground"><Link to="/about" className={linkClass}>Hitesh Jaganiya</Link><br />11+ years in digital marketing</figcaption></figure>
        </div></div></div></section>
      {children}
      <Section title="Questions People Ask"><div className="grid gap-x-12 gap-y-9 md:grid-cols-2">{faqs.map(([q, a]) => <div key={q}><h3 className="mb-2 text-lg font-semibold text-foreground md:text-xl">{q}</h3><p className="leading-relaxed text-muted-foreground">{a}</p></div>)}</div></Section>
      <Section title="Read More Before You Decide" tint><ul className="divide-y divide-border border-y border-border">{guides.map(([to, label]) => <li key={to}><Link to={to} className="flex items-center justify-between gap-6 py-4 text-lg font-medium text-foreground hover:text-primary">{label}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link></li>)}</ul></Section>
    </main><Footer /></div>
  );
};

export default ServicePage;
