import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Download, CheckCircle2, ArrowRight, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const SITE_URL = "https://www.hiteshjaganiya.com";
const PDF_URL = "/seo-ai-checklist.pdf";
const PREVIEW_URL = "/seo-ai-checklist-preview.jpg";

const SeoAiChecklist = () => {
  const [formOpen, setFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const openForm = () => {
    setError("");
    setFormOpen(true);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    try {
      const response = await fetch("https://formsubmit.co/ajax/hphitesh941@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          _subject: "New SEO + AI Checklist Download",
          _template: "table",
          source: "SEO + AI Checklist landing page",
        }),
      });
      if (!response.ok) throw new Error("Could not submit the form");
      const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
      gtag?.("event", "checklist_download", { event_category: "lead_magnet", event_label: "SEO + AI Checklist" });
      const link = document.createElement("a");
      link.href = PDF_URL;
      link.download = "seo-ai-checklist.pdf";
      link.target = "_blank";
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setFormOpen(false);
      setForm({ name: "", email: "", phone: "" });
    } catch {
      setError("Your details could not be submitted. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Free SEO + AI Checklist (12 Checks) | Hitesh Jaganiya</title>
        <meta name="description" content="Does AI mention your brand? Download a free 12-point checklist to see if Google and AI search can find your business. Get the checklist in seconds." />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={`${SITE_URL}/seo-ai-checklist`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Hitesh Jaganiya" />
        <meta property="og:title" content="Free SEO + AI Checklist (12 Checks) | Hitesh Jaganiya" />
        <meta property="og:description" content="Does AI mention your brand? Get the 12-point checklist to see if Google and AI search can find your business." />
        <meta property="og:url" content={`${SITE_URL}/seo-ai-checklist`} />
        <meta property="og:image" content={`${SITE_URL}${PREVIEW_URL}`} />
        <meta property="og:image:alt" content="SEO + AI checklist with 12 checks by Hitesh Jaganiya" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free SEO + AI Checklist (12 Checks) | Hitesh Jaganiya" />
        <meta name="twitter:description" content="Does AI mention your brand? Get the 12-point checklist to see if Google and AI search can find your business." />
        <meta name="twitter:image" content={`${SITE_URL}${PREVIEW_URL}`} />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 md:pt-32">
          <section className="container-custom pb-12 pt-8 md:pb-20 md:pt-12">
            <div className="mx-auto max-w-4xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-primary">Free download</p>
              <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">Does AI mention your brand?</h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Your customers now ask ChatGPT and Google AI for names. Use these 12 simple checks to see if they can find you.</p>
              <Button onClick={openForm} size="xl" className="mt-7 min-h-14 w-full max-w-sm text-base sm:w-auto">
                <Download className="h-5 w-5" /> Download the checklist (PDF)
              </Button>
              <p className="mt-3 text-sm text-muted-foreground">Submit your details to get the free PDF.</p>
            </div>
          </section>

          <section className="container-custom pb-16 md:pb-24">
            <div className="mx-auto max-w-3xl">
              <button type="button" onClick={openForm} className="group block w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30" aria-label="Open the form to download the SEO and AI checklist">
                <img src={PREVIEW_URL} alt="SEO + AI checklist with 12 checks by Hitesh Jaganiya" loading="lazy" decoding="async" className="h-auto w-full rounded-2xl transition-transform duration-300 group-hover:scale-[1.01]" />
              </button>
              <div className="mt-14 grid gap-12 md:grid-cols-2">
                <section>
                  <h2 className="mb-5 text-2xl font-bold text-foreground">What you will check</h2>
                  <ul className="space-y-4 text-muted-foreground">
                    {["Can Google and AI find you? (4 checks)", "Is your content worth mentioning? (4 checks)", "Do others know you, and does AI? (4 checks)"].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><span>{item}</span></li>)}
                  </ul>
                </section>
                <section>
                  <h2 className="mb-5 text-2xl font-bold text-foreground">How to use it</h2>
                  <ol className="list-decimal space-y-3 pl-5 text-muted-foreground">
                    <li>Download it and tick what you already have.</li>
                    <li>Start with the first 3 points.</li>
                    <li>Test AI every month and note which brands it names.</li>
                  </ol>
                </section>
              </div>
            </div>
          </section>

          <section className="border-y border-border bg-muted/30 py-14 md:py-20">
            <div className="container-custom">
              <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
                <img src="/assets/hitesh-new-profile-B9JyaFg3.png" alt="Hitesh Jaganiya, digital marketing consultant" loading="lazy" width="112" height="112" className="h-28 w-28 rounded-full object-cover shadow-md" />
                <div>
                  <h2 className="mb-3 text-2xl font-bold text-foreground">Who made this?</h2>
                  <p className="leading-relaxed text-muted-foreground">Hitesh Jaganiya, digital marketing consultant with 11+ years of experience in SEO, paid ads and content.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="container-custom py-14 text-center md:py-20">
            <h2 className="text-2xl font-bold text-foreground">Stuck on a point?</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Send me its number and I will help you with the next step.</p>
            <Button asChild size="lg" className="mt-6 min-h-12">
              <a href="https://wa.me/919998311492" target="_blank" rel="noopener noreferrer">Contact me <ArrowRight className="h-4 w-4" /></a>
            </Button>
            <div className="mt-14">
              <Button onClick={openForm} size="xl" className="min-h-14 w-full max-w-sm sm:w-auto"><Download className="h-5 w-5" /> Download the checklist (PDF)</Button>
            </div>
          </section>
        </main>
        <Footer />
      </div>

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="w-[calc(100%-2rem)] rounded-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Get your free checklist</DialogTitle>
            <DialogDescription>Enter your details and your PDF download will start right after submission.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="space-y-2">
              <label htmlFor="checklist-name" className="text-sm font-medium">Name</label>
              <input id="checklist-name" name="name" autoComplete="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-12 w-full rounded-lg border border-input bg-background px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="Your name" />
            </div>
            <div className="space-y-2">
              <label htmlFor="checklist-email" className="text-sm font-medium">Email</label>
              <input id="checklist-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-12 w-full rounded-lg border border-input bg-background px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
              <label htmlFor="checklist-phone" className="text-sm font-medium">Phone number</label>
              <input id="checklist-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[+]?[0-9\\s()-]{8,18}" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-12 w-full rounded-lg border border-input bg-background px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="+91 98765 43210" />
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={isSubmitting} size="xl" className="min-h-12 w-full">{isSubmitting ? "Submitting..." : "Submit & download PDF"}</Button>
            <p className="text-center text-xs text-muted-foreground">Your details are used to respond to your checklist request.</p>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SeoAiChecklist;
