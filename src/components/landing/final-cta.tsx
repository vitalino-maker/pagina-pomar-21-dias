import Link from 'next/link';
import { Button } from '../ui/button';
import { AnimateOnScroll } from '../animate-on-scroll';
import { FinalCtaButton } from '../cta-button';

export function FinalCtaSection() {
  return (
    <section id="cta" className="py-20 sm:py-32 bg-gradient-to-b from-background to-secondary">
      <div className="container max-w-3xl text-center">
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl font-headline">
            Uma Conversa Séria Sobre Seu Pomar dos Sonhos:
          </h2>
          <div className="mt-6 text-base sm:text-lg text-foreground space-y-4">
            <p>Vamos falar de verdade, sem rodeios. Você chegou até aqui porque quer mudar.</p>
            <p>Quer colher frutos suculentos em casa, mesmo com pouco espaço. Quer finalmente ver suas plantas darem resultado.</p>
            <p className="font-bold">Mas se você não agir agora, o que vai acontecer?</p>
            <ul className="list-disc list-inside text-left max-w-xl mx-auto space-y-2 text-foreground text-sm sm:text-base">
                <li>Você vai continuar vendo folhas e galhos tomarem conta, enquanto os frutos nunca chegam.</li>
                <li>Vai continuar jogando dinheiro em adubos que prometem milagres e só entregam frustração.</li>
                <li>Sua esperança de colher frutas frescas, livres de agrotóxicos, vai ficar cada vez mais distante.</li>
                <li>O espaço que você tem vai continuar sendo desperdiçado em plantas que não produzem.</li>
                <li>E o pior: aquela sensação de impotência e de não ter o ‘dedo verde’ vai só aumentar.</li>
            </ul>
             <p className="font-bold mt-6">Não se engane. Se você não mudar o método, nada vai mudar.</p>
             <p>Mas você tem uma chance agora: aplicar a técnica milenar da Poda Japonesa e NPK Natural, e em apenas 21 dias, transformar frustração em colheita. Uma técnica que não depende de espaço, talento ou sorte — apenas dos passos certos.</p>
             <p className="text-lg sm:text-xl font-bold">A decisão é sua. Continuar na mesma ou finalmente colher os frutos que você merece.</p>
          </div>
        </AnimateOnScroll>

         <AnimateOnScroll animation="animate-in fade-in zoom-in-95" delay="duration-300" className="mt-12">
           <FinalCtaButton />
          <p className="mt-4 text-xs sm:text-sm text-muted-foreground">A oferta de R$19,90 é válida somente hoje. A promoção Black Friday continua até 28/11 mas pelo valor de R$147,90. Se o botão não funcionar, a oferta de hoje (R$19,90) esgotou, Lamentamos.</p>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground">Compra 100% segura. Garantia de 21 dias.</p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
