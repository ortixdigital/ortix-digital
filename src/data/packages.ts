export const growthPackages = [
  {
    name: "Starter Growth",
    monthlyPrice: "₹15,000–₹25,000",
    description: "Start with one channel: basic SEO or social media management.",
    recommended: false,
    includes: [
      "Choose basic SEO or social media management",
      "Monthly content plan for your chosen channel",
      "Performance reporting for your chosen channel",
      "Monthly strategy review",
    ],
  },
  {
    name: "Business Growth",
    monthlyPrice: "₹30,000–₹55,000",
    description: "Combine SEO with paid campaigns on one ad platform.",
    recommended: true,
    includes: [
      "SEO and content strategy",
      "Management of either Google Ads or Meta Ads",
      "Social media creative production",
      "Conversion tracking for agreed actions",
      "Monthly SEO and campaign reporting",
    ],
  },
  {
    name: "Premium Growth",
    monthlyPrice: "₹60,000–₹1,20,000",
    description: "Coordinate SEO, paid ads and managed social media under one plan.",
    recommended: false,
    includes: [
      "SEO and paid advertising coordinated across the plan",
      "Ongoing social media management",
      "Creative and branding support across channels",
      "Cross-channel reporting and optimisation",
    ],
  },
] as const;

export const [starterGrowthStartingPrice] = growthPackages[0].monthlyPrice.split("–");
export const quotePlanOptions = [...growthPackages.map(({ name }) => name), "Custom scope / Not sure yet"];
