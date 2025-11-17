"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';

declare global {
  interface Window {
    fbq: (...args: any[]) => void;
  }
}

export function CtaButton() {
  const handleCtaClick = () => {
    if (window.fbq) {
      window.fbq('track', 'InitiateCheckout');
    }
  };

  return (
    <Button 
      size="lg" 
      variant="accent" 
      className="text-base sm:text-lg font-bold px-8 py-6 sm:px-10 sm:py-7 rounded-full shadow-lg transition-all hover:scale-105 animate-pulse-neon"
      onClick={handleCtaClick}
      asChild
    >
      <Link href="https://www.ggcheckout.com/checkout/v2/IbgAIboPRpeoDC53MVT6">Sim, quero pomar em 21 dias</Link>
    </Button>
  );
}

export function FinalCtaButton() {
    const handleCtaClick = () => {
        if (window.fbq) {
            window.fbq('track', 'InitiateCheckout');
        }
    };

    return (
        <>
            <div className="text-center mb-4">
                <p className="text-2xl sm:text-4xl lg:text-5xl font-bold text-primary">
                R$ 19,90
                </p>
            </div>
            <Button 
                asChild 
                size="lg" 
                variant="accent" 
                className="text-base sm:text-xl font-bold px-8 py-6 sm:px-12 sm:py-8 rounded-full shadow-lg transition-all hover:scale-105 animate-pulse-neon"
                onClick={handleCtaClick}
            >
                <Link href="https://www.ggcheckout.com/checkout/v2/IbgAIboPRpeoDC53MVT6">Sim, quero pomar em 21 dias</Link>
            </Button>
        </>
    );
}

export function RecapCtaButton() {
    const handleCtaClick = () => {
        if (window.fbq) {
            window.fbq('track', 'InitiateCheckout');
        }
    };
    return (
        <Button 
            asChild 
            size="lg" 
            variant="accent" 
            className="text-lg sm:text-xl font-bold px-10 py-7 sm:px-12 sm:py-8 rounded-full shadow-lg transition-all hover:scale-105 animate-pulse-neon"
            onClick={handleCtaClick}
        >
            <Link href="https://www.ggcheckout.com/checkout/v2/IbgAIboPRpeoDC53MVT6">Sim, quero pomar em 21 dias</Link>
        </Button>
    )
}
