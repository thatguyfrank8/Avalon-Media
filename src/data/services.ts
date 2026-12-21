import type { FlatIconName } from "@/components/flaticon-icon";

export type ServiceSlug =
  "marketing" | "technology" | "design" | "market-research" | "seo-optimization";

export type ServiceRoute = `/${ServiceSlug}`;

export interface Service {
  slug: ServiceSlug;
  route: ServiceRoute;
  name: string;
  icon: FlatIconName;
  pageTitle: string;
  metaDescription: string;
  cardIntro: string;
  cardBody: string;
  cardBullets: string[];
  headline: string;
  subhead: string;
  intro: string;
  items: { title: string; text: string }[];
  steps: [string, string, string];
  whoFor: string;
  goodToKnow: string;
}

export const services: Service[] = [
  {
    slug: "marketing",
    route: "/marketing",
    name: "Marketing",
    icon: "digital-marketing",
    pageTitle: "Marketing | AVALON MEDIA",
    metaDescription:
      "Marketing strategy and paid ads that put your business in front of the right people.",
    cardIntro: "A plan first. Then ads that reach the right people.",
    cardBody:
      "Most business owners try to be everywhere at once. We start with a plan, then run ads on Meta, Google and TikTok that speak to the people most likely to care.",
    cardBullets: [
      "Marketing strategy",
      "Ad copy and scripts",
      "Meta, Google and TikTok ads",
      "Plain performance reports",
    ],
    headline: "How to Get the Right People Asking About Your Business",
    subhead: "Hint: spending more on ads isn't it.",
    intro:
      "Most business owners try to be everywhere. We start with one question: who needs to hear about you, and what will make them care?",
    items: [
      {
        title: "Marketing Strategy",
        text: "A clear plan before a single naira is spent. We pick the goal, the audience and the message.",
      },
      { title: "Ad Copy and Scripts", text: "Words that sound like a person, not a brochure." },
      {
        title: "Meta Ads",
        text: "Ads on Facebook and Instagram that reach people where they already scroll.",
      },
      { title: "Google Ads", text: "Show up when someone is ready to buy." },
      {
        title: "TikTok Ads",
        text: "Short, honest video ads built for how people use TikTok.",
      },
      {
        title: "Performance Reporting",
        text: "Plain updates on what worked, what didn't and what we'll change.",
      },
    ],
    steps: [
      "We learn your business and your goal.",
      "We build the plan and the ads.",
      "We launch, watch the numbers and keep improving.",
    ],
    whoFor:
      "Businesses with a product or service that are ready to run paid ads and want someone to explain what's happening.",
    goodToKnow:
      "Your ad budget is paid straight to Meta, Google or TikTok from your own account. It's separate from our fee, so you always see where your money goes.",
  },
  {
    slug: "technology",
    route: "/technology",
    name: "Technology",
    icon: "web-development",
    pageTitle: "Technology | AVALON MEDIA",
    metaDescription:
      "AI video adverts, video editing and landing pages that make your business look sure of itself.",
    cardIntro: "AI and smart pages that make a small business look sure of itself.",
    cardBody:
      "Big brands look the same everywhere people find them. We help you do that without a big budget, with short AI video adverts and landing pages that turn a click into a conversation.",
    cardBullets: ["AI video adverts", "Promotional video editing", "Landing pages"],
    headline: "How to Look Like the Big Brand in Your Market",
    subhead: "You don't need their money. You need one thing they have.",
    intro:
      "The one thing is consistency. Same look, same voice, everywhere people find you. We use AI to make that fast and affordable.",
    items: [
      {
        title: "AI Video Adverts",
        text: "Short product and brand videos made with AI, built to stop the scroll, without the cost of a film crew.",
      },
      {
        title: "Promotional Video Editing",
        text: "We cut and polish your footage into clean, ready-to-post promos.",
      },
      {
        title: "Landing Pages",
        text: "One focused page that turns a click into a conversation.",
      },
    ],
    steps: [
      "You tell us what you're selling and who it's for.",
      "We make a first version and show it to you.",
      "You give feedback, we fix it, and it goes live when you approve it.",
    ],
    whoFor:
      "Product and service businesses that want to look polished online without hiring a full production team.",
    goodToKnow:
      "You see a draft and approve it before anything goes live. Nothing gets published without your yes.",
  },
  {
    slug: "design",
    route: "/design",
    name: "Design",
    icon: "graphic-design",
    pageTitle: "Design | AVALON MEDIA",
    metaDescription: "Graphics and ad creatives that earn trust at first glance.",
    cardIntro: "Visuals that make people trust you at first glance.",
    cardBody:
      "People judge a business in a few seconds. A messy flyer says you're not serious. We design clean, bold visuals so the first look does the work for you.",
    cardBullets: [
      "Graphics and promotional flyers",
      "Advertising creatives",
      "Product ad visuals",
      "Social media content design",
    ],
    headline: "How to Make Customers Trust You Before They Read a Word",
    subhead: "It happens fast. Most brands waste it.",
    intro:
      "People judge in a few seconds. A messy flyer or a copied look tells them you're not serious. We design so the first glance does the work.",
    items: [
      {
        title: "Graphics and Promotional Flyers",
        text: "Clean, bold designs for offers, launches and events.",
      },
      {
        title: "Advertising Creatives",
        text: "Visuals made to stop the scroll and make people curious.",
      },
      {
        title: "Product Ad Visuals",
        text: "Your product, shown the way it deserves to be seen.",
      },
      {
        title: "Social Media Content Design",
        text: "A steady look across your posts, so people know it's you.",
      },
    ],
    steps: [
      "We learn your brand and what you want people to feel.",
      "We design and share the first options.",
      "We refine them with you and hand over files ready to use.",
    ],
    whoFor: "Businesses whose products or services are good but whose visuals don't show it yet.",
    goodToKnow: "We design something that fits your business. We never copy another brand's look.",
  },
  {
    slug: "market-research",
    route: "/market-research",
    name: "Market Research",
    icon: "search-visibility",
    pageTitle: "Market Research | AVALON MEDIA",
    metaDescription: "Know your customers and competitors before you spend on ads.",
    cardIntro: "Know your customers before you spend a naira.",
    cardBody:
      "Guessing is expensive. We study your customers, your competitors and your market, so every idea starts with facts instead of hunches.",
    cardBullets: [
      "Customer and audience research",
      "Competitor review",
      "Customer review analysis",
      "A plain report with next steps",
    ],
    headline: "How to Know What Your Customers Want Before You Spend on Ads",
    subhead: "Most owners skip this step. Then they wonder why their ads flop.",
    intro:
      "Good ads start with good questions. Who is buying? Why do they pick one business over another? What are they tired of? We find out first.",
    items: [
      {
        title: "Customer and Audience Research",
        text: "Who buys, why they buy and what makes them hesitate.",
      },
      {
        title: "Competitor Review",
        text: "What other businesses in your space are saying, selling and advertising.",
      },
      {
        title: "Customer Review Analysis",
        text: "What people praise and complain about, in their own words.",
      },
      {
        title: "Findings Report",
        text: "A plain summary of what we found and what to do about it.",
      },
    ],
    steps: [
      "You tell us about your business and who you want to reach.",
      "We research your market, your competitors and your customers.",
      "We give you a clear report and the next steps.",
    ],
    whoFor:
      "Businesses launching something new, entering a new market, or running ads that aren't working and nobody knows why.",
    goodToKnow:
      "We only use information that is public, and we tell you where each finding came from. Anything we're guessing is marked as a guess.",
  },
  {
    slug: "seo-optimization",
    route: "/seo-optimization",
    name: "SEO Optimization",
    icon: "seo",
    pageTitle: "SEO Optimization | AVALON MEDIA",
    metaDescription: "Show up on Google when customers search for what you sell.",
    cardIntro: "Be the business people find when they search.",
    cardBody:
      "When someone searches for what you sell, you want to show up. We help Google understand your website and help your customers find it. It takes time, and we'll be honest about that.",
    cardBullets: [
      "Keyword research",
      "On-page SEO",
      "Technical site check",
      "Google Business Profile",
    ],
    headline: "How to Show Up When Customers Search for What You Sell",
    subhead: "Right now, someone is searching for you. They're finding someone else.",
    intro:
      "Google can only show what it understands. We make sure it understands your business, and that the people searching for it can find you.",
    items: [
      {
        title: "Keyword Research",
        text: "The exact words your customers type into Google.",
      },
      {
        title: "On-Page SEO",
        text: "Page titles, descriptions and content that both Google and people understand.",
      },
      {
        title: "Technical Site Check",
        text: "We find what's slowing your website down or hiding it from Google.",
      },
      {
        title: "Google Business Profile",
        text: "Help nearby customers find you on Google Maps and local search.",
      },
      {
        title: "Monthly Progress Reports",
        text: "Plain updates on what changed and what's next.",
      },
    ],
    steps: [
      "We check your website and what your competitors are doing.",
      "We fix what's holding you back and build on what's working.",
      "We track results every month and keep improving.",
    ],
    whoFor:
      "Businesses with a website, or about to build one, whose customers search online before they buy.",
    goodToKnow:
      "SEO takes time, usually months. Nobody can promise you the first spot on Google, and we won't.",
  },
];

export function getService(slug: ServiceSlug): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) {
    throw new Error(`Unknown service: ${slug}`);
  }
  return service;
}

export function servicePageHead(service: Service) {
  return {
    meta: [{ title: service.pageTitle }, { name: "description", content: service.metaDescription }],
  };
}
