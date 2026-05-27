import { env } from "@/env";
import { cache } from "react";
import prisma from "./prisma";
import { PLANS } from "./pricing";

export type SubscriptionLevel = "free" | "pro" | "pro_plus";

export const getUserSubscriptionLevel = cache(
  async (userId: string): Promise<SubscriptionLevel> => {
    const subscription = await prisma.userSubscription.findUnique({
      where: {
        userId,
      },
    });

    if (!subscription || subscription.stripeCurrentPeriodEnd < new Date()) {
      return "free";
    }

    const plan = PLANS.find((p) => p.priceId === subscription.stripePriceId);

    if (plan) {
      return plan.id as SubscriptionLevel;
    }

    throw new Error("Invalid subscription");
  },
);
