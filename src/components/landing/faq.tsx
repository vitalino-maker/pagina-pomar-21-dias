import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { AnimateOnScroll } from '../animate-on-scroll';

const faqs = [
  {
    question: '1 - Meus primeiros frutos nasceram em apenas 10 dias, é normal?',
    answer:
      'Sim, isso é possível. A depender do estado atual da sua frutífera antes de você começar a seguir o nosso guia, os resultados podem aparecer mais rápido do que o esperado ao aplicar o passo a passo do Pomar 21 Dias.',
  },
  {
    question: '2 - Os frutos estão nascendo muito rápido e sobrecarregando minha frutífera, tem algo que eu possa fazer?',
    answer: 'Ficamos felizes com seus resultados! Se a frutificação estiver muito intensa, você pode fazer uma poda de raleio, retirando alguns dos frutos menores para que a planta concentre energia nos frutos restantes, tornando-os ainda maiores e mais fortes.',
  },
  {
    question: '3 - Preciso de ideias de novas receitas para não desperdiçar a quantidade de frutos que estão nascendo. Vocês têm alguma sugestão?',
    answer: 'Que ótima notícia! No nosso guia bônus "Segredos da Frutificação Acelerada", incluímos algumas receitas exclusivas para você aproveitar ao máximo sua colheita. São ideias criativas para usar seus frutos em doces, geleias e até pratos salgados.',
  },
  {
    question: '4 - Qual é a forma de pagamento do Pomar 21 dias?',
    answer: 'Aceitamos pagamento via Pix. É rápido, seguro e o acesso é liberado imediatamente após a confirmação.',
  },
  {
    question: '5 - O pagamento é seguro?',
    answer: 'Sim, 100% seguro. Utilizamos a maior e mais segura plataforma de pagamentos do Brasil, com criptografia de ponta a ponta para proteger seus dados. Sua compra é totalmente confidencial e segura.',
  },
  {
    question: '6 - Qual é o formato do material? São vídeos, e-books?',
    answer: 'Todo o conteúdo do Pomar 21 Dias é entregue em formato de e-books (livros digitais) de alta qualidade. O material foi cuidadosamente elaborado por nossa equipe de especialistas, incluindo Engenheiros Agrônomos, Botânicos e especialistas em Frutificação Natural, para garantir que você receba informações precisas, práticas e eficazes.',
  },
  {
    question: '7 - Como vou acessar o Material do Pomar 21 dias?',
    answer: 'O acesso ao material é enviado imediatamente para o e-mail que você cadastrou no momento da compra. Assim que o pagamento for confirmado, você receberá o link para acessar o guia e todos os bônus. Caso não encontre o e-mail na sua caixa de entrada, recomendamos verificar a pasta de spam.',
  },
  {
    question: '8 - O Pomar 21 dias Funciona para mim?',
    answer: 'O guia foi criado para qualquer pessoa que queira colher frutos em casa, independentemente do espaço ou da experiência. Se você se identifica com pelo menos duas das situações que descrevemos na seção "Para quem serve?", então o Pomar 21 Dias é para você.',
  },
  {
    question: '9 - Tem garantia?',
    answer: 'Sim! Oferecemos uma garantia incondicional de 21 dias. Se, por qualquer motivo, você não ficar satisfeito com os resultados, basta nos enviar um e-mail e devolveremos 100% do seu dinheiro, sem perguntas.',
  },
  {
    question: '10 - O guia serve para quem não tem experiência nenhuma com plantas?',
    answer: 'Com certeza! O Pomar 21 Dias foi pensado justamente para simplificar o cultivo. O passo a passo é visual e direto ao ponto, sem termos técnicos complicados. É a forma mais fácil de começar a colher frutos, mesmo que você nunca tenha cuidado de uma planta na vida.',
  },
  {
    question: '11 - E se eu me arrepender? A garantia de 21 dias funciona mesmo?',
    answer: 'Sim, funciona sem rodeios. É o nosso compromisso de risco zero. Se dentro de 21 dias você não estiver satisfeito, por qualquer que seja o motivo, é só mandar um único e-mail para nosso suporte e nós devolvemos todo o seu investimento na mesma hora. Sem letras miúdas.',
  },
];

export function FaqSection() {
  return (
    <section className="py-20 sm:py-32 bg-secondary">
      <div className="container max-w-4xl">
        <AnimateOnScroll animation="animate-in fade-in slide-in-from-bottom-12" className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Perguntas Frequentes
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll animation="animate-in fade-in" delay="duration-300" className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-card shadow-sm rounded-lg mb-4">
                <AccordionTrigger className="p-4 sm:p-6 text-base sm:text-lg font-medium text-left font-headline hover:no-underline text-start">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="p-4 sm:p-6 pt-0 text-sm sm:text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
