import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { CalendarDays, Clock, User, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthorCard from "@/components/AuthorCard";
import BlogSidebar from "@/components/BlogSidebar";
import BlogBreadcrumbs from "@/components/BlogBreadcrumbs";
import { getPostBySlug, SITE_URL } from "@/data/blogPosts";

const post = getPostBySlug("daily-whatsapp-lead-report-n8n")!;
const url = `${SITE_URL}/blog/${post.slug}`;
const cover = `${SITE_URL}${post.cover}`;
const articleSchema = { "@context":"https://schema.org","@type":"BlogPosting","@id":url+"#article",headline:post.title,description:post.description,image:[cover],url,datePublished:"2026-12-12T09:00:00+05:30",dateModified:"2026-12-31T09:00:00+05:30",inLanguage:"en-IN",articleSection:post.category,keywords:post.keywords.join(", "),mainEntityOfPage:{"@type":"WebPage","@id":url},author:{"@type":"Person","@id":SITE_URL+"/#person",name:"Hitesh Jaganiya",url:SITE_URL+"/"},publisher:{"@type":"Person","@id":SITE_URL+"/#person",name:"Hitesh Jaganiya",url:SITE_URL+"/"} };
const breadcrumbSchema = {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:SITE_URL+"/"},{"@type":"ListItem",position:2,name:"Blog",item:SITE_URL+"/blog"},{"@type":"ListItem",position:3,name:post.title,item:url}]};

