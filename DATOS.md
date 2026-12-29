# Sobre los datos

El **código** de este repositorio se distribuye bajo la licencia [MIT](LICENSE).

Los **datos de centros de acopio** son otra cosa y conviene ser explícito, porque quien reutilice el proyecto necesita saber qué está tomando.

## Procedencia

Los datos provienen de fuentes públicas de terceros: alcaldías, gobernaciones, organismos de socorro y medios de comunicación colombianos. Cada centro cita su fuente con enlace, y la trazabilidad completa —incluidas las contradicciones que encontramos y cómo las resolvimos— está en [`docs/sources.md`](docs/sources.md).

Cada fuente conserva sus propios derechos sobre el contenido original. Este proyecto los recopila, coteja y estructura con fines humanitarios.

## Si vas a reutilizarlos

**Verifícalos antes de publicarlos.** Esto no es una fórmula legal defensiva: es la advertencia más importante del repositorio.

Al cierre, el sitio publicaba 144 centros: **108** confirmados en el canal propio de la entidad responsable y 36 que provenían de medios que la citan, marcados como `reported` precisamente por eso. `data/centers.ts` no es una copia exacta de esa lista: contiene 118 publicables (82 y 36), porque la base de datos siguió cambiando después. Además, **la mayoría de los pines del mapa no son exactos**: la nomenclatura colombiana no resuelve bien contra OpenStreetMap, y el campo `location_precision` lo declara centro por centro.

Un dato de emergencia envejece en horas. Un centro que existía el 10 de agosto puede haber cerrado, llenado su bodega o cambiado de necesidades. Publicar esta información sin revalidarla, o presentarla con más certeza de la que tiene, hace daño real: manda gente a conducir hasta lugares que ya no reciben nada.

## Si la adaptas a otra emergencia

El código es MIT: puedes copiarlo, adaptarlo y publicarlo sin pedir permiso, conservando el aviso de [LICENSE](LICENSE).

El código sirve tal cual, pero **borra los datos y empieza de cero**. La estructura de `data/centers.ts`, el script de validación y los estados de verificación son lo reutilizable. Los centros concretos son de este terremoto y de ningún otro.

Presta atención especial a `scripts/validate-seed.ts`: la constante `EARTHQUAKE_DATE` es lo que impide arrastrar centros de campañas anteriores, que es el error más fácil de cometer y el más difícil de detectar después.

### Qué cambiar, en orden

1. **Los centros.** En `data/centers.ts` conserva solo los tipos y `export const SEED_CENTERS: SeedCenter[] = [];`: las constantes y funciones de esta emergencia quedarían sin uso y `pnpm run lint` fallaría. En `data/coordinates.json` deja `{}`. Quita de `scripts/geocode.ts` las consultas y correcciones manuales de este terremoto.
2. **Las excepciones.** En `scripts/validate-seed.ts` vacía `OFFICIAL_ACCOUNTS`, `SIN_ENLACE_APROBADOS` y `SIN_ARTICULOS_APROBADOS`. Si no, las cuentas autorizadas para esta emergencia seguirían sirviendo para marcar centros como verificados en la tuya.
3. **La fecha.** Cambia `EARTHQUAKE_DATE` en `scripts/validate-seed.ts` y `EVENT_AT` en `lib/format.ts`.
4. **Tu contacto.** `NOMINATIM_USER_AGENT`, en `lib/geocoding.ts`, identifica a este proyecto ante el geocodificador. Pon el tuyo.
5. **Los textos.** Busca `terremoto`, `Chocó` y `10 de agosto` en `app/`, `components/`, `lib/`, `scripts/` y `.github/`.
6. **La despedida.** Como el sitio está cerrado por defecto, la verás hasta que lo abras, y otra vez cuando lo cierres. Cambia `components/site-closed.tsx`, `components/farewell/windows.json` (los 144 puntos del mapa), `public/despedida.png`, el título de `app/layout.tsx` y el crédito y los enlaces de `lib/sunset.ts`.
7. **El país, si no es Colombia.** Los límites de coordenadas están en `lib/geocoding.ts`, `lib/validation.ts`, `scripts/validate-seed.ts` y `supabase/migrations/0001_init.sql`. El país y el prefijo telefónico, en `lib/geocoding.ts` y `lib/maps.ts`; los departamentos, en `lib/validation.ts`; la zona horaria, en `lib/format.ts`.
8. **Tus centros.** Agrégalos con su fuente y ejecuta, en este orden, `pnpm run geocode`, `pnpm run validate:seed` y `pnpm run seed:build`. El resto de la instalación está en el [README](README.md#setup).
9. **Las pruebas.** `e2e/portada.spec.ts` y `e2e/registrar.spec.ts` buscan ciudades y artículos de este terremoto, y `e2e/cierre.spec.ts` comprueba los textos de la despedida: ajústalas a lo que cambies.
10. **Ábrelo.** Define `SITE_OPEN=1` en el build y en el arranque.

Y antes de publicarlo, decide quién va a revalidar los centros cada día y quién cierra el sitio cuando ya nadie lo haga.
