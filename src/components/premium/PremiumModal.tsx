"use client";

import { env } from "@/env";
import { useToast } from "@/hooks/use-toast";
import usePremiumModal from "@/hooks/usePremiumModal";
import { Check } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { createCheckoutSession } from "./actions";
import { PLANS } from "@/lib/pricing";

export default function PremiumModal() {
  const { open, setOpen } = usePremiumModal();

  const { toast } = useToast();

  const [loading, setLoading] = useState(false);

  async function handlePremiumClick(priceId: string) {
    try {
      setLoading(true);
      const redirectUrl = await createCheckoutSession(priceId);
      window.location.href = redirectUrl;
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(open) => {
        if (!loading) {
          setOpen(open);
        }
      }}
    >
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Resume Builder AI Premium</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <p>Get a premium subscription to unlock more features.</p>
          <div className="flex">
            {PLANS.map((plan) => (
              <div key={plan.id} className="flex w-1/2 flex-col space-y-5">
                <h3
                  className={`text-center text-lg font-bold ${
                    plan.variant === "premium"
                      ? "bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent"
                      : ""
                  }`}
                >
                  {plan.name}
                </h3>
                <ul className="list-inside space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="size-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handlePremiumClick(plan.priceId)}
                  disabled={loading}
                  variant={plan.variant}
                >
                  Get {plan.name}
                </Button>
                {plan.id === "pro" && <div className="mx-6 border-l" />}
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
