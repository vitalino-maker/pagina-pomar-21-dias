'use client';

import { AnimateOnScroll } from '../animate-on-scroll';
import { Button } from '../ui/button';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { RecapCtaButton } from '../cta-button';

const items = [
    { name: 'Guia: Poda Japonesa', price: 'R$67,00' },
    { name: 'Guia: NPK Natural', price: 'R$67,00' },
    { name: 'BÔNUS 01: Adubação Japonesa', price: 'R$12,60' },
    { name: 'Bônus 02 - Segredos da frutificação acelerada', price: 'R$12,60' },
    { name: 'Bônus 03 - Árvores frutíferas em vasos', price: 'R$12,60' },
    { name: 'BÔNUS 04: Checklist do plantio a colheita em 21 dias', price: 'R$12,60' },
    { name: 'BÔNUS 05: Calendário das Frutíferas em vaso', price: 'R$12,60' },
];

export function RecapSection() {
  const totalValue = items.reduce((acc, item) => {
    const price = parseFloat(item.price.replace('R$', '').replace(',', '.'));
    return acc + price;
  }, 0);

  return (
    <section className="py-20 sm:py-32 bg-secondary">
      <div className="container max-w-3xl">
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl font-headline">
            Recapitulando tudo que você vai receber no <span className="text-primary">Pomar 21 dias</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll animation="animate-in fade-in" delay="duration-300">
            <div className="mt-12 bg-card p-6 sm:p-8 rounded-lg shadow-lg">
                <ul className="space-y-4">
                    {items.map(item => (
                        <li key={item.name} className="flex justify-between items-center text-base sm:text-lg">
                            <span className="flex items-center gap-3">
                                <Check className="h-5 w-5 sm:h-6 sm:w-6 text-green-500" />
                                <span className="text-muted-foreground">{item.name}</span>
                            </span>
                            <span className="font-semibold text-foreground line-through">{item.price}</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-border text-center">
                     <p className="text-lg sm:text-xl text-muted-foreground">No total isso tudo deveria custar <span className="font-bold text-destructive line-through">R$ {totalValue.toFixed(2).replace('.', ',')}</span>.</p>
                     <p className="mt-4 text-xl sm:text-2xl text-foreground">
                        Mas somente hoje, por conta da super promoção de{' '}
                        <span className="font-extrabold text-primary" style={{ textShadow: '0 0 8px hsl(var(--primary) / 0.7)' }}>
                            Black Friday
                        </span>
                        , você garante acesso completo ao <span className="text-primary font-bold">Pomar 21 dias</span> por apenas:
                    </p>
                     <p className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary mt-4">
                        R$19,90
                     </p>
                </div>
            </div>
        </AnimateOnScroll>

        <AnimateOnScroll animation="animate-in fade-in" className="mt-12 text-center">
          <RecapCtaButton />
          <p className="mt-4 text-xs sm:text-sm text-muted-foreground">A oferta de R$19,90 é válida somente hoje. A promoção Black Friday continua até 28/11 mas pelo valor de R$147,90. Se o botão não funcionar, a oferta de hoje (R$19,90) esgotou, Lamentamos.</p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
