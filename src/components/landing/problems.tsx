import Image from 'next/image';
import { AnimateOnScroll } from '../animate-on-scroll';

export function ProblemsSection() {
  return (
    <section className="py-20 sm:py-32 bg-secondary overflow-x-hidden">
      <div className="container">
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl font-headline">
            Você não aguenta mais ver suas plantas cheias de folhas, <span className="text-primary">sem um único fruto?</span>
          </h2>
        </AnimateOnScroll>
        
        <AnimateOnScroll animation="animate-in fade-in" delay="duration-300" className="mt-16 text-center">
          <Image
            src="https://i.imgur.com/I0YZQNY.png"
            alt="Mulher frustrada com planta sem frutos"
            width={800}
            height={514}
            className="mx-auto rounded-lg w-full h-auto max-w-2xl"
            data-ai-hint="frustrated woman plant"
          />
        </AnimateOnScroll>

        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" delay="duration-500" className="max-w-3xl mx-auto text-center bg-primary text-primary-foreground p-6 sm:p-8 rounded-lg shadow-lg">
          <h3 className="text-2xl sm:text-3xl font-bold font-headline">
            Calma, isso tudo só está acontecendo por esses 6 motivos:
          </h3>
          <ul className="mt-4 space-y-2 text-left text-sm sm:text-base list-disc list-inside">
            <li>Sua planta está jogando nutrientes fora com folhas e galhos.</li>
            <li>Você está focando no crescimento geral, não na frutificação.</li>
            <li>Poda comum corta, mas não direciona a energia da planta.</li>
            <li>Você está seguindo métodos que não foram feitos para dar frutos rápidos.</li>
            <li>Os guias comuns não servem para espaços pequenos e vasos.</li>
            <li>Ninguém te ensinou que a poda precisa ser estratégica.</li>
          </ul>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
