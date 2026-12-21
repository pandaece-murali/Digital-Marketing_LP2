
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PANDAeCe | Performance Marketing Agency",
  description:
    "PANDAeCe helps startups attract qualified leads through performance marketing, Google Ads, Meta Ads, conversion-focused websites, and marketing automation.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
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
        {/* Google Analytics 4 + Google Ads */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-KF30HKD6DG"
          strategy="afterInteractive"
        />

        <Script
          id="google-analytics-ads"
          strategy="afterInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){window.dataLayer.push(arguments);};

            window.gtag('js', new Date());

            window.gtag('config', 'G-KF30HKD6DG');
            window.gtag('config', 'AW-17011789341');
          `}
        </Script>

        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),
                dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-PRMX3V5C');
            `,
          }}
        />
        {/* End Google Tag Manager */}
      </head>

      <body className={inter.variable}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PRMX3V5C"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        {children}

        {/* PANDAeCe CRM Tracking */}
        <Script
          src="https://crm.pandaece.com/js/external-tracking.js"
          data-tracking-id="tk_c8115cbbe8574c6eb5fee47615eb895c"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
