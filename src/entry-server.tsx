import React from "react";
import { renderToString } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import Index from "./pages/Index";
import SeoAiChecklist from "./pages/SeoAiChecklist";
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
import SeoStrategy2027 from "./pages/blog/SeoStrategy2027";
import ChatgptAdsIndia from "./pages/blog/ChatgptAdsIndia";
import GoogleAdsQualityScore from "./pages/blog/GoogleAdsQualityScore";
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
import About from "./pages/About";
import Contact from "./pages/Contact";
import DailyWhatsappLeadReportN8n from "./pages/blog/DailyWhatsappLeadReportN8n";
import SeoOrGoogleAdsFirst from "./pages/blog/SeoOrGoogleAdsFirst";
import ThankYou from "./pages/ThankYou";
import DigitalCard from "./pages/DigitalCard";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";
import SeoConsultantAhmedabad from "./pages/services/SeoConsultantAhmedabad";
import GoogleAdsConsultantAhmedabad from "./pages/services/GoogleAdsConsultantAhmedabad";
import AiSeoGeoConsultant from "./pages/services/AiSeoGeoConsultant";

const routes: Record<string, React.ComponentType> = {
  "/": Index,
  "/blog": Blog,
  "/404": NotFound,
  "/thank-you": ThankYou,
  "/digital-card": DigitalCard,
  "/seo-ai-checklist": SeoAiChecklist,
  "/blog/top-8-digital-marketing-agencies-in-ahmedabad": Top8AgenciesAhmedabad,
  "/blog/digital-marketing-packages-in-ahmedabad": DigitalMarketingPackagesAhmedabad,
  "/blog/google-ads-vs-meta-ads-ahmedabad": GoogleAdsVsMetaAdsAhmedabadBudgetFix,
  "/blog/seo-for-real-estate-businesses-in-ahmedabad": SeoRealEstateAhmedabad,
  "/blog/how-to-read-google-analytics-search-console-without-an-agency": GoogleAnalyticsSearchConsoleWithoutAgency,
  "/blog/smart-objectives-competitive-benchmarking": SmartObjectivesCompetitiveBenchmarking,
  "/blog/first-year-startup-marketing-budget": FirstYearStartupMarketingBudget,
  "/blog/google-ads-optimization-moves-experts": GoogleAdsOptimizationMoves,
  "/blog/business-not-showing-google-maps-ahmedabad": BusinessNotShowingGoogleMapsAhmedabad,
  "/blog/can-ai-content-rank-on-google": CanAiContentRankOnGoogle,
  "/blog/what-is-competitive-benchmarking-beginners-guide": WhatIsCompetitiveBenchmarking,
  "/blog/why-is-google-ads-cpc-high": GoogleAdsCpcHigh,
  "/blog/seo-strategy-2027": SeoStrategy2027,
  "/blog/chatgpt-ads-india-spend-money": ChatgptAdsIndia,
  "/blog/google-ads-quality-score-explained": GoogleAdsQualityScore,
  "/blog/digital-marketing-for-ca-firms-ahmedabad": DigitalMarketingCaFirmsAhmedabad,
  "/blog/how-long-does-seo-take": HowLongDoesSeoTake,
  "/blog/local-seo-checklist-ahmedabad": LocalSeoChecklistAhmedabad,
  "/blog/track-whatsapp-enquiries-ga4": TrackWhatsappEnquiriesGa4,
  "/blog/how-to-increase-google-reviews": HowToIncreaseGoogleReviews,
  "/blog/google-ads-cost-ahmedabad": GoogleAdsCostAhmedabad,
  "/blog/instagram-marketing-ahmedabad": InstagramMarketingAhmedabad,
  "/blog/get-mentioned-chatgpt-ai-search": GetMentionedChatGPTAiSearch,
  "/blog/google-ads-doctors-clinics-ahmedabad": GoogleAdsDoctorsClinicsAhmedabad,
  "/blog/google-ads-dentists-ahmedabad": GoogleAdsDentistsAhmedabad,
  "/blog/google-business-profile-photos-posts-ranking": GoogleBusinessProfilePhotosPostsRanking,
  "/blog/digital-marketing-interior-designers-architects-ahmedabad": DigitalMarketingInteriorDesignersAhmedabad,
  "/blog/google-ads-not-getting-impressions": GoogleAdsNotGettingImpressions,
  "/blog/google-ads-account-structure-small-business": GoogleAdsAccountStructureSmallBusiness,
  "/blog/meta-ads-school-admissions-cbse": MetaAdsSchoolAdmissionsCbse,
  "/blog/website-redesign-seo-checklist": WebsiteRedesignSeoChecklist,
  "/blog/keyword-research-local-business-free-tools": KeywordResearchLocalBusinessFreeTools,
  "/about": About,
  "/contact": Contact,
  "/seo-consultant-ahmedabad": SeoConsultantAhmedabad,
  "/google-ads-consultant-ahmedabad": GoogleAdsConsultantAhmedabad,
  "/ai-seo-geo-consultant-ahmedabad": AiSeoGeoConsultant,
  "/blog/daily-whatsapp-lead-report-n8n": DailyWhatsappLeadReportN8n,
  "/blog/seo-or-google-ads-first": SeoOrGoogleAdsFirst,
};

export function render(url: string) {
  const pathname = new URL(url, "https://www.hiteshjaganiya.com").pathname.replace(/\/$/, "") || "/";
  const Page = routes[pathname];

  if (!Page) throw new Error(`No prerender route configured for ${pathname}`);

  const helmetContext: Record<string, unknown> = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={pathname}><Page /></StaticRouter>
    </HelmetProvider>,
  );

  return { html, helmet: helmetContext.helmet as any };
}
