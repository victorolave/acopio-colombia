/**
 * ¿El sitio dejó de publicar centros de acopio?
 *
 * Cerrado es el estado POR DEFECTO, sin configurar nada: un dato de emergencia
 * envejece en horas (ver `DATOS.md`) y este sitio solo es honesto mientras
 * alguien revalide a diario. Si nadie decide lo contrario, no se publica.
 *
 * `SITE_OPEN=1` vuelve a abrirlo, y tiene que estar en el build Y en el arranque:
 * las páginas se prerenderizan en el build, pero las API y la revalidación leen la
 * variable al ejecutarse. Existe para dos cosas: que quien reutilice el código en
 * otra emergencia no tenga que deshacer el cierre, y que las pruebas del buscador
 * se puedan seguir ejecutando.
 */
export const SITE_CLOSED = process.env.SITE_OPEN !== "1";

/** Respuesta de los formularios cuando el sitio está cerrado (HTTP 410). */
export const CLOSED_MESSAGE =
  "Este sitio cerró y ya no recibe registros ni reportes. Consulta los canales oficiales.";

export const AUTHOR = { name: "Victor Olave", url: "https://victorolave.dev" };
export const REPO_URL = "https://github.com/victorolave/acopio-colombia";
export const REUSE_GUIDE_URL = `${REPO_URL}/blob/main/DATOS.md#si-la-adaptas-a-otra-emergencia`;
