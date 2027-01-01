import ServicePage, { DataTable, Ext, FitLists, In, Section, WorkList } from "@/components/ServicePage";

const faqs: [string, string][] = [
  ["What does a Google Ads consultant do?", "A Google Ads consultant decides which searches are worth paying for, sets up the campaigns and tracking, and then keeps removing what wastes money and adding to what brings enquiries."],
  ["How much budget do I need for Google Ads in Ahmedabad?", "It depends on the click price in your category. Check your main searches in Google Keyword Planner first. A small budget can still work if you advertise one service in one area."],
  ["Is the consultant's fee part of the ad budget?", "It should be separate. You pay Google for the ads and the consultant for the work. Keeping them apart lets you see how much money actually reaches your ads. GST is added to Google Ads spend in India."],
  ["How soon can Google Ads bring enquiries?", "Often soon after the ads are approved. The first few weeks are still a learning period, because the real search terms show which keywords deserve the budget."],
  ["Who owns the Google Ads account?", "You should. The account stays in your business name with your billing details, and the consultant gets access. If you part ways, your data and history stay with you."],
  ["Can you fix an account that is already running?", "Yes. An existing account has useful history. The first step is to check tracking, search terms and settings before changing any budget."],
];

const GoogleAdsConsultantAhmedabad = () => <ServicePage
  slug="google-ads-consultant-ahmedabad" title="Google Ads Consultant in Ahmedabad | Hitesh Jaganiya" h1="Google Ads Consultant in Ahmedabad" serviceType="Google Ads"
  description="Certified Google Ads consultant in Ahmedabad with 11+ years of experience. See what gets checked, common reasons ads waste money, and when ads are a poor fit."
  intro={<><p>I plan and manage Google Ads for businesses that want calls, forms and WhatsApp enquiries, and not only clicks. I'm Google Ads certified and work as a <In to="/">digital marketing consultant in Ahmedabad</In> with 11+ years of experience.</p><p>Before asking you to spend more, I look at where the current money goes and what it brings back.</p></>}
  faqs={faqs}
  guides={[["/blog/google-ads-cost-ahmedabad", "Google Ads cost in Ahmedabad"], ["/blog/google-ads-account-structure-small-business", "How to structure a small business account"], ["/blog/why-is-google-ads-cpc-high", "Why is my cost per click so high?"], ["/blog/google-ads-not-getting-impressions", "Ads approved but not showing? 9 fixes"], ["/blog/google-ads-vs-meta-ads-ahmedabad", "Google Ads or Meta Ads?"], ["/blog/google-ads-doctors-clinics-ahmedabad", "Google Ads for doctors and clinics"]]}
>
  <Section title="Spending Money but Not Getting Enquiries?" intro="Start with the symptom. These are the first places to look." tint>
    <DataTable head={["What you see", "Likely reason", "What to check first"]} rows={[
      ["Many clicks, few enquiries", "The wrong searches, or a page that doesn't match the ad", "The search terms report and the landing page on a mobile"],
      ["Enquiries from the wrong people", "Broad keywords, or a location setting that is too wide", "Match types, negative keywords and location options"],
      ["Clicks cost too much", "Strong competition, or a weak match between keyword, ad and page", <><In to="/blog/google-ads-quality-score-explained">Quality Score</In> and the keywords using most of the budget</>],
      ["Ads are approved but don't show", "Budget, bids, billing or very low search volume", <>The <In to="/blog/google-ads-not-getting-impressions">nine checks in this guide</In></>],
      ["You can't tell what is working", "Calls and WhatsApp messages aren't being counted", "Conversion tracking, before any other change"],
    ]} />
  </Section>
  <Section title="What the Work Covers">
    <WorkList items={[
      { title: "Account check", body: "Settings, search terms, tracking, budget split and landing pages. You get a list of what to stop, what to fix and what to keep." },
      { title: "Campaign structure", body: <>Services are separated so each one has its own budget, ads and page. My guide to <In to="/blog/google-ads-account-structure-small-business">account structure</In> shows how this works for a small business.</> },
      { title: "Keywords and negative keywords", body: <>Choosing searches from people ready to enquire, and blocking the rest. Keywords are set to <Ext href="https://support.google.com/google-ads/answer/7478529?hl=en">broad match by default</Ext>, which can show ads on loosely related searches.</> },
      { title: "Ads and landing pages", body: "The ad should answer the search, and the page should continue the same message with a clear way to call or write." },
      { title: "Conversion tracking", body: <>Calls, forms and WhatsApp clicks are counted from day one. Here is <In to="/blog/track-whatsapp-enquiries-ga4">how WhatsApp tracking works in GA4</In>.</> },
      { title: "Regular clean-up", body: "New search terms are checked, waste is removed, and budget moves towards the services that bring real customers." },
    ]} />
  </Section>
  <Section title="Are Google Ads Right for You Now?" tint>
    <FitLists yes={["People already search for your service", "You need enquiries soon", "You know your profit from one customer", "Someone answers calls and messages quickly"]} no={["Your profit per customer is lower than the likely cost of winning one", "Your website has no clear page for the service", "Your product is so new that nobody searches for it, where social ads may suit better"]} />
  </Section>
  <Section title="Budget and Fees">
    <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted-foreground">
      <p>There are two separate costs: what you pay Google and what you pay for the work. Google also <Ext href="https://support.google.com/google-ads/answer/2375370?hl=en">charges GST on ad spend in India</Ext>, so include that in your plan.</p>
      <p>The right ad budget starts with your own numbers: profit from one customer, how many enquiries become customers, and the click price in your category. You can do <In to="/blog/seo-or-google-ads-first">this sum yourself</In> in five minutes.</p>
      <p>If the numbers don't work, it is better to know before you start. In that case I would rather point you to SEO or your Google Business Profile than run ads that can't pay back.</p>
    </div>
  </Section>
</ServicePage>;

export default GoogleAdsConsultantAhmedabad;
