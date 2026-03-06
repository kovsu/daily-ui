"use client";

import { Lock } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const formatCardNumber = (value: string) => {
  const digits = value.replaceAll(/\D/g, "").slice(0, 16);
  return digits.replaceAll(/(.{4})/g, "$1 ").trim();
};

const formatExpiry = (value: string) => {
  const digits = value.replaceAll(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
};

const detectCardType = (
  number: string
): "visa" | "mastercard" | "amex" | null => {
  const digits = number.replaceAll(/\D/g, "");
  if (digits.startsWith("4")) {
    return "visa";
  }
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) {
    return "mastercard";
  }
  if (/^3[47]/.test(digits)) {
    return "amex";
  }
  return null;
};

const CardLogo = ({
  type,
}: {
  type: "visa" | "mastercard" | "amex" | null;
}) => {
  if (type === "visa") {
    return (
      <span className="text-[11px] font-bold tracking-wider text-white/90 italic">
        VISA
      </span>
    );
  }
  if (type === "mastercard") {
    return (
      <div className="flex items-center -space-x-1.5">
        <div className="h-4 w-4 rounded-full bg-red-500/80" />
        <div className="h-4 w-4 rounded-full bg-amber-400/80" />
      </div>
    );
  }
  if (type === "amex") {
    return (
      <span className="text-[10px] font-bold tracking-wider text-white/90">
        AMEX
      </span>
    );
  }
  return <div className="h-4 w-6 rounded-sm bg-white/20" />;
};

export const CheckoutForm = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);

  const cardType = detectCardType(cardNumber);
  const displayNumber = cardNumber || "0000 0000 0000 0000";
  const displayName = cardName || "YOUR NAME";
  const displayExpiry = expiry || "MM/YY";

  return (
    <div className="w-full max-w-sm px-4 py-8">
      {/* Card Preview */}
      <div className="mb-8" style={{ perspective: "1000px" }}>
        <div
          className="relative h-[200px] w-full transition-transform duration-500"
          style={{
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950
                       dark:from-zinc-700 dark:to-zinc-900
                       p-5 text-white shadow-lg"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                {/* Chip */}
                <div className="h-8 w-10 rounded-md bg-gradient-to-br from-amber-300/80 to-amber-500/60" />
                <CardLogo type={cardType} />
              </div>

              <div className="space-y-4">
                <p className="font-mono text-[17px] tracking-[0.15em] text-white/90">
                  {displayNumber}
                </p>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-white/40">
                      Card Holder
                    </p>
                    <p className="text-xs font-medium uppercase tracking-wider text-white/80">
                      {displayName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] uppercase tracking-wider text-white/40">
                      Expires
                    </p>
                    <p className="font-mono text-xs text-white/80">
                      {displayExpiry}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950
                       dark:from-zinc-700 dark:to-zinc-900
                       shadow-lg"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div className="mt-6 h-10 w-full bg-zinc-950/60" />
            <div className="mt-5 px-5">
              <div className="flex items-center justify-end rounded bg-zinc-200/20 px-3 py-2">
                <span className="font-mono text-sm tracking-wider text-white/80">
                  {cvv || "***"}
                </span>
              </div>
              <p className="mt-2 text-right text-[9px] text-white/40">CVV</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-1.5">
          <Label
            htmlFor="card-number"
            className="text-xs text-zinc-500 dark:text-zinc-400"
          >
            Card Number
          </Label>
          <Input
            id="card-number"
            type="text"
            inputMode="numeric"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
            onFocus={() => setIsFlipped(false)}
            className="h-9 border-zinc-200 bg-white text-[13px] font-mono tracking-wider
                       placeholder:text-zinc-400 placeholder:tracking-wider
                       dark:border-white/10 dark:bg-white/5
                       dark:text-zinc-200 dark:placeholder:text-zinc-600
                       focus-visible:ring-blue-500/30"
          />
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="card-name"
            className="text-xs text-zinc-500 dark:text-zinc-400"
          >
            Cardholder Name
          </Label>
          <Input
            id="card-name"
            type="text"
            placeholder="John Doe"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            onFocus={() => setIsFlipped(false)}
            className="h-9 border-zinc-200 bg-white text-[13px]
                       placeholder:text-zinc-400
                       dark:border-white/10 dark:bg-white/5
                       dark:text-zinc-200 dark:placeholder:text-zinc-600
                       focus-visible:ring-blue-500/30"
          />
        </div>

        <div className="flex gap-3">
          <div className="flex-1 space-y-1.5">
            <Label
              htmlFor="expiry"
              className="text-xs text-zinc-500 dark:text-zinc-400"
            >
              Expiry Date
            </Label>
            <Input
              id="expiry"
              type="text"
              inputMode="numeric"
              placeholder="MM/YY"
              value={expiry}
              onChange={(e) => setExpiry(formatExpiry(e.target.value))}
              onFocus={() => setIsFlipped(false)}
              className="h-9 border-zinc-200 bg-white text-[13px] font-mono
                         placeholder:text-zinc-400
                         dark:border-white/10 dark:bg-white/5
                         dark:text-zinc-200 dark:placeholder:text-zinc-600
                         focus-visible:ring-blue-500/30"
            />
          </div>
          <div className="w-24 space-y-1.5">
            <Label
              htmlFor="cvv"
              className="text-xs text-zinc-500 dark:text-zinc-400"
            >
              CVV
            </Label>
            <Input
              id="cvv"
              type="text"
              inputMode="numeric"
              placeholder="123"
              value={cvv}
              onChange={(e) =>
                setCvv(e.target.value.replaceAll(/\D/g, "").slice(0, 4))
              }
              onFocus={() => setIsFlipped(true)}
              onBlur={() => setIsFlipped(false)}
              className="h-9 border-zinc-200 bg-white text-[13px] font-mono
                         placeholder:text-zinc-400
                         dark:border-white/10 dark:bg-white/5
                         dark:text-zinc-200 dark:placeholder:text-zinc-600
                         focus-visible:ring-blue-500/30"
            />
          </div>
        </div>

        {/* Divider + total */}
        <div className="flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-white/10">
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            Total
          </span>
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            $49.00
          </span>
        </div>

        <Button
          type="submit"
          className="w-full h-9 text-sm bg-[#1864FF] text-white hover:bg-[#0f52d9]
                     dark:bg-[#709EFF] dark:text-[#0a0a0a] dark:hover:bg-[#4d8aff]"
        >
          <Lock className="mr-1.5 h-3 w-3" />
          Pay $49.00
        </Button>
      </form>

      <p className="mt-4 text-center text-[11px] text-zinc-400 dark:text-zinc-600">
        Your payment info is encrypted and secure.
      </p>
    </div>
  );
};
