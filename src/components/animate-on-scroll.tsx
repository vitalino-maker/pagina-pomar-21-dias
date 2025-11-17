"use client";

import { useRef, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AnimateOnScrollProps {
  children: ReactNode;
  className?: string;
  animation: string;
  delay?: string;
  as?: keyof JSX.IntrinsicElements;
  threshold?: number;
  triggerOnce?: boolean;
}

export function AnimateOnScroll({ 
  children, 
  className, 
  animation, 
  delay = 'duration-500', 
  as: Tag = 'div',
  threshold = 0.1,
  triggerOnce = true
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (triggerOnce) {
            observer.disconnect();
          }
        }
      },
      {
        rootMargin: '0px',
        threshold: threshold,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [triggerOnce, threshold]);

  return (
    <Tag
      ref={ref as any}
      className={cn(
        'transition-opacity',
        inView ? 'opacity-100' : 'opacity-0',
        inView ? animation : '',
        delay,
        className
      )}
    >
      {children}
    </Tag>
  );
}
