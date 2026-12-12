export type Tool = {
  name: string;
  slug: string;
  description: string;
  category: string;
  isLive: boolean;
};

export const tools: Tool[] = [
  {
    name: "Percentage Calculator",
    slug: "/percentage-calculator",
    description:
      "Calculate percentages, percentage change, and percentage difference.",
    category: "Calculators",
    isLive: false,
  },
  {
    name: "Discount Calculator",
    slug: "/discount-calculator",
    description: "Calculate sale price, discount amount, and savings.",
    category: "Calculators",
    isLive: false,
  },
  {
    name: "Age Calculator",
    slug: "/age-calculator",
    description: "Calculate exact age in years, months, and days.",
    category: "Date & Time",
    isLive: false,
  },
  {
    name: "GST Calculator",
    slug: "/gst-calculator",
    description: "Add or remove GST from any amount.",
    category: "Finance",
    isLive: false,
  },
  {
    name: "EMI Calculator",
    slug: "/emi-calculator",
    description: "Calculate monthly loan EMI and total interest.",
    category: "Finance",
    isLive: false,
  },
  {
    name: "Loan Calculator",
    slug: "/loan-calculator",
    description: "Calculate EMI for home, car, personal, and education loans.",
    category: "Finance",
    isLive: false,
  },
  {
    name: "Compound Interest Calculator",
    slug: "/compound-interest-calculator",
    description:
      "Calculate investment growth, total interest, and final amount with compounding.",
    category: "Finance",
    isLive: false,
  },
];
