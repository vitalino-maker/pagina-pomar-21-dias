import { Header } from '@/components/header';
import { HeroSection } from '@/components/landing/hero';
import dynamic from 'next/dynamic';
import { Footer } from '@/components/footer';
import { Skeleton } from '@/components/ui/skeleton';
import { TestimonialsSection } from '@/components/landing/testimonials';

const LoadingSkeleton = () => (
  <div className="container py-20">
    <Skeleton className="h-8 w-1/2 mx-auto" />
    <Skeleton className="h-4 w-1/3 mx-auto mt-4" />
    <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  </div>
);

const ProblemsSection = dynamic(() => import('@/components/landing/problems').then(mod => mod.ProblemsSection), { loading: () => <LoadingSkeleton /> });
const BenefitsSection = dynamic(() => import('@/components/landing/benefits').then(mod => mod.BenefitsSection), { loading: () => <LoadingSkeleton /> });
const BonusSection = dynamic(() => import('@/components/landing/bonus').then(mod => mod.BonusSection), { loading: () => <LoadingSkeleton /> });
const WhoIsItForSection = dynamic(() => import('@/components/landing/who-is-it-for').then(mod => mod.WhoIsItForSection), { loading: () => <LoadingSkeleton /> });
const RecapSection = dynamic(() => import('@/components/landing/recap').then(mod => mod.RecapSection), { loading: () => <LoadingSkeleton /> });
const GuaranteeSection = dynamic(() => import('@/components/landing/guarantee').then(mod => mod.GuaranteeSection), { loading: () => <LoadingSkeleton /> });
const HowToAccessSection = dynamic(() => import('@/components/landing/how-to-access').then(mod => mod.HowToAccessSection), { loading: () => <LoadingSkeleton /> });
const FaqSection = dynamic(() => import('@/components/landing/faq').then(mod => mod.FaqSection), { loading: () => <LoadingSkeleton /> });
const FinalCtaSection = dynamic(() => import('@/components/landing/final-cta').then(mod => mod.FinalCtaSection), { loading: () => <LoadingSkeleton /> });


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TestimonialsSection />
        <ProblemsSection />
        <BenefitsSection />
        <BonusSection />
        <WhoIsItForSection />
        <RecapSection />
        <GuaranteeSection />
        <HowToAccessSection />
        <FinalCtaSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
