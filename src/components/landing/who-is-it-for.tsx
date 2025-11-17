'use client';

import { CheckCircle2 } from 'lucide-react';
import { AnimateOnScroll } from '../animate-on-scroll';
import { Button } from '../ui/button';
import Link from 'next/link';
import { CtaButton } from '../cta-button';

const points = [
  'está cansado de folhas bonitas e quer finalmente colher frutos suculentos.',
  'tem pouco espaço, mas não quer abrir mão de ter um pomar produtivo em casa',
  'tentou de tudo e não aguenta mais se frustrar com métodos que não funcionam',
  'busca uma solução rápida e comprovada para ter frutos em apenas 21 dias',
  'sonha em comer frutas frescas, naturais e livres de agrotóxicos direto dos seus vasos',
  'acha que não tem ‘dedo verde’, mas quer uma técnica simples para colher resultados de verdade',
];

export function WhoIsItForSection() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container max-w-4xl">
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl font-headline">
            Para quem serve?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            O <span className="font-bold text-primary">Pomar 21 dias</span> serve para você que:
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll animation="animate-in fade-in" delay="duration-300" className="mt-12">
            <ul className="space-y-4">
                {points.map((point, index) => (
                    <li key={index} className="flex items-start gap-3 sm:gap-4 p-4 bg-card rounded-lg shadow-sm">
                        <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-1" />
                        <span className="text-base sm:text-lg text-muted-foreground">{point}</span>
                    </li>
                ))}
            </ul>
            <div className="mt-8 text-center bg-primary/10 text-primary font-semibold p-4 rounded-lg">
                <p className="text-sm sm:text-base">Se você se identifica com ao menos 2 itens acima, o <span className="font-bold">POMAR 21 DIAS</span> é para você</p>
            </div>
        </AnimateOnScroll>
        <AnimateOnScroll animation="animate-in fade-in" className="mt-16 text-center">
          <CtaButton />
        </AnimateOnScroll>
      </div>
    </section>
  );
}
