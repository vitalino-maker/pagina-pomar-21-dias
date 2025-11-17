import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { AnimateOnScroll } from '../animate-on-scroll';
import { PlayCircle } from 'lucide-react';
import { CtaButton } from '../cta-button';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-orchard');

  return (
    <section className="bg-background text-center pt-10 sm:pt-16">
      <div className="container z-10">
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" delay="duration-300" className="flex justify-center mb-8">
            <Image
                src="https://i.imgur.com/3jchiwP.png"
                alt="Pomar 21 Dias Logo"
                width={150}
                height={38}
                className="object-contain"
                priority
              />
        </AnimateOnScroll>
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" delay="duration-300">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl font-headline text-foreground">
            Descubra como ter <span className="text-primary">frutos maiores</span> e mais nutritivos em <span className="text-primary">apenas 21 dias</span>
          </h1>
        </AnimateOnScroll>
        
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" delay="duration-500">
          <p className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-foreground">
            A técnica milenar da Poda Japonesa e NPK Natural redireciona os nutrientes da planta 100% para seus frutos!
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll animation="animate-in fade-in" delay="duration-700" className="mt-8">
          <div className="relative max-w-xs mx-auto rounded-xl shadow-lg border-4 border-primary/20 overflow-hidden group aspect-[9/16]">
            <wistia-player media-id="4ydf4n9qo2" aspect="0.5625"></wistia-player>
          </div>
        </AnimateOnScroll>
        
        <AnimateOnScroll animation="animate-in fade-in zoom-in-95" delay="duration-900" className="mt-8 sm:mt-12">
          <CtaButton />
        </AnimateOnScroll>

        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" delay="duration-500">
          <p className="mt-8 max-w-3xl mx-auto text-lg sm:text-xl text-foreground">
            Com este guia prático, você aprende a transformar qualquer cantinho da sua casa em um pomar produtivo para colher frutas sem químicos, 100% naturais — mesmo sem precisar de quintal e sem nenhuma experiência em jardinagem. Perfeito pra quem mora em apartamento ou tem pouco espaço.
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
