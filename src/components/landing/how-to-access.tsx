'use client';

import { Mail, BookOpen, CheckCircle } from 'lucide-react';
import { AnimateOnScroll } from '../animate-on-scroll';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import Link from 'next/link';
import { CtaButton } from '../cta-button';

const accessSteps = [
  {
    icon: <Mail className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />,
    title: 'Acesse seu e-mail',
    description: 'Você receberá um e-mail com o Pomar 21 dias. Basta clicar no email e acessar na hora.',
  },
  {
    icon: <BookOpen className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />,
    title: 'Acesse o guia',
    description: 'Você vai receber todo passo a passo do Pomar 21 dias na plataforma.',
  },
  {
    icon: <CheckCircle className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />,
    title: 'Tudo pronto para colher',
    description: 'Todo material do Pomar 21 dias é muito fácil de seguir, basta aplicar e começar a ver resultados.',
  },
];

export function HowToAccessSection() {
  return (
    <section className="py-20 sm:py-32 bg-card">
      <div className="container max-w-4xl">
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" className="text-center">
            <p className="text-base sm:text-lg font-bold text-primary">Você vai receber o Pomar 21 dias imediatamente no seu e-mail</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline mt-2">
            Três simples passos para acessar...
          </h2>
        </AnimateOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {accessSteps.map((step, index) => (
            <AnimateOnScroll
              key={step.title}
              animation="animate-in fade-in zoom-in-95"
              delay={`duration-${300 + index * 100}`}
            >
              <Card className="h-full text-center shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 p-3 sm:p-4 rounded-full w-fit">
                    {step.icon}
                  </div>
                  <CardTitle className="mt-4 font-headline text-xl sm:text-2xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm sm:text-base">{step.description}</p>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
        <AnimateOnScroll animation="animate-in fade-in" className="mt-16 text-center">
          <CtaButton />
        </AnimateOnScroll>
      </div>
    </section>
  );
}
