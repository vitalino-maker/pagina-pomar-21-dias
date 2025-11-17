import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '../ui/card';
import { AnimateOnScroll } from '../animate-on-scroll';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Star } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';
import { CtaButton } from '../cta-button';

const testimonials = [
  {
    id: 'testimonial-1',
    name: 'Lurdes',
    details: '62 anos, São Paulo',
    quote:
      'Cuida de um limoeiro cheio de frutos na varanda da sua casa, mostrando que dá para ter frutas frescas mesmo morando em pouco espaço',
    imageHint: 'woman smiling',
    testimonialImageId: 'testimonial-plant-1',
  },
  {
    id: 'testimonial-2',
    name: 'Marcelo',
    details: '47 anos, Goianésia',
    quote:
      'Cuida de um pé de banana no quintal de casa e agora ele pode colher suas próprias bananas frescas e naturais',
    imageHint: 'man smiling',
    testimonialImageId: 'testimonial-plant-2',
  },
  {
    id: 'testimonial-3',
    name: 'Jéssica',
    details: '39 anos, Ribeirão Preto',
    quote:
      'Criou um cantinho verde repleto de frutos saudáveis, colhendo com carinho tudo o que plantou.',
    imageHint: 'woman garden',
    testimonialImageId: 'testimonial-plant-3',
  },
  {
    id: 'testimonial-4',
    name: 'Érica',
    details: '38 anos, Fortaleza',
    quote:
      'Vê seus filhos aproveitando o sabor e a pureza das melancias sem agrotóxicos, colhidas diretamente do quintal',
    imageHint: 'woman with children',
    testimonialImageId: 'testimonial-plant-4',
  },
];

export function TestimonialsSection() {
  const allImages = PlaceHolderImages;

  const highlightText = (text: string) => {
    const parts = text.split('>>');
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <span key={index} className="text-primary font-semibold">{part}</span>;
      }
      return part;
    });
  };

  return (
    <section className="py-20 sm:py-32">
      <div className="container">
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Veja as frutíferas dos alunos depois de aplicar a <span className="text-primary">Poda Japonesa e o NPK Natural.</span>
          </h2>
        </AnimateOnScroll>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => {
            const avatarImage = allImages.find(img => img.id === testimonial.id);
            const testimonialImage = allImages.find(img => img.id === testimonial.testimonialImageId);
            return (
              <AnimateOnScroll 
                key={index} 
                animation="animate-in fade-in zoom-in-95"
                delay={`duration-${300 + index * 100}`}
                className="h-full"
              >
                <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                  {testimonialImage && (
                    <div className="relative w-full aspect-video">
                      <Image 
                        src={testimonialImage.imageUrl} 
                        alt={testimonialImage.description} 
                        fill
                        className="object-cover"
                        data-ai-hint={testimonialImage.imageHint}
                      />
                    </div>
                  )}
                  <CardContent className="flex flex-col flex-grow p-4 sm:p-6">
                      <div className="flex text-yellow-400 mb-2 sm:mb-4">
                          {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5" />)}
                      </div>
                    <p className="flex-grow text-foreground text-sm sm:text-base">“{highlightText(testimonial.quote)}”</p>
                    <div className="flex items-center mt-4 sm:mt-6">
                      <Avatar className="h-14 w-14 sm:h-16 sm:w-16 border-2 border-primary transition-transform hover:scale-110">
                        {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={testimonial.imageHint} />}
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="ml-3 sm:ml-4">
                        <p className="font-semibold text-foreground text-sm sm:text-base">{testimonial.name}</p>
                        <p className="text-xs sm:text-sm text-muted-foreground">{testimonial.details}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            );
          })}
        </div>
        <AnimateOnScroll animation="animate-in fade-in" className="mt-16 text-center">
          <CtaButton />
        </AnimateOnScroll>
      </div>
    </section>
  );
}
