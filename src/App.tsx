import { Helmet } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import SeoAiChecklist from "./pages/SeoAiChecklist";
import Blog from "./pages/Blog";
import ThankYou from "./pages/ThankYou";
import DigitalCard from "./pages/DigitalCard";
import Top8AgenciesAhmedabad from "./pages/blog/Top8AgenciesAhmedabad";
import DigitalMarketingPackagesAhmedabad from "./pages/blog/DigitalMarketingPackagesAhmedabad";
import GoogleAdsVsMetaAdsAhmedabadBudgetFix from "./pages/blog/GoogleAdsVsMetaAdsAhmedabadBudgetFix";
import SeoRealEstateAhmedabad from "./pages/blog/SeoRealEstateAhmedabad";
import GoogleAnalyticsSearchConsoleWithoutAgency from "./pages/blog/GoogleAnalyticsSearchConsoleWithoutAgency";
import SmartObjectivesCompetitiveBenchmarking from "./pages/blog/SmartObjectivesCompetitiveBenchmarking";
import FirstYearStartupMarketingBudget from "./pages/blog/FirstYearStartupMarketingBudget";
import GoogleAdsOptimizationMoves from "./pages/blog/GoogleAdsOptimizationMoves";
import BusinessNotShowingGoogleMapsAhmedabad from "./pages/blog/BusinessNotShowingGoogleMapsAhmedabad";
import CanAiContentRankOnGoogle from "./pages/blog/CanAiContentRankOnGoogle";
import WhatIsCompetitiveBenchmarking from "./pages/blog/WhatIsCompetitiveBenchmarking";
import GoogleAdsCpcHigh from "./pages/blog/GoogleAdsCpcHigh";
import ChatgptAdsIndia from "./pages/blog/ChatgptAdsIndia";
import GoogleAdsQualityScore from "./pages/blog/GoogleAdsQualityScore";
import SeoStrategy2027 from "./pages/blog/SeoStrategy2027";
import DigitalMarketingCaFirmsAhmedabad from "./pages/blog/DigitalMarketingCaFirmsAhmedabad";
import HowLongDoesSeoTake from "./pages/blog/HowLongDoesSeoTake";
import LocalSeoChecklistAhmedabad from "./pages/blog/LocalSeoChecklistAhmedabad";
import TrackWhatsappEnquiriesGa4 from "./pages/blog/TrackWhatsappEnquiriesGa4";
import HowToIncreaseGoogleReviews from "./pages/blog/HowToIncreaseGoogleReviews";
import GoogleAdsCostAhmedabad from "./pages/blog/GoogleAdsCostAhmedabad";
import InstagramMarketingAhmedabad from "./pages/blog/InstagramMarketingAhmedabad";
import GetMentionedChatGPTAiSearch from "./pages/blog/GetMentionedChatGPTAiSearch";
import GoogleAdsDoctorsClinicsAhmedabad from "./pages/blog/GoogleAdsDoctorsClinicsAhmedabad";
import GoogleAdsDentistsAhmedabad from "./pages/blog/GoogleAdsDentistsAhmedabad";
import GoogleBusinessProfilePhotosPostsRanking from "./pages/blog/GoogleBusinessProfilePhotosPostsRanking";
import DigitalMarketingInteriorDesignersAhmedabad from "./pages/blog/DigitalMarketingInteriorDesignersAhmedabad";
import GoogleAdsNotGettingImpressions from "./pages/blog/GoogleAdsNotGettingImpressions";
import GoogleAdsAccountStructureSmallBusiness from "./pages/blog/GoogleAdsAccountStructureSmallBusiness";
import MetaAdsSchoolAdmissionsCbse from "./pages/blog/MetaAdsSchoolAdmissionsCbse";
import WebsiteRedesignSeoChecklist from "./pages/blog/WebsiteRedesignSeoChecklist";
import KeywordResearchLocalBusinessFreeTools from "./pages/blog/KeywordResearchLocalBusinessFreeTools";
import DailyWhatsappLeadReportN8n from "./pages/blog/DailyWhatsappLeadReportN8n";
import SeoOrGoogleAdsFirst from "./pages/blog/SeoOrGoogleAdsFirst";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const SITE_URL = "https://www.hiteshjaganiya.com";
const PUBLISHER_NAME = "Hitesh Jaganiya";
const PUBLISHER_URL = "https://www.hiteshjaganiya.com/";

