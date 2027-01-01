import ServicePage, { DataTable, Ext, FitLists, In, Section, WorkList } from "@/components/ServicePage";

const faqs: [string, string][] = [
  ["What does an SEO consultant do?", "An SEO consultant finds out which searches can bring you customers, checks why your website isn't showing for them, and fixes the pages, technical problems and local listing in order of importance."],
  ["How long does SEO take in Ahmedabad?", "Usually months, not weeks. It depends on your competitors, how old and healthy your website is, and how quickly changes are made. Small fixes on pages that already rank can show results sooner."],
  ["How much does an SEO consultant charge in Ahmedabad?", "It depends on the size of the website, the competition and who writes and develops the pages. Agree on the scope first, so you know what is included before you compare fees."],
  ["Can you guarantee the first position on Google?", "No, and nobody else can. Google says the same. What you can expect is a clear plan, the work done on your site, and honest reporting on what changed."],
  ["Do I need a new website for SEO?", "Usually not. Most websites can be improved as they are. A rebuild makes sense when the site is very slow, can't be edited, or hides its content from Google."],
  ["Can you work with my developer or in-house team?", "Yes. If you already have someone who makes website changes, they can get a clear list of what to change, where and why, in order of importance."],
];

const SeoConsultantAhmedabad = () => <ServicePage
  slug="seo-consultant-ahmedabad" title="SEO Consultant in Ahmedabad | Hitesh Jaganiya" h1="SEO Consultant in Ahmedabad" serviceType="SEO"
  description="SEO consultant in Ahmedabad with 11+ years of experience. See what the work covers, how the first months run, what affects the cost and what SEO can't do."
  intro={<><p>I help businesses in Ahmedabad show up on Google when someone is already looking for what they sell. I'm a <In to="/">digital marketing consultant in Ahmedabad</In> with 11+ years of experience, and SEO is a large part of my work.</p><p>I start with one question: which searches bring you customers, and not only visitors? Everything else follows from that answer.</p></>}
  faqs={faqs}
  guides={[["/blog/how-long-does-seo-take", "How long does SEO actually take?"], ["/blog/local-seo-checklist-ahmedabad", "Local SEO checklist for Ahmedabad businesses"], ["/blog/keyword-research-local-business-free-tools", "Keyword research without paid tools"], ["/blog/seo-or-google-ads-first", "SEO or Google Ads first?"], ["/blog/seo-for-real-estate-businesses-in-ahmedabad", "SEO for real estate businesses in Ahmedabad"]]}
>
  <Section title="What the Work Covers" intro="Not every business needs all of this. The first check decides what comes first." tint>
    <WorkList items={[
      { title: "Search research", body: <>Finding the words your customers use, and separating people who want to buy from people who only want information. You can try the basics yourself with my guide to <In to="/blog/keyword-research-local-business-free-tools">keyword research using free tools</In>.</> },
      { title: "Service and product pages", body: "One clear page for each thing you sell, with a proper title, useful details, real photos and answers to the questions customers ask before they call." },
      { title: "Technical checks", body: <>Making sure Google can open, read and index your pages. This covers speed, mobile layout, duplicate pages, redirects and broken links. It matters most <In to="/blog/website-redesign-seo-checklist">before a website redesign</In>.</> },
      { title: "Local SEO and Google Maps", body: <>Your Google Business Profile, reviews, address details and local pages. If you can't find your business on the map, start with <In to="/blog/business-not-showing-google-maps-ahmedabad">these seven fixes</In>.</> },
      { title: "Content that answers real questions", body: "Articles written from your own experience and customer questions. Ten general posts that could sit on any website help nobody." },
      { title: "Tracking enquiries", body: <>Counting calls, forms and WhatsApp messages, so you know whether SEO brings business. Here is <In to="/blog/track-whatsapp-enquiries-ga4">how WhatsApp enquiries are tracked in GA4</In>.</> },
    ]} />
  </Section>
  <Section title="How the First Months Usually Run" intro="The timing moves with the size of your website and how fast changes can be made.">
    <DataTable head={["Stage", "What happens", "What you get"]} rows={[
      ["First two weeks", "I check your website, Search Console, analytics, local listing and competitors", "A short list of problems, in the order they should be fixed"],
      ["Months 1 to 2", "Technical fixes, tracking and your most important service pages", "Pages and tracking that are ready to compete"],
      ["Months 3 to 6", "More pages, local work and improvements based on real search data", "A monthly view of searches, clicks and enquiries"],
      ["After that", "Protecting what ranks and building on the searches that bring customers", "A decision each month on what to do next, and what to stop"],
    ]} />
  </Section>
  <Section title="Is SEO Right for You Now?" tint>
    <FitLists yes={["People already search for what you sell", "You can wait a few months for steady results", "You want enquiries that don't depend only on ad spend", "Someone can approve website changes quickly"]} no={["You need enquiries this week, where Google Ads is faster", "Nobody searches for your product yet, so demand has to be created first", "Your website can't be changed at the moment"]} />
  </Section>
  <Section title="What SEO Can't Do">
    <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted-foreground">
      <p>Nobody can promise you the first position. Google's own advice on hiring an SEO says <Ext href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo">no one can guarantee a #1 ranking</Ext>, and it also says that buying Google Ads has no effect on your unpaid results.</p>
      <p>SEO also can't rescue a weak offer. If people find your page and still don't call, the price, the page or the follow-up needs attention before more traffic does.</p>
    </div>
  </Section>
  <Section title="What Affects the Cost" intro="There is no single price that suits every website. These four things change it the most." tint>
    <WorkList items={[
      { title: "Your competition", body: "A dentist in a busy area needs more work than a supplier of a rare machine part." },
      { title: "The condition of your website", body: "An old site with duplicate pages and no tracking needs a clean-up first." },
      { title: "The number of pages", body: "Five services in one city is a different job from five hundred products." },
      { title: "Who does the writing and development", body: <>If your team handles these, the fee should be lower. My <In to="/blog/digital-marketing-packages-in-ahmedabad">guide to marketing packages in Ahmedabad</In> shows what different budgets usually include.</> },
    ]} />
  </Section>
</ServicePage>;

export default SeoConsultantAhmedabad;
