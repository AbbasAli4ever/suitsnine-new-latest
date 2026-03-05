import type { Metadata } from "next";
import { Inter, Libre_Caslon_Text, Unbounded, Open_Sans } from "next/font/google";
import "./globals.css";
import AOSInit from "@/components/AOSInit";
import { Navbar } from "@/components/Navbar";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const libreCaslon = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre-caslon",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-unbounded",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "Suitsnine - Payment Recovery Solutions",
  description: "Suitsnine helps businesses recover lost payments efficiently and effectively.",
  icons: {
    icon: "/suitfav.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script id="google-tag-manager" strategy="afterInteractive">{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-WQR7N8L5');
        `}</Script>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-GPYD2VR74C" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-GPYD2VR74C');
        `}</Script>
        <Script id="meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '2265877460608123');
          fbq('track', 'PageView');
        `}</Script>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-XC2V8MCWSG" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XC2V8MCWSG');
        `}</Script>
      </head>
      <body
        className={`${inter.variable} ${libreCaslon.variable} ${unbounded.variable} ${openSans.variable}`}
      >
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WQR7N8L5"
            height="0" width="0" style={{display: 'none', visibility: 'hidden'}}></iframe>
        </noscript>
        <noscript>
          <img height="1" width="1" style={{display: 'none'}}
            src="https://www.facebook.com/tr?id=2265877460608123&ev=PageView&noscript=1"
          />
        </noscript>
        <AOSInit />
        <Navbar />
        {children}
      </body>
    </html>
  );
}