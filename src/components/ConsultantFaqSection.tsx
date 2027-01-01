import { Link } from "react-router-dom";

type ConsultantFaq = { question: string; answer: string; link?: { to: string; label: string } };

export const consultantFaqs: ConsultantFaq[] = [
  {
    question: "What does a digital marketing consultant do?",
    answer:
      "A digital marketing consultant helps a business decide where marketing effort and budget should go, then turns that strategy into practical work across SEO, Google Ads, content, analytics and conversion optimization. The goal is not simply more traffic; it is better-qualified enquiries, customers and measurable growth.",
  },
  {
    question: "Why hire a digital marketing consultant in Ahmedabad?",
    answer:
      "A consultant based in Ahmedabad can understand the local business environment while still applying broader digital marketing practices. For businesses targeting Ahmedabad, this can be useful for local SEO, Google Business Profile visibility, location-based search intent, paid advertising and choosing channels that fit the market and customer journey.",
  },
  {
    question: "How much does digital marketing consulting cost in Ahmedabad?",
    answer:
      "There is no sensible single price for every business. Cost depends on the business model, competition, goals, existing assets and how much execution is required. A good starting point is to define the business objective first and then decide which strategy, channels and level of support are actually needed.",
  },
  {
    question: "Should a business start with SEO or Google Ads?",
    answer:
      "It depends on the customer journey, urgency, competition and available budget. Google Ads can provide faster testing and demand capture, while SEO can build a longer-term acquisition channel. My guide on SEO or Google Ads first goes through the order I suggest at different budgets.",
    link: { to: "/blog/seo-or-google-ads-first", label: "Read: SEO or Google Ads first?" },
  },
  {
    question: "How soon will I see results?",
    answer:
      "It depends on the channel. Google Ads can bring enquiries soon after the ads are approved, but the first weeks are mostly for learning which searches are worth paying for. SEO usually takes months, and a new website in a competitive market can take longer. Nobody can guarantee a date or a ranking.",
    link: { to: "/blog/how-long-does-seo-take", label: "Read: How long does SEO take?" },
  },
  {
    question: "Can a small business with a low budget work with a consultant?",
    answer:
      "Yes, if the work is kept narrow. With a small budget, start with what costs little: a complete Google Business Profile, clear service pages and proper tracking of calls and WhatsApp enquiries. Then put money into one channel instead of spreading it across four.",
    link: { to: "/blog/local-seo-checklist-ahmedabad", label: "Read: Local SEO checklist" },
  },
  {
    question: "Who should own the ad account, website and data?",
    answer:
      "You should. The Google Ads account, Analytics, Search Console, domain and website should be in your business name, with access given to whoever does the work. If you change your consultant or agency later, your history stays with you.",
  },
  {
    question: "What should I ask before hiring a digital marketing consultant?",
    answer:
      "Ask who will do the work, how enquiries will be tracked, what will happen in the first month, what is not included in the fee, and how you can stop if it is not working. Be careful with anyone who guarantees a number one ranking or a fixed number of leads.",
  },
];

const ConsultantFaqSection = () => {
  return (
    <section className="section-padding bg-background" aria-labelledby="consultant-faq-heading">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Common Questions
            </span>
            <h2 id="consultant-faq-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Questions Before Hiring a Digital Marketing Consultant
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-10">
            {consultantFaqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="text-lg md:text-xl font-semibold text-foreground mb-3">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                {faq.link && (
                  <Link to={faq.link.to} className="mt-3 inline-block font-semibold text-primary hover:underline">
                    {faq.link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultantFaqSection;
