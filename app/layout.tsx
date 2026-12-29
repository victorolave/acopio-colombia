import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Analytics } from "@/components/analytics";
import { VolunteerLink } from "@/components/volunteer-callout";
import { AUTHOR, SITE_CLOSED } from "@/lib/sunset";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * El cierre también se dice FUERA del sitio. Un `<title>` que promete «Encuentra
 * centros de acopio cercanos» sigue ofreciendo un servicio vivo en el buscador y
 * en la vista previa de WhatsApp, y quien hace clic llega creyendo que hay un
 * mapa actualizado esperándolo.
 *
 * La portada y la metodología SÍ se indexan: su título ya dice la verdad. Las
 * fichas y el registro llevan su propio `noindex`.
 */
const title = SITE_CLOSED
  ? "Acopio Colombia: gracias por ayudar"
  : "Centros de Acopio Colombia | Ayuda terremoto 2026";
const description = SITE_CLOSED
  ? "Este sitio cerró y ya no publica centros de acopio. Así fue el mapa ciudadano que orientó donaciones tras el terremoto del 10 de agosto de 2026."
  : "Encuentra centros de acopio cercanos y conoce qué donaciones necesitan las comunidades afectadas por el terremoto del 10 de agosto de 2026.";

/** La ilustración de la despedida, para la vista previa al compartir el enlace. */
const preview = SITE_CLOSED
  ? [{ url: "/despedida.png", width: 1200, height: 630, alt: "Gracias por ayudar, Colombia" }]
  : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Acopio Colombia" },
  description,
  authors: [AUTHOR],
  creator: AUTHOR.name,
  openGraph: { type: "website", locale: "es_CO", siteName: "Acopio Colombia", title, description, images: preview },
  twitter: { card: SITE_CLOSED ? "summary_large_image" : "summary", title, description, images: preview },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0e5c4a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO">
      <body className="min-h-dvh flex flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-brand-700 focus:shadow"
        >
          Saltar al contenido
        </a>

        {/* La despedida empieza de noche: ahí la cabecera toma el color del cielo. */}
        <header className="sticky top-0 z-40 h-14 shrink-0 border-b border-ink-100 bg-white [body:has([data-farewell])_&]:border-transparent [body:has([data-farewell])_&]:bg-[#06191d]">
          {/* A ancho completo en escritorio para alinearse con la portada, que
              ahí es una app de mapa a pantalla completa. Con la cabecera centrada
              a 1152 px, en un monitor de 1920 el logo flotaba a 384 px del borde
              mientras el mapa empezaba a 24: parecían dos páginas distintas. */}
          <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 lg:max-w-none lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold text-ink-900 [body:has([data-farewell])_&]:text-white">
              <span
                aria-hidden="true"
                className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-sm text-white"
              >
                AC
              </span>
              <span>Acopio Colombia</span>
            </Link>
            <nav aria-label="Principal" className="flex items-center gap-1 text-sm">
              {/* La metodología sobrevive al cierre; la invitación a registrar,
                  no. Un enlace que lleva a un aviso de cierre no es navegación,
                  es una promesa que se retira tarde. */}
              {!SITE_CLOSED && (
                <Link
                  href="/registrar"
                  className="inline-flex min-h-11 items-center rounded-lg px-3 font-medium text-ink-700 hover:bg-ink-50"
                >
                  Registrar<span className="hidden sm:inline">&nbsp;centro</span>
                </Link>
              )}
              <Link
                href="/metodologia"
                className={`min-h-11 items-center rounded-lg px-3 font-medium text-ink-700 hover:bg-ink-50 [body:has([data-farewell])_&]:text-white [body:has([data-farewell])_&]:hover:bg-white/10 ${SITE_CLOSED ? "inline-flex" : "hidden sm:inline-flex"}`}
              >
                Metodología
              </Link>
            </nav>
          </div>
        </header>

        <main id="contenido" className="flex-1">
          {children}
        </main>

        {/* En las pantallas que ocupan todo el alto (la portada con mapa) el pie no
            es alcanzable en ningún tamaño, así que se oculta ahí y su aviso se
            muestra dentro del panel de la lista. En el resto de páginas se
            comporta normal. La despedida también lo oculta: trae su propio cierre
            con el crédito y el aviso de independencia. */}
        <footer className="mt-8 border-t border-ink-100 bg-white [body:has([data-farewell])_&]:hidden [body:has([data-fullscreen])_&]:hidden">
          <div className="mx-auto max-w-6xl space-y-3 px-4 py-8 text-sm text-ink-500">
            {!SITE_CLOSED && (
              <p className="rounded-lg bg-caution-50 px-3 py-2 text-caution-700">
                La información puede cambiar rápidamente durante la emergencia. Revisa la fecha de última
                actualización antes de desplazarte.
              </p>
            )}
            <p className="font-medium text-ink-700">
              Proyecto ciudadano independiente, creado por{" "}
              <a href={AUTHOR.url} className="underline underline-offset-2 hover:text-ink-900">
                {AUTHOR.name}
              </a>
              .
            </p>
            <p>
              Información recopilada de fuentes oficiales y organizaciones humanitarias. Este sitio no
              representa a ninguna entidad gubernamental.
            </p>
            <nav aria-label="Pie de página" className="flex flex-wrap gap-x-4 gap-y-1">
              <Link href="/metodologia" className="underline underline-offset-2 hover:text-ink-700">
                {SITE_CLOSED ? "Cómo verificábamos" : "Cómo verificamos"}
              </Link>
              {!SITE_CLOSED && (
                <>
                  <Link href="/registrar" className="underline underline-offset-2 hover:text-ink-700">
                    Registrar un centro
                  </Link>
                  <VolunteerLink className="underline underline-offset-2 hover:text-ink-700" />
                </>
              )}
            </nav>
          </div>
        </footer>

        <Analytics />
      </body>
    </html>
  );
}
