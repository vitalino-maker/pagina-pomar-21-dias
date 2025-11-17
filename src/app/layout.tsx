import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { lora, montserrat } from './fonts';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Pomar 21 Dias',
  description: 'Descubra como ter frutos maiores e mais nutritivos em apenas 21 dias.',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`!scroll-smooth ${montserrat.variable} ${lora.variable}`}>
      <head>
        <link rel="preconnect" href="https://fast.wistia.com" />
        
        {/* Wistia Player & Embed Scripts */}
        <Script src="https://fast.wistia.com/player.js" strategy="beforeInteractive" />
        <Script src="https://fast.wistia.com/embed/4ydf4n9qo2.js" strategy="beforeInteractive" />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              wistia-player[media-id='4ydf4n9qo2']:not(:defined) { 
                background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/4ydf4n9qo2/swatch'); 
                display: block; 
                filter: blur(5px); 
                height: 100%;
                width: 100%;
                padding-top: 177.78%;
              }
            `,
          }}
        />
        
        {/* Facebook Pixel Script */}
        <Script
          id="fb-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '847012434733015');
              fbq('track', 'PageView');
            `,
          }}
        />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
