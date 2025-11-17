import { ShieldCheck } from 'lucide-react';
import { AnimateOnScroll } from '../animate-on-scroll';

export function GuaranteeSection() {
  return (
    <section className="py-20 sm:py-32 bg-secondary/50">
      <div className="container max-w-4xl">
        <AnimateOnScroll 
          animation="animate-in fade-in" 
          className="relative group p-1 bg-gradient-to-br from-green-200 via-green-400 to-primary rounded-2xl"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-green-600 rounded-xl blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
           <div className="relative flex flex-col md:flex-row items-center gap-8 sm:gap-12 bg-background/90 backdrop-blur-sm p-8 sm:p-10 md:p-12 rounded-xl border border-gray-700 shadow-lg">
              <div className="flex-shrink-0">
                <div className="relative p-4 bg-gradient-to-br from-green-900 via-green-800 to-green-700 rounded-full shadow-inner-light transition-transform duration-300 hover:scale-110">
                  <div className="absolute inset-0 rounded-full border border-white/20"></div>
                  <ShieldCheck className="relative h-20 w-20 sm:h-24 sm:w-24 text-white" style={{filter: 'drop-shadow(0 2px 5px rgba(0,255,100,0.5))'}} />
                </div>
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
                  PLANTE E COLHA OU NÃO PAGUE
                </h2>
                <p className="mt-4 text-base sm:text-lg text-muted-foreground">
                  Acreditamos tanto na eficácia da Poda Japonesa e do NPK Natural que oferecemos uma garantia sem complicação: você tem 21 dias para aplicar o método e ver os resultados. Se suas plantas não começarem a dar frutos maiores, mais suculentos e nutritivos nesse período, você não precisa pagar nada.
                </p>
                <p className="mt-4 text-base sm:text-lg text-muted-foreground">
                  Simples assim: ou você colhe frutos em 21 dias, ou devolvemos cada centavo. Sem perguntas, sem burocracia. Porque a sua satisfação é a nossa colheita.
                </p>
              </div>
           </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
