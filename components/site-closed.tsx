import { Ancizar_Sans, Ancizar_Serif } from "next/font/google";
import Link from "next/link";
import { ChivaPlan } from "@/components/farewell/chiva-plan";
import styles from "@/components/farewell/farewell.module.css";
import { ClosedSign, DonatedBag, StackedBoxes, Telephone } from "@/components/farewell/keepsakes";
import { Scene } from "@/components/farewell/scene";
import { WindowMap } from "@/components/farewell/window-map";
import POINTS from "@/components/farewell/windows.json";
import { AUTHOR, REPO_URL, REUSE_GUIDE_URL } from "@/lib/sunset";
import { cn } from "@/lib/utils";

/* Ancízar es la familia tipográfica de la Universidad Nacional de Colombia. Se
   carga solo aquí: el resto del sitio sigue con la del sistema. Sin precarga, porque
   las rutas importan este componente también con el sitio abierto, y ahí esos
   44 kB le sobrarían a quien busca un centro con mala señal. */
const serif = Ancizar_Serif({ subsets: ["latin"], weight: "800", variable: "--font-farewell-serif", preload: false });
const sans = Ancizar_Sans({ subsets: ["latin"], variable: "--font-farewell-sans", preload: false });

/**
 * La despedida del sitio, y lo que responde cualquier URL que antes publicaba
 * centros.
 *
 * No es un 404: quien llega desde un enlace guardado o compartido trae una
 * pregunta concreta —«¿sigue abierto este acopio?»— y la respuesta honesta es
 * «ya no lo sabemos», no el vacío.
 *
 * Tampoco muestra los últimos datos «por si sirven», que es la tentación obvia
 * y justo lo que `DATOS.md` prohíbe: una dirección sin revalidar manda gente a
 * una bodega cerrada. Por eso el aviso está en la primera pantalla, antes de
 * cualquier historia: esto puede ser una despedida, pero primero tiene que
 * evitar un viaje en vano.
 */
