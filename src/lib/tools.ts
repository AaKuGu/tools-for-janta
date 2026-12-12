export type Tool = {
  name: string;
  slug: string;
  description: string;
  category: string;
  isLive: boolean;
};

export const tools: Tool[] = [
  { name: "Text Behind Image Maker", slug: "/text-behind-image", description: "Create layered typography with photos and transparent foregrounds.", category: "Image Tools", isLive: true },
  {
    name: "Percentage Calculator",
    slug: "/percentage-calculator",
    description:
      "Calculate percentages, percentage change, and percentage difference.",
    category: "Calculators",
    isLive: true,
  },
  {
    name: "Discount Calculator",
    slug: "/discount-calculator",
    description: "Calculate sale price, discount amount, and savings.",
    category: "Calculators",
    isLive: true,
  },
  {
    name: "Age Calculator",
    slug: "/age-calculator",
    description: "Calculate exact age in years, months, and days.",
    category: "Date & Time",
    isLive: true,
  },
  {
    name: "GST Calculator",
    slug: "/gst-calculator",
    description: "Add or remove GST from any amount.",
    category: "Finance",
    isLive: true,
  },
  {
    name: "EMI Calculator",
    slug: "/emi-calculator",
    description: "Calculate monthly loan EMI and total interest.",
    category: "Finance",
    isLive: true,
  },
  {
    name: "Loan Calculator",
    slug: "/loan-calculator",
    description: "Calculate EMI for home, car, personal, and education loans.",
    category: "Finance",
    isLive: true,
  },
  {
    name: "Compound Interest Calculator",
    slug: "/compound-interest-calculator",
    description:
      "Calculate investment growth, total interest, and final amount with compounding.",
    category: "Finance",
    isLive: true,
  },
];
