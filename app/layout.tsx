import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/lexend";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import MotionProvider from "@/components/MotionProvider";
import { hero } from "@/content/site";
import { ogImagem, siteNome, siteTitulo, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitulo,
    template: "%s | Mova Digital",
  },
  description: hero.descricao,
  applicationName: siteNome,
  alternates: { canonical: "/" },
  // Favicon e icone da Apple vem de app/favicon.ico, app/icon.svg e app/apple-icon.png (icone oficial da marca).
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteNome,
    title: siteTitulo,
    description: hero.descricao,
    // Mesma imagem de compartilhamento do site atual em Framer.
    images: [ogImagem],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitulo,
    description: hero.descricao,
    images: [ogImagem.url],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f8f1e6",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="fundo-difuso" aria-hidden="true" />
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <MotionProvider>
          <SmoothScroll />
          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
        </MotionProvider>
        {/* Microsoft Clarity (projeto qpoohcvay2): carrega depois que a pagina fica interativa. */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "qpoohcvay2");`}
        </Script>
      </body>
    </html>
  );
}
