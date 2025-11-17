"use client";

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function Header() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const today = new Date();
    const formattedDate = format(today, "dd/MM/yyyy", { locale: ptBR });
    setCurrentDate(formattedDate);
  }, []);

  return (
    <div className="bg-primary text-primary-foreground py-3 text-center text-sm sm:text-base font-bold overflow-hidden">
      <div className="container relative">
        <div className="relative inline-block overflow-hidden">
            <span className="relative z-10">
                Mega Desconto Black Friday: de R$197 por apenas R$19,90! Acaba em: {currentDate}
            </span>
            <div className="absolute top-0 left-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full animate-shine-fast z-20"></div>
        </div>
      </div>
    </div>
  );
}
