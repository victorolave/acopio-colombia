"use client";

import dynamic from "next/dynamic";

/**
 * Las piezas interactivas del sitio abierto, cada una en su propio archivo de
 * JavaScript.
 *
 * Importadas directamente desde una página viajan siempre con ella, aunque
 * `SITE_CLOSED` impida que se rendericen: la despedida descargaba el buscador
 * entero sin usarlo. Se siguen renderizando en el servidor, así que con el sitio
 * abierto el HTML no cambia.
 */
export const CentersExplorer = dynamic(() =>
  import("@/components/centers/centers-explorer").then((m) => m.CentersExplorer),
);
export const CenterActionBar = dynamic(() =>
  import("@/components/centers/center-action-bar").then((m) => m.CenterActionBar),
);
export const RegisterCenterForm = dynamic(() =>
  import("@/components/forms/register-center-form").then((m) => m.RegisterCenterForm),
);
export const ReportCenterForm = dynamic(() =>
  import("@/components/forms/report-center-form").then((m) => m.ReportCenterForm),
);