export function SiteClosed() {
  return (
    <div data-farewell className={cn(styles.page, serif.variable, sans.variable)}>
      <section className={cn(styles.night, "relative min-h-[calc(100svh-3.5rem)] overflow-hidden")}>
        <Scene time="night" className={cn(styles.scene, "h-[54%] lg:h-full")} />
        <div className="relative px-5 pb-[50svh] pt-10 md:px-[6vw] md:pt-[9vh] lg:pb-80">
          {/* La firma va como el crédito de un cartel: sola en el cielo, frente al título. */}
          <div className="md:flex md:items-start md:justify-between md:gap-8">
            <h1 className={cn(styles.display, "max-w-[9em] text-[clamp(3.25rem,6.6vw,6rem)]")}>
              Gracias por ayudar, Colombia
            </h1>
            <p className="mt-7 shrink-0 text-lg leading-tight md:mt-1.5 md:text-right lg:text-[1.375rem]">
              Un proyecto de
              <a
                href={AUTHOR.url}
                className={cn(
                  styles.display,
                  "block py-1.5 text-[clamp(2.25rem,4vw,3.75rem)] decoration-2 underline-offset-[0.18em] hover:underline",
                )}
              >
                {AUTHOR.name}
              </a>
            </p>
          </div>
          <p className="mt-6 max-w-[34rem] text-xl leading-snug md:text-[1.375rem]">
            Este sitio cerró y ya no publica centros de acopio. Si guardaste una dirección de aquí,
            confírmala con la entidad responsable antes de llevar donaciones.
          </p>
          <p className="mt-5 text-lg font-semibold">
            <a href="#ayudar-hoy" className={cn(styles.link, "inline-flex min-h-11 items-center")}>
              Ver los canales oficiales
            </a>
          </p>
        </div>
      </section>

      <section className="grid items-center gap-x-16 gap-y-10 px-5 py-20 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:px-[6vw] md:py-28">
        <div>
          <h2 className={cn(styles.display, "text-[clamp(2.5rem,5vw,4.25rem)]")}>
            {POINTS.length} ventanas encendidas
          </h2>
          <div className="mt-6 max-w-[32rem] space-y-4 text-xl leading-relaxed text-[#d5e6db]">
            <p>
              El 10 de agosto de 2026, el día del terremoto, este mapa empezó con una pregunta:
              ¿dónde puedo llevar ayuda?
            </p>
            <p>
              Cada ventana es un centro de acopio que estuvo publicado aquí, en Bogotá y 26
              departamentos. Detrás de cada una había gente recibiendo ayuda para otra gente.
            </p>
          </div>
        </div>
        <div className={styles.lights}>
          <WindowMap className="mx-auto h-auto w-full max-w-[34rem]" />
        </div>
      </section>

      <section className={cn(styles.dusk, "px-5 pb-40 pt-16 md:px-[6vw] md:pb-56 md:pt-24")}>
        <p
          className={cn(
            styles.display,
            "max-w-[19em] text-[clamp(2.1rem,5vw,4.25rem)] !leading-[1.16]",
          )}
        >
          Gracias a quien <Kept word="donó,"><DonatedBag className={styles.keepsake} /></Kept> a quien
          cargó <Kept word="cajas,"><StackedBoxes className={styles.keepsake} /></Kept> a quien contestó
          el <Kept word="teléfono"><Telephone className={styles.keepsake} /></Kept> y a quien avisó que un
          centro había <Kept word="cerrado."><ClosedSign className={styles.keepsake} /></Kept>
        </p>
        <p className="mt-10 text-xl md:text-2xl">
          Y un abrazo a las familias que perdieron a alguien.
        </p>
      </section>

      <section className={cn(styles.dawn, styles.sunrise, "relative overflow-hidden")}>
        <Scene time="dawn" className={cn(styles.scene, "h-[26rem] md:h-[52rem]")} />
        <div className="relative px-5 pb-[25rem] pt-16 md:px-[6vw] md:pb-[40rem] md:pt-20">
          <div id="ayudar-hoy" className="scroll-mt-24">
            <h2 className={cn(styles.display, "text-[clamp(2rem,3.4vw,3rem)]")}>Si quieres ayudar hoy</h2>
            <p className="mt-4 max-w-[30rem] text-lg leading-relaxed">
              La información vigente la tienen las entidades que coordinan la atención y la
              recuperación.
            </p>
            <ul className="mt-3 text-lg font-semibold">
              <Item href="https://portal.gestiondelriesgo.gov.co">Unidad Nacional para la Gestión del Riesgo</Item>
              <Item href="https://www.cruzrojacolombiana.org">Cruz Roja Colombiana</Item>
            </ul>
          </div>
        </div>
      </section>

      <section
        id="codigo-abierto"
        className="grid scroll-mt-14 items-center gap-x-16 gap-y-12 bg-[var(--ground)] px-5 pb-24 pt-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:px-[6vw] md:pb-36 md:pt-16"
      >
        <div>
          <h2 className={cn(styles.display, "max-w-[11em] text-[clamp(2.5rem,5vw,4.25rem)]")}>
            Código abierto, por si hace falta
          </h2>
          <div className="mt-6 max-w-[34rem] space-y-4 text-xl leading-relaxed text-[#d5e6db]">
            <p>
              Ojalá nadie vuelva a necesitar este mapa. Si llega otra emergencia, aquí están los
              planos: puedes copiarlos, adaptarlos y publicarlos gratis y sin pedir permiso. La
              licencia MIT solo pide conservar su aviso.
            </p>
            <p>
              Trae el mapa, el buscador, el registro de centros y las reglas para verificarlos. Los
              centros de este terremoto no sirven para otro: empieza con los tuyos.
            </p>
          </div>
          <ul className="mt-5 text-lg font-semibold">
            <Item href={REPO_URL}>Ver el código en GitHub</Item>
            <Item href={REUSE_GUIDE_URL}>Guía para usarlo en otra emergencia</Item>
            <Item href="/metodologia">Cómo verificábamos cada centro</Item>
          </ul>
        </div>
        <ChivaPlan className="mx-auto h-auto w-full max-w-[36rem]" />
      </section>

      <footer className="grid items-end gap-x-16 gap-y-6 bg-[var(--ground)] px-5 pb-12 pt-6 md:grid-cols-[auto_minmax(0,30rem)] md:justify-between md:px-[6vw] md:pb-16">
        <p className={cn(styles.display, "text-[clamp(2.5rem,7.2vw,6rem)]")}>
          <span className="block text-[0.42em] leading-tight tracking-normal">Este mapa lo hizo</span>
          <a href={AUTHOR.url} className={styles.link}>
            {AUTHOR.name}
          </a>
        </p>
        <p className="text-lg leading-relaxed text-[#d5e6db]">
          Con el aporte de{" "}
          <a href={`${REPO_URL}/graphs/contributors`} className={styles.link}>
            la comunidad
          </a>
          . Acopio Colombia fue un proyecto ciudadano independiente y no representó a ninguna entidad
          gubernamental.
        </p>
      </footer>
    </div>
  );
}

/** Mantiene el dibujo en la misma línea que la palabra que ilustra. */
function Kept({ word, children }: { word: string; children: React.ReactNode }) {
  return (
    <span className="whitespace-nowrap">
      {word} {children}
    </span>
  );
}

function Item({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className={cn(styles.link, "inline-flex min-h-11 items-center")}>
        {children}
      </Link>
    </li>
  );
}
