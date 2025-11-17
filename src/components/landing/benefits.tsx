import { Scissors, Zap, GitMerge, Leaf } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { AnimateOnScroll } from '../animate-on-scroll';
import Link from 'next/link';
import { Logo } from '../logo';
import Image from 'next/image';
import { CtaButton } from '../cta-button';

const steps = [
  {
    image: 'https://i.imgur.com/siua1Iq.png',
    title: 'Passo 01: Corte Inteligente',
    description: 'Com a Poda Japonesa, elimine o desperdício de energia. Faça cortes estratégicos para parar de alimentar folhas e galhos inúteis, e redirecione toda a força da planta para onde importa: os frutos.',
  },
  {
    image: 'https://i.imgur.com/2wujTLL.png',
    title: 'Passo 02: Adube com NPK Natural',
    description: 'Aprenda a fazer um adubo orgânico potente em casa para nutrir sua planta com os ingredientes certos, garantindo que ela tenha a força necessária para uma frutificação abundante.',
  },
  {
    image: 'https://i.imgur.com/LmKZw36.png',
    title: 'Passo 03: Direcione a Energia',
    description: 'Use a técnica certa para guiar o fluxo de nutrientes. Com a planta bem nutrida, os nutrientes são enviados diretamente para os pontos de frutificação, acelerando o processo.',
  },
  {
    image: 'https://i.imgur.com/5odmh8d.png',
    title: 'Passo 04: Colha Resultados',
    description: 'Em 21 dias, veja seus frutos maiores e mais nutritivos. A planta agora está focada em frutificar, deixando para trás o desperdício com folhas e galhos desnecessários.',
  },
];

export function BenefitsSection() {
  return (
    <section className="bg-card pt-0 pb-20 sm:pb-32">
      <div className="container">
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl sm:text-2xl text-primary font-semibold">
            A boa notícia é que você pode solucionar tudo isso com o
          </h3>
          <div className="mt-4 flex justify-center">
            <Logo />
          </div>
          <h2 className="mt-8 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl font-headline">
            4 passos simples para transformar sua planta em um pomar produtivo em apenas 21 dias
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground uppercase font-bold tracking-widest text-primary">
            Corte Inteligente > Adube com NPK Natural > Direcione a Energia > Colha Resultados
          </p>
        </AnimateOnScroll>
        
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <AnimateOnScroll 
              key={step.title} 
              animation="animate-in fade-in zoom-in-95" 
              delay={`duration-${300 + index * 200}`}
            >
              <Card className="h-full text-center shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="relative w-full aspect-video">
                  <Image src={step.image} alt={step.title} fill className="object-cover"/>
                </div>
                <CardHeader>
                  <CardTitle className="mt-4 font-headline text-xl sm:text-2xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground">{step.description}</p>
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
