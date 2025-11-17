import Image from 'next/image';
import { AnimateOnScroll } from '../animate-on-scroll';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const bonuses = [
  {
    title: 'BÔNUS 01: Adubação Japonesa',
    image: 'https://i.imgur.com/nuCiEd4.png',
    description: 'Aprenda a preparar adubo natural japonês para revitalizar o solo, fortalecer suas plantas e garantir frutos mais saudáveis e nutritivos. Técnicas simples para resultados rápidos e sustentáveis, mesmo em espaços pequenos.',
    price: 'De R$37,90 por apenas',
  },
  {
    title: 'Bônus 02 - Segredos da frutificação acelerada',
    image: 'https://i.imgur.com/DkbuDQP.png',
    description: 'Ebook com os segredos e truques avançados para acelerar a frutificação em vasos. Inclui técnicas poco conhecidas e práticas testadas para maximizar a produção de frutos.',
    price: 'De R$37,90 por apenas',
  },
  {
    title: 'Bônus 03 - Árvores frutíferas em vasos',
    image: 'https://i.imgur.com/85ksUyX.png',
    description: 'Aprenda a cultivar árvores frutíferas em vasos e colha frutos frescos e naturais, mesmo em espaços pequenos. Ideal para quem quer ter um pomar em casa de forma prática e sustentável!',
    price: 'De R$37,90 por apenas',
  },
  {
    title: 'BÔNUS 04: Checklist do plantio a colheita em 21 dias',
    image: 'https://i.imgur.com/c5VrIRn.png',
    description: 'Uma lista de tarefas (que pode ser impresso) com o passo a passo para te guiar desde o plantio até a colheita em 21 dias. Inclui lembretes diários de tarefas essenciais, garantindo que nenhuma etapa seja esquecida.',
    price: 'De R$37,90 por apenas',
  },
  {
    title: 'BÔNUS 05: Calendário das Frutíferas em vaso',
    image: 'https://i.imgur.com/oLrQWDa.png',
    description: 'Um calendário detalhado que mostra quais frutas plantar em cada estação para garantir colheitas contínuas durante todo o ano. Inclui lembretes de rega, adubação e dicas sazonais específicas para árvores frutíferas cultivadas em vasos.',
    price: 'De R$37,90 por apenas',
  },
];

export function BonusSection() {
    const productGuideImage = PlaceHolderImages.find(img => img.id === 'product-guide-cover');

  return (
    <section className="relative py-20 sm:py-32 bg-primary">
      <div className="container relative z-10">
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl font-headline [text-shadow:0_0_8px_rgba(255,255,255,0.8)]">
            Veja tudo que você vai receber no Pomar 21 dias:
          </h3>
        </AnimateOnScroll>

        <div className="mt-12 flex flex-col md:flex-row items-start justify-center gap-8">
            <AnimateOnScroll as="div" animation="animate-in fade-in zoom-in-95" delay="duration-300" className="w-full max-w-[320px] mx-auto flex flex-col">
                <Image 
                    src="https://i.imgur.com/xgUUNYu.png"
                    alt="Guia: Poda Japonesa"
                    width={320}
                    height={569}
                    className="w-full h-auto shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 rounded-t-lg border object-cover"
                    style={{boxShadow: '0 0 8px 2px rgba(255, 255, 255, 0.7)'}}
                />
                <div className="bg-card text-card-foreground rounded-b-lg flex-grow flex flex-col">
                    <CardHeader className="pb-2 pt-4">
                      <CardTitle className="font-semibold tracking-tight font-headline text-primary text-lg text-center">Guia: Poda Japonesa</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 pb-2 flex-grow">
                      <p className="text-center text-muted-foreground text-sm">Descubra o segredo milenar da Poda Japonesa e transforme vasos comuns em pomares produtivos com um método simples e eficaz</p>
                    </CardContent>
                </div>
            </AnimateOnScroll>
             <AnimateOnScroll as="div" animation="animate-in fade-in zoom-in-95" delay="duration-300" className="w-full max-w-[320px] mx-auto flex flex-col">
                <Image 
                    src="https://i.imgur.com/rbF6Ot3.png"
                    alt="Guia: NPK Natural"
                    width={320}
                    height={569}
                    className="w-full h-auto shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 rounded-t-lg border object-cover"
                    style={{boxShadow: '0 0 8px 2px rgba(255, 255, 255, 0.7)'}}
                />
                <div className="bg-card text-card-foreground rounded-b-lg flex-grow flex flex-col">
                    <CardHeader className="pb-2 pt-4">
                      <CardTitle className="font-semibold tracking-tight font-headline text-primary text-lg text-center">Guia: NPK Natural</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 pb-2 flex-grow">
                      <p className="text-center text-muted-foreground text-sm">Aprenda a criar o NPK Natural Japonês, um adubo orgânico que transforma o solo em um super solo fértil, acelerando frutos e revelando folhas mais vivas e saudáveis.</p>
                    </CardContent>
                </div>
            </AnimateOnScroll>
        </div>
        
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" className="text-center mt-12 sm:mt-20">
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl font-headline [text-shadow_0_0_8px_rgba(255,255,255,0.8)]">
            Você também vai receber os bônus:
          </h3>
        </AnimateOnScroll>
        
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2 sm:gap-8">
          {bonuses.map((bonus, index) => (
            <AnimateOnScroll 
              key={`${bonus.title}-${index}`}
              animation="animate-in fade-in zoom-in-95" 
              delay={`duration-${300 + index * 100}`}
            >
              <Card className="h-full flex flex-col shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-card/90 text-card-foreground">
                <div className="relative w-full aspect-[9/16] bg-muted overflow-hidden">
                   <Image 
                    src={bonus.image} 
                    alt={bonus.title}
                    fill
                    className="object-cover"
                    data-ai-hint="ebook cover"
                    />
                    <div className="absolute top-4 right-[-3.5rem] sm:right-[-4rem] transform rotate-[15deg] bg-accent text-accent-foreground px-16 py-1 shadow-lg">
                        <div className="absolute top-0 left-0 w-full h-full bg-white/20 transform animate-shine"></div>
                        <p className="text-xs sm:text-sm font-bold whitespace-nowrap">
                            <span className="line-through">De R$27,90</span> por GRÁTIS
                        </p>
                    </div>
                </div>
                <div className="flex flex-col flex-grow p-4">
                  <CardHeader className="p-0">
                    <CardTitle className="font-headline text-primary text-xl sm:text-2xl">{bonus.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 flex-grow mt-2">
                    <p className="text-muted-foreground">{bonus.description}</p>
                  </CardContent>
                </div>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}