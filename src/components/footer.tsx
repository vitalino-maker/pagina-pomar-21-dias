import Link from 'next/link';
import { Instagram, Mail } from 'lucide-react';
import { Logo } from './logo';

export function Footer() {
  const year = new Date().getFullYear();
  const email = 'vitalinodigitalltda@gmail.com';
  const subject = encodeURIComponent('Contato sobre o Pomar 21 dias');
  const body = encodeURIComponent('Olá, gostaria de saber mais sobre o Pomar 21 dias!');
  const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex-shrink-0">
            <Logo />
          </div>
          <div className="flex items-center gap-4">
            <Link href="https://www.instagram.com/vtl.digitall/" target="_blank" rel="noopener noreferrer" className="text-secondary-foreground hover:text-primary transition-colors">
              <Instagram className="h-6 w-6" />
              <span className="sr-only">Instagram</span>
            </Link>
            <Link href={mailtoLink} className="text-secondary-foreground hover:text-primary transition-colors">
              <Mail className="h-6 w-6" />
              <span className="sr-only">Email</span>
            </Link>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border/50 text-center text-xs sm:text-sm text-muted-foreground">
            <p className='mb-2'>{email}</p>
          <p>&copy; {year} Pomar 21 Dias. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
