import { env } from "@/env";

export interface Plan {
  id: string;
  name: string;
  priceId: string;
  features: string[];
  variant: "default" | "premium";
}

export const PLANS: Plan[] = [
  {
    id: "pro",
    name: "Premium",
    priceId: env.NEXT_PUBLIC_STRIPE_PRICE_ID_PRO_MONTHLY,
    features: ["AI tools", "Up to 3 resumes"],
    variant: "default",
  },
  {
    id: "pro_plus",
    name: "Premium Plus",
    priceId: env.NEXT_PUBLIC_STRIPE_PRICE_ID_PRO_PLUS_MONTHLY,
    features: ["Infinite resumes", "Design customizations"],
    variant: "premium",
  },
];