export default function DailyWhatsappLeadReportN8n() {
 return <div className="min-h-screen bg-background"><Helmet>
  <title>{post.title} | Hitesh Jaganiya</title><meta name="description" content={post.description}/><meta name="keywords" content={post.keywords.join(", ")}/><meta name="author" content="Hitesh Jaganiya"/><meta name="robots" content="index, follow, max-image-preview:large"/><link rel="canonical" href={url}/><link rel="alternate" hrefLang="en-IN" href={url}/><link rel="alternate" hrefLang="x-default" href={url}/>
  <meta property="og:type" content="article"/><meta property="og:site_name" content="Hitesh Jaganiya"/><meta property="og:title" content={post.title}/><meta property="og:description" content={post.description}/><meta property="og:url" content={url}/><meta property="og:image" content={cover}/><meta property="og:image:alt" content={post.coverAlt}/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={post.title}/><meta name="twitter:description" content={post.description}/><meta name="twitter:image" content={cover}/><meta property="article:published_time" content="2026-12-12T09:00:00+05:30"/><meta property="article:modified_time" content="2026-12-31T09:00:00+05:30"/>
  <script type="application/ld+json">{JSON.stringify(articleSchema)}</script><script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
 </Helmet><Header/><main className="pt-28 md:pt-36"><article className="section-padding pt-0"><div className="container-custom"><BlogBreadcrumbs/><div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]"><div className="min-w-0">
  <Link to="/blog" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4"/>Back to blog</Link>
  <header className="mb-10"><span className="mb-5 inline-block rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">{post.category}</span><h1 className="mb-6 max-w-5xl text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">{post.title}</h1><p className="mb-7 max-w-4xl text-lg leading-relaxed text-muted-foreground md:text-xl">{post.excerpt}</p><div className="mb-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground"><span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4"/>12 December 2026</span><span className="inline-flex items-center gap-2"><Clock className="h-4 w-4"/>{post.readingTime}</span><span className="inline-flex items-center gap-2"><User className="h-4 w-4"/>Hitesh Jaganiya</span></div><img src={post.cover} alt={post.coverAlt} width="1200" height="630" fetchPriority="high" className="w-full rounded-3xl border border-border"/></header>
  <div className="max-w-4xl space-y-8 text-[17px] leading-[1.85] text-muted-foreground md:text-lg">
    <p>Sending a client their lead numbers by hand sounds easy, until the day you get busy and forget.</p>
    <p>I built this report to fix that. I wanted my client to get an update regularly, at a fixed time, without a single miss. The aim was simple: if the client sees their leads on time, they can act on them quickly and turn more of them into customers.</p>
    <p>I'm Hitesh Jaganiya, a <Link to="/" className="font-semibold text-primary hover:underline">digital marketing consultant in Ahmedabad</Link> with 11+ years of experience, certified in Google Ads and Google Analytics. Every day at 10 AM, my n8n workflow reads a Google Sheet of leads from Meta lead forms, counts the previous day's leads and sends the result to two WhatsApp numbers.</p>
    <p>It has only five steps. Here is how it works and how to build your own.</p>
   <aside aria-label="Quick answer" className="rounded-2xl border border-primary/20 bg-primary/5 p-6"><p className="mb-2 font-bold text-foreground">Quick answer</p><p>To get a daily WhatsApp lead report, build a five-step n8n workflow: start it on a schedule, read your leads from Google Sheets, count yesterday's leads, prepare the message, and send it as an approved template through the official WhatsApp API. Each message costs about ₹0.115 plus GST in India.</p></aside>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">The Workflow at a Glance</h2>
    <p>n8n is a tool that connects apps and runs tasks automatically. My workflow looks like this:</p>
    <div className="overflow-x-auto rounded-2xl border border-border"><table className="w-full min-w-[480px] text-left text-base"><thead className="bg-secondary text-foreground"><tr><th className="p-4 font-bold">Step</th><th className="p-4 font-bold">n8n node</th><th className="p-4 font-bold">What it does</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="p-4">1</td><td className="p-4">Schedule Trigger</td><td className="p-4">Starts the workflow every day at 10 AM</td></tr><tr><td className="p-4">2</td><td className="p-4">Google Sheets</td><td className="p-4">Reads all the leads</td></tr><tr><td className="p-4">3</td><td className="p-4">Code</td><td className="p-4">Counts yesterday's leads</td></tr><tr><td className="p-4">4</td><td className="p-4">Code</td><td className="p-4">Prepares the report for each of the two numbers</td></tr><tr><td className="p-4">5</td><td className="p-4">WhatsApp Business Cloud</td><td className="p-4">Sends an approved message template</td></tr></tbody></table></div>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">What You Need First</h2>
    <ul className="list-disc space-y-2 pl-6"><li><strong className="text-foreground">Leads in a Google Sheet.</strong> Meta offers a direct Google Sheets connection for Instant Forms, and tools like Zapier can do it too.</li><li><strong className="text-foreground">An n8n account or your own server</strong> running n8n.</li><li><strong className="text-foreground">Access to the official WhatsApp API,</strong> with a phone number connected to it. The normal WhatsApp Business app isn't enough for this method.</li><li><strong className="text-foreground">An approved WhatsApp message template,</strong> explained in Step 5.</li></ul>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">Step 1: Set the Time, and the Timezone</h2>
    <p>Add a <strong className="text-foreground">Schedule Trigger</strong> and set it to run daily at the hour you want. Choose a time when someone is free to act on the report.</p>
    <p>Then open the workflow's settings and set the timezone to <strong className="text-foreground">Asia/Kolkata</strong>. Don't skip this. If you host n8n yourself, the default timezone is New York, so a "10 AM" report would arrive in the evening in India.</p>
    <p>Finally, publish the workflow. A schedule doesn't run until you do.</p>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">Step 2: Read the Leads</h2>
    <p>Add a <strong className="text-foreground">Google Sheets</strong> node, connect your Google account and choose the sheet that holds your leads.</p>
    <p>I read all the leads here and filter them in the next step. This has a useful side effect: on a day with no leads, the counting step can still report zero. If the sheet step itself returned nothing, n8n would normally stop there, and you couldn't tell a quiet day from a broken workflow.</p>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">Step 3: Count Yesterday's Leads</h2>
    <p>Next comes a <strong className="text-foreground">Code</strong> node with a small piece of JavaScript. It does three things:</p>
    <ol className="list-decimal space-y-2 pl-6"><li>Works out yesterday's date in Indian time</li><li>Checks the date of every lead in the sheet</li><li>Counts only the leads that match</li></ol>
    <p>If you don't write code, n8n's <strong className="text-foreground">Filter</strong> and <strong className="text-foreground">Summarize</strong> nodes can do a similar job. Test that setup on a day with no leads too, because an empty Filter step can stop the workflow before any message goes out. You could also ask a developer or an AI assistant for the code, but check its count against your sheet before you trust it.</p>
    <p><strong className="text-foreground">Check your date format.</strong> This is where a report can be wrong without showing any error. A date like <code className="break-all rounded bg-secondary px-1.5 py-0.5 text-[0.9em]">2026-12-30T14:05:00+05:30</code> is safe. A date like <code className="break-all rounded bg-secondary px-1.5 py-0.5 text-[0.9em]">05/12/2026</code> isn't: JavaScript reads it as 12 May, not 5 December, and your count will be wrong. Also have the code count rows with blank or unreadable dates, so they don't disappear silently.</p>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">Step 4: Prepare the Report for Each Number</h2>
    <p>My report goes to two people, so a second <strong className="text-foreground">Code</strong> node creates one entry for each phone number, with the same report details. n8n then runs the WhatsApp step once per entry, and both people get the message at the same time.</p>
    <p>If your report goes to only one number, you may not need this step.</p>
    <p>Two tips for this part:</p>
    <ul className="list-disc space-y-2 pl-6"><li><strong className="text-foreground">Keep each value on one line.</strong> WhatsApp can reject a template when a value contains line breaks.</li><li><strong className="text-foreground">Leave out names and phone numbers.</strong> A count is enough for a daily summary, and customer details stay in the sheet.</li></ul>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">Step 5: Send It on WhatsApp</h2>
    <p>WhatsApp allows free-form messages only within 24 hours of the person's last message to your number. A scheduled report can't depend on that, so it needs an <strong className="text-foreground">approved template</strong>.</p>
    <p>Here's a sample you can adapt (not my client's actual message):</p>
    <blockquote className="rounded-2xl border border-border bg-secondary/40 p-5 text-foreground">Daily lead report for &#123;&#123;1&#125;&#125;. Total leads: &#123;&#123;2&#125;&#125;. By campaign: &#123;&#123;3&#125;&#125;. Please check the lead sheet for details.</blockquote>
    <p>Create it in WhatsApp Manager, submit it under the Utility category, and wait for approval. Meta makes the final decision on the category.</p>
    <p>In n8n, add the <strong className="text-foreground">WhatsApp Business Cloud</strong> node, choose <strong className="text-foreground">Send Template</strong>, and fill the three values in the same order as the template: date, total and campaign summary.</p>
    <p>With made-up numbers, the message would look like this:</p>
    <blockquote className="rounded-2xl border border-border bg-secondary/40 p-5 text-foreground">Daily lead report for 2026-12-30. Total leads: 14. By campaign: Nursery Admissions: 9 | Class 1 Admissions: 5. Please check the lead sheet for details.</blockquote>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">What It Costs</h2>
    <p>My own cost is about ₹0.11 per WhatsApp message, and I use n8n's Starter plan.</p>
    <div className="overflow-x-auto rounded-2xl border border-border"><table className="w-full min-w-[480px] text-left text-base"><thead className="bg-secondary text-foreground"><tr><th className="p-4 font-bold">Item</th><th className="p-4 font-bold">Approximate cost</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="p-4">WhatsApp utility message to an Indian number</td><td className="p-4">₹0.115 plus 18% GST</td></tr><tr><td className="p-4">One report a day to one number, for a month</td><td className="p-4">About ₹4</td></tr><tr><td className="p-4">One report a day to two numbers, for a month</td><td className="p-4">About ₹8</td></tr><tr><td className="p-4">n8n Cloud, Starter plan</td><td className="p-4">About €20 a month, billed yearly</td></tr><tr><td className="p-4">n8n on your own server</td><td className="p-4">Free software; you pay for the server</td></tr></tbody></table></div>
    <p>So the WhatsApp messages cost almost nothing. The n8n plan is the real expense, but it can run your other automations too.</p>
    <p>These are December 2026 figures, so check current rates before you decide. If you use a WhatsApp provider instead of connecting directly, its charges are extra.</p>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">Problems to Watch For</h2>
    <p><strong className="text-foreground">"Bad request, please check your parameters."</strong> The values you're sending don't match the template. Check their number, order and type.</p>
    <p><strong className="text-foreground">It worked yesterday but fails today.</strong> You may be using Meta's temporary access token, which lasts less than 24 hours. Create a system user token for regular use.</p>
    <p><strong className="text-foreground">The template fails only on some days.</strong> Look for line breaks or extra spaces inside a value. Remove them before the message is sent.</p>
    <p><strong className="text-foreground">The count looks wrong.</strong> Check the timezone first, then the date format in your sheet. Compare the report with the sheet by hand for the first few days.</p>
    <p><strong className="text-foreground">No message at all.</strong> Open the Executions list in n8n to see which step failed. A missing report should always be treated as a warning.</p>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">Do You Really Need This?</h2>
    <p>I'd set it up if leads arrive most days, you report to clients, or more than one person needs the same numbers.</p>
    <p>I wouldn't bother if you get a few leads a week. A phone reminder to open the sheet does the same job.</p>
    <p>Remember that a daily report doesn't replace quick follow-up. A lead that came in at 11 AM shouldn't wait for the next morning's message. For that, set up an instant alert and use this report as your daily check.</p>
    <p>The report also shows only how many leads came, not how good they were. To see which ones turn into real business, you need to track what happens next. I've covered this in my guides to <Link to="/blog/meta-ads-school-admissions-cbse" className="font-semibold text-primary hover:underline">Meta ads for school admissions</Link> and <Link to="/blog/track-whatsapp-enquiries-ga4" className="font-semibold text-primary hover:underline">tracking WhatsApp enquiries in GA4</Link>.</p>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">Frequently Asked Questions</h2>
    <div><h3 className="font-bold text-foreground">Can n8n send WhatsApp messages automatically?</h3><p>Yes. It has a WhatsApp Business Cloud node that works with the official WhatsApp API and can send approved templates on a schedule.</p></div>
    <div><h3 className="font-bold text-foreground">How can I send Google Sheets data to WhatsApp automatically?</h3><p>Use an automation tool such as n8n. It reads the sheet at a set time, prepares a short summary and sends it through the official WhatsApp API using an approved template.</p></div>
    <div><h3 className="font-bold text-foreground">How much does a daily WhatsApp report cost in India?</h3><p>About ₹4 a month in WhatsApp charges for one number, including GST, or about ₹8 for two. The n8n plan or server is extra.</p></div>
    <div><h3 className="font-bold text-foreground">Do I need to know coding?</h3><p>A little helps. I use two short JavaScript steps, but n8n also has ready-made nodes for filtering and counting.</p></div>
    <div><h3 className="font-bold text-foreground">Can I send the report to more than one person?</h3><p>Yes. Mine goes to two numbers. Each message is charged separately.</p></div>
    <div><h3 className="font-bold text-foreground">Can I use the normal WhatsApp Business app?</h3><p>Not with this method. The n8n node needs the official WhatsApp API.</p></div>
    <div><h3 className="font-bold text-foreground">Why did my report arrive at the wrong time?</h3><p>Check the timezone first. Set it to Asia/Kolkata in the workflow settings, then publish again.</p></div>
    <div><h3 className="font-bold text-foreground">Is my customers' data safe?</h3><p>That depends on your setup. Limit who can open the sheet and n8n, keep personal details out of the message, and never share your access token.</p></div>
   </section>
   <section className="space-y-5"><h2 className="text-2xl font-bold text-foreground md:text-3xl">Sources</h2>
    <ul className="list-disc space-y-2 pl-6"><li><a href="https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">n8n Docs: Schedule Trigger</a></li><li><a href="https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp/common-issues" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">n8n Docs: WhatsApp Business Cloud common issues</a></li><li><a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">Meta: WhatsApp Business Platform pricing</a></li></ul>
   </section>
   <div className="rounded-2xl border border-border bg-secondary/40 p-6"><p className="mb-3 font-semibold text-foreground">Related reading</p><div className="grid gap-3"><Link to="/blog/track-whatsapp-enquiries-ga4" className="font-semibold text-primary hover:underline">Track WhatsApp Enquiries as Conversions in GA4 →</Link><Link to="/blog/meta-ads-school-admissions-cbse" className="font-semibold text-primary hover:underline">Meta Ads for School Admissions: What Works for CBSE Schools →</Link></div></div>
   <AuthorCard/>
  </div></div><BlogSidebar currentSlug={post.slug}/></div></div></article></main><Footer/></div>;
}
