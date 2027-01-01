import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import YouTubeVideo from "@/components/YouTubeVideo";

const HomeVideoSection = () => (
  <section className="section-padding bg-secondary/40 border-y border-border/60" aria-labelledby="home-video-heading">
    <div className="container-custom">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[300px_minmax(0,1fr)] md:gap-16">
        <div className="order-last mx-auto w-full max-w-[300px] md:order-none">
          <YouTubeVideo id="NEuvZCr4JYM" title="SEO in 2015 vs 2026: Does AI Mention Your Brand?" vertical />
        </div>
        <div>
          <h2 id="home-video-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
            Does AI Mention Your Brand?
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>In 2015, everyone wanted page one of Google. Your customers still search there, but many now ask ChatGPT or Google AI first and choose from the few names it gives.</p>
            <p>This short video explains what changed, and one test you can try on your own business today.</p>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-8">
            <Link to="/seo-ai-checklist" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">Get the free checklist<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/ai-seo-geo-consultant-ahmedabad" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">How AI SEO and GEO work<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HomeVideoSection;