const RouteSeo = () => {
  const { pathname } = useLocation();
  const packagePath = "/blog/digital-marketing-packages-in-ahmedabad";
  const googleMetaPath = "/blog/google-ads-vs-meta-ads-ahmedabad";
  const realEstatePath = "/blog/seo-for-real-estate-businesses-in-ahmedabad";
  const isPackage = pathname === packagePath;
  const isGoogleMeta = pathname === googleMetaPath;
  const isRealEstate = pathname === realEstatePath;
  const isBlogArticle = pathname.startsWith("/blog/");
  const isHome = pathname === "/";
  const isThankYou = pathname === "/thank-you";
  const isDigitalCard = pathname === "/digital-card";
  const isSeoAiChecklist = pathname === "/seo-ai-checklist";
  const isNotFound = pathname !== "/" && pathname !== "/blog" && !pathname.startsWith("/blog/") && !isThankYou;

  if (isThankYou) return <Helmet><title>Thank You | Hitesh Jaganiya</title><meta name="description" content="Thank you for contacting Hitesh Jaganiya. Your message has been submitted successfully." /><meta name="robots" content="noindex, follow" /><link rel="canonical" href={`${SITE_URL}/thank-you`} /></Helmet>;
  if (isSeoAiChecklist) return null;
  if (isDigitalCard) return <Helmet><title>Digital Card | Hitesh Jaganiya</title><meta name="description" content="Digital business card for Hitesh Jaganiya, Digital Marketing Consultant in Ahmedabad. Call, WhatsApp, email, save contact and connect online." /><meta name="robots" content="index, follow, max-image-preview:large" /><link rel="canonical" href={`${SITE_URL}/digital-card`} /></Helmet>;
  if (isPackage) {
    const title = "Digital Marketing Packages in Ahmedabad: ₹15K vs ₹50K vs ₹1L+";
    const description = "Compare digital marketing packages in Ahmedabad from ₹15K to ₹1L+. See what is included, ad spend, SEO, pricing, and how to choose the right package in 2026.";
    const url = `${SITE_URL}${packagePath}`;
    const image = `${SITE_URL}/digital-marketing-packages-ahmedabad.jpg`;
    return <Helmet><title>{title}</title><meta name="description" content={description} /><meta name="robots" content="index, follow, max-image-preview:large" /><meta name="author" content={PUBLISHER_NAME} /><meta name="publisher" content={PUBLISHER_NAME} /><link rel="canonical" href={url} /><link rel="alternate" hrefLang="en-IN" href={url} /><meta property="article:publisher" content={PUBLISHER_URL} /><meta property="og:type" content="article" /><meta property="og:site_name" content={PUBLISHER_NAME} /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={url} /><meta property="og:image" content={image} /><meta property="og:image:alt" content="Digital marketing packages and pricing in Ahmedabad for 2026" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:locale" content="en_IN" /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} /><meta name="twitter:image" content={image} /><meta name="twitter:image:alt" content="Digital marketing packages and pricing in Ahmedabad for 2026" /></Helmet>;
  }
  if (isGoogleMeta) {
    const title = "Google Ads vs Meta Ads: Which Should Ahmedabad Businesses Use First?";
    const description = "A practical, experience-based comparison of Google Ads and Meta Ads for Ahmedabad businesses deciding where to spend their first advertising rupee.";
    const url = `${SITE_URL}${googleMetaPath}`;
    const image = `${SITE_URL}/google-ads-vs-meta-ads-ahmedabad.jpg`;
    return <Helmet><title>{title}</title><meta name="description" content={description} /><meta name="robots" content="index, follow, max-image-preview:large" /><meta name="author" content={PUBLISHER_NAME} /><meta name="publisher" content={PUBLISHER_NAME} /><link rel="canonical" href={url} /><link rel="alternate" hrefLang="en-IN" href={url} /><meta property="article:publisher" content={PUBLISHER_URL} /><meta property="og:type" content="article" /><meta property="og:site_name" content={PUBLISHER_NAME} /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={url} /><meta property="og:image" content={image} /><meta property="og:image:alt" content="Google Ads vs Meta Ads for Ahmedabad businesses" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:locale" content="en_IN" /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} /><meta name="twitter:image" content={image} /></Helmet>;
  }
  if (isRealEstate) {
    const title = "SEO for Real Estate Businesses in Ahmedabad: A Practical Guide";
    const description = "A practical guide to SEO for real estate businesses in Ahmedabad, covering hyper-local keyword research, project pages, Google Business Profile, technical SEO, backlinks, content, trust and realistic timelines.";
    const url = `${SITE_URL}${realEstatePath}`;
    const image = `${SITE_URL}/seo-real-estate-ahmedabad.jpg`;
    return <Helmet><title>{title}</title><meta name="description" content={description} /><meta name="robots" content="index, follow, max-image-preview:large" /><meta name="author" content={PUBLISHER_NAME} /><meta name="publisher" content={PUBLISHER_NAME} /><link rel="canonical" href={url} /><link rel="alternate" hrefLang="en-IN" href={url} /><meta property="article:publisher" content={PUBLISHER_URL} /><meta property="og:type" content="article" /><meta property="og:site_name" content={PUBLISHER_NAME} /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={url} /><meta property="og:image" content={image} /><meta property="og:image:alt" content="SEO for real estate businesses in Ahmedabad" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:locale" content="en_IN" /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} /><meta name="twitter:image" content={image} /><meta name="twitter:image:alt" content="SEO for real estate businesses in Ahmedabad" /></Helmet>;
  }
  if (isBlogArticle) return <Helmet><meta name="publisher" content={PUBLISHER_NAME} /><meta property="article:publisher" content={PUBLISHER_URL} /></Helmet>;
  if (isHome) return <Helmet><title>Hitesh Jaganiya | Digital Marketing Consultant in Ahmedabad</title><meta name="description" content="Hitesh Jaganiya is a Digital Marketing Consultant in Ahmedabad helping businesses grow with SEO, Google Ads, and data-driven digital marketing strategies." /><meta name="robots" content="index, follow, max-image-preview:large" /><link rel="canonical" href={`${SITE_URL}/`} /></Helmet>;
  if (isNotFound) return <Helmet><meta name="robots" content="noindex, follow" /></Helmet>;
  return null;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster /><Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/digital-card" element={<DigitalCard />} />
          <Route path="/seo-ai-checklist" element={<SeoAiChecklist />} />
          <Route path="/blog/top-8-digital-marketing-agencies-in-ahmedabad" element={<Top8AgenciesAhmedabad />} />
          <Route path="/blog/digital-marketing-packages-in-ahmedabad" element={<DigitalMarketingPackagesAhmedabad />} />
          <Route path="/blog/google-ads-vs-meta-ads-ahmedabad" element={<GoogleAdsVsMetaAdsAhmedabadBudgetFix />} />
          <Route path="/blog/seo-for-real-estate-businesses-in-ahmedabad" element={<SeoRealEstateAhmedabad />} />
          <Route path="/blog/how-to-read-google-analytics-search-console-without-an-agency" element={<GoogleAnalyticsSearchConsoleWithoutAgency />} />
          <Route path="/blog/smart-objectives-competitive-benchmarking" element={<SmartObjectivesCompetitiveBenchmarking />} />
          <Route path="/blog/first-year-startup-marketing-budget" element={<FirstYearStartupMarketingBudget />} />
          <Route path="/blog/google-ads-optimization-moves-experts" element={<GoogleAdsOptimizationMoves />} />
          <Route path="/blog/business-not-showing-google-maps-ahmedabad" element={<BusinessNotShowingGoogleMapsAhmedabad />} />
          <Route path="/blog/can-ai-content-rank-on-google" element={<CanAiContentRankOnGoogle />} />
          <Route path="/blog/what-is-competitive-benchmarking-beginners-guide" element={<WhatIsCompetitiveBenchmarking />} />
          <Route path="/blog/why-is-google-ads-cpc-high" element={<GoogleAdsCpcHigh />} />
          <Route path="/blog/seo-strategy-2027" element={<SeoStrategy2027 />} />
          <Route path="/blog/digital-marketing-for-ca-firms-ahmedabad" element={<DigitalMarketingCaFirmsAhmedabad />} />
          <Route path="/blog/how-long-does-seo-take" element={<HowLongDoesSeoTake />} />
          <Route path="/blog/local-seo-checklist-ahmedabad" element={<LocalSeoChecklistAhmedabad />} />
          <Route path="/blog/track-whatsapp-enquiries-ga4" element={<TrackWhatsappEnquiriesGa4 />} />
          <Route path="/blog/how-to-increase-google-reviews" element={<HowToIncreaseGoogleReviews />} />
          <Route path="/blog/google-ads-cost-ahmedabad" element={<GoogleAdsCostAhmedabad />} />
          <Route path="/blog/google-ads-doctors-clinics-ahmedabad" element={<GoogleAdsDoctorsClinicsAhmedabad />} />
          <Route path="/blog/google-ads-dentists-ahmedabad" element={<GoogleAdsDentistsAhmedabad />} />
          <Route path="/blog/google-business-profile-photos-posts-ranking" element={<GoogleBusinessProfilePhotosPostsRanking />} />
          <Route path="/blog/digital-marketing-interior-designers-architects-ahmedabad" element={<DigitalMarketingInteriorDesignersAhmedabad />} />
          <Route path="/blog/google-ads-not-getting-impressions" element={<GoogleAdsNotGettingImpressions />} />
          <Route path="/blog/google-ads-account-structure-small-business" element={<GoogleAdsAccountStructureSmallBusiness />} />
          <Route path="/blog/meta-ads-school-admissions-cbse" element={<MetaAdsSchoolAdmissionsCbse />} />
          <Route path="/blog/website-redesign-seo-checklist" element={<WebsiteRedesignSeoChecklist />} />
    <Route path="/blog/keyword-research-local-business-free-tools" element={<KeywordResearchLocalBusinessFreeTools />} />
          <Route path="/blog/daily-whatsapp-lead-report-n8n" element={<DailyWhatsappLeadReportN8n />} />
          <Route path="/blog/seo-or-google-ads-first" element={<SeoOrGoogleAdsFirst />} />
          <Route path="/blog/instagram-marketing-ahmedabad" element={<InstagramMarketingAhmedabad />} />
          <Route path="/blog/get-mentioned-chatgpt-ai-search" element={<GetMentionedChatGPTAiSearch />} />
          <Route path="/blog/chatgpt-ads-india-spend-money" element={<ChatgptAdsIndia />} />
          <Route path="/blog/google-ads-quality-score-explained" element={<GoogleAdsQualityScore />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <RouteSeo />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
