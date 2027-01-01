import YouTubeVideo from "@/components/YouTubeVideo";
import ServicePage, { DataTable, Ext, FitLists, In, Section, WorkList } from "@/components/ServicePage";

const video = {
  id: "NEuvZCr4JYM",
  title: "SEO in 2015 vs 2026: Does AI Mention Your Brand?",
  description: "Hitesh Jaganiya explains how SEO changed between 2015 and 2026, and why the question today is whether AI tools mention your brand.",
  uploadDate: "2027-01-01T17:00:00+05:30",
};

const faqs: [string, string][] = [
  ["What is GEO in digital marketing?", "GEO means generative engine optimization. It is the work of helping AI tools such as Google AI Overviews, ChatGPT and Gemini find, understand and mention your business. AEO, or answer engine optimization, is a similar term."],
  ["Is GEO different from SEO?", "Mostly it builds on SEO. Google says optimising for its AI features is still SEO. The extra work is checking what AI tools say about you, keeping your business facts consistent, and publishing things only you can say."],
  ["Can you guarantee that ChatGPT will recommend my business?", "No. AI answers change from one person and one day to the next, and no consultant controls them. The work improves your chances and shows you where you stand."],
  ["Do I need an llms.txt file?", "Not for Google. Google says its Search ignores llms.txt and similar AI files. Good pages, correct facts and crawl access matter much more."],
  ["How do I know if AI tools mention my business?", "Ask them the questions your customers would ask, without using your business name, and write down who gets mentioned. Search Console also reports how your pages appear in Google's AI features."],
  ["Should a small local business care about AI search?", "Yes, but after the basics. A complete Google Business Profile, genuine reviews and clear service pages help you in normal search and in AI answers."],
];

const AiSeoGeoConsultant = () => <ServicePage
  slug="ai-seo-geo-consultant-ahmedabad" title="AI SEO and GEO Consultant in Ahmedabad | Hitesh Jaganiya" h1="AI SEO and GEO Consultant in Ahmedabad" serviceType="AI SEO and GEO"
  description="AI SEO and GEO consultant in Ahmedabad. See how businesses get found in Google AI Overviews, ChatGPT and Gemini, what helps, and which claims to ignore."
  intro={<><p>More people now ask ChatGPT, Gemini or Google's AI Overviews before they choose a business. I help you find out what these tools say about you, and improve the things they rely on.</p><p>I'm a <In to="/">digital marketing consultant in Ahmedabad</In> with 11+ years of experience in SEO and Google Ads. Today that work also includes AI SEO and GEO, which means generative engine optimization.</p></>}
  faqs={faqs}
  video={video}
  guides={[["/blog/get-mentioned-chatgpt-ai-search", "How to get mentioned in ChatGPT and AI search"], ["/seo-ai-checklist", "Free SEO + AI checklist with 12 checks"], ["/blog/can-ai-content-rank-on-google", "Can AI content rank on Google?"], ["/blog/seo-strategy-2027", "Five SEO shifts that matter in 2027"], ["/blog/chatgpt-ads-india-spend-money", "ChatGPT Ads in India: should you spend?"]]}
>
  <section className="pb-16 md:pb-20"><div className="container-custom px-6"><div className="mx-auto grid max-w-5xl items-center gap-10 border-t border-border pt-14 md:grid-cols-[300px_minmax(0,1fr)] md:gap-16 md:pt-16">
    <YouTubeVideo id={video.id} title={video.title} vertical />
    <div>
      <h2 className="text-3xl font-bold leading-tight text-foreground text-balance md:text-4xl">What Changed Between 2015 and 2026</h2>
      <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground">
        <p>In 2015, SEO meant keywords, backlinks and page one of Google. Now your customers also ask ChatGPT or Google AI, and get only a few names back.</p>
        <p>So there is a second question to ask, next to "are we on page one?": does AI mention your brand?</p>
        <p>You can test it today. Open ChatGPT and ask for the best provider of your service in your city. If your name isn't there, the <In to="/seo-ai-checklist">free SEO and AI checklist</In> shows you what to check first.</p>
      </div>
    </div>
  </div></div></section>
  <Section title="What You Hear and What Google Says" intro="AI search is new, so it attracts a lot of confident advice. Google's own guidance is much simpler." tint>
    <DataTable head={["Common claim", "What Google says"]} rows={[
      ["GEO has replaced SEO", <>Optimising for its AI features <Ext href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">is still SEO</Ext>, because they use the same core ranking systems</>],
      ["You need an llms.txt file", "Google Search ignores it"],
      ["You need special AI schema", "No special markup is required, though normal structured data is still useful"],
      ["Content must be cut into small chunks for AI", "Not needed. Its systems can understand a page that covers several topics"],
      ["Buy mentions on many websites", "Fake mentions don't help as much as people think, and its systems block spam"],
    ]} />
    <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">This is Google's position. ChatGPT and other tools work differently and share less detail, so advice about them should be treated with more caution.</p>
  </Section>
  <Section title="What the Work Covers">
    <WorkList items={[
      { title: "Checking where you stand", body: "I ask several AI tools the questions your customers would ask, and record who they mention, which sources they use and what they get wrong about you." },
      { title: "Making your pages readable", body: <>A page has to be <Ext href="https://developers.google.com/search/docs/appearance/ai-features?hl=en">indexed and allowed to show a snippet</Ext> before Google's AI features can link to it. Blocked pages and hidden text are fixed first.</> },
      { title: "Keeping your facts the same everywhere", body: "Your name, services, location and contact details should match on your website, Google Business Profile, LinkedIn and directories." },
      { title: "Publishing what only you can say", body: "Your prices, process, local knowledge and real examples. General articles give an AI tool no reason to mention you." },
      { title: "Earning genuine mentions", body: "Honest reviews, trade bodies, partners and local press. These take time, and paid lists aren't a shortcut." },
      { title: "Measuring it", body: "Search Console reports show how your pages appear in Google's AI features. Visits from other AI tools can be seen in analytics, and repeated checks show whether mentions change." },
    ]} />
  </Section>
  <Section title="Is It Right for You Now?" tint>
    <FitLists yes={["Customers compare options before they contact you", "Your website already has clear service pages", "AI tools show wrong or old details about your business", "You have knowledge or data that others don't publish"]} no={["Your website isn't indexed or has no service pages, so basic SEO comes first", "You need enquiries this month, where Google Ads is faster", "You want a guaranteed mention, which nobody can honestly sell"]} />
  </Section>
  <Section title="Try This Before You Pay Anyone">
    <ol className="max-w-3xl list-decimal space-y-4 pl-6 text-lg leading-relaxed text-muted-foreground marker:font-semibold marker:text-primary">
      <li>Open ChatGPT, Gemini and Google. Ask for your service in your area without using your business name.</li>
      <li>Write down which businesses are named and which websites are shown as sources.</li>
      <li>Now ask each tool about your business by name. Note anything that is wrong or missing.</li>
      <li>Fix those facts on your own website and listings first. It costs nothing.</li>
    </ol>
    <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">The <In to="/seo-ai-checklist">free 12-point checklist</In> covers the rest of the checks you can do yourself.</p>
  </Section>
</ServicePage>;

export default AiSeoGeoConsultant;
