import { test, expect } from "@playwright/test";
import { AUTHOR, REPO_URL } from "../lib/sunset";

test.skip(process.env.SITE_OPEN === "1", "Solo aplica con el sitio cerrado.");

const AVISO = "Este sitio cerró y ya no publica centros de acopio.";

/**
 * Lo que protege este archivo: que ninguna ruta vuelva a ofrecer una dirección
 * que nadie está verificando. El sitio estuvo cuatro meses publicando centros
 * después de la última revisión, precisamente porque nada lo comprobaba.
 */
test.describe("Sitio cerrado", () => {
  for (const ruta of ["/", "/registrar", "/centros/udea-afroudea-medellin"]) {
    test(`${ruta} avisa del cierre y no ofrece centros`, async ({ page }) => {
      const respuesta = await page.goto(ruta);
      expect(respuesta?.status()).toBe(200);

      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Gracias por ayudar, Colombia");
      await expect(page.locator("main").getByText(AVISO)).toBeVisible();
      await expect(page.getByRole("link", { name: /Cómo llegar/ })).toHaveCount(0);
      await expect(page.locator("main form")).toHaveCount(0);
      await expect(page.locator('a[href="/registrar"]')).toHaveCount(0);
    });
  }

  test("el aviso de cierre se lee sin desplazarse", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("main").getByText(AVISO)).toBeInViewport({ ratio: 1 });
  });

  test("las fichas no se indexan; la portada sí", async ({ page }) => {
    await page.goto("/centros/udea-afroudea-medellin");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute("content", /noindex/);
  });

  test("los formularios ya no reciben nada", async ({ request }) => {
    for (const ruta of ["/api/submissions", "/api/reports", "/api/geocode"]) {
      expect((await request.post(ruta, { data: {} })).status()).toBe(410);
    }
  });

  test("ofrece el código para otra emergencia y enlaza a su autor", async ({ page }) => {
    await page.goto("/");
    const seccion = page.locator("#codigo-abierto");
    await expect(seccion.getByRole("link", { name: "Ver el código en GitHub" })).toHaveAttribute(
      "href",
      REPO_URL,
    );
    // Dos firmas: bajo el título y al cierre de la página.
    const firmas = page.getByRole("link", { name: AUTHOR.name });
    await expect(firmas).toHaveCount(2);
    await expect(firmas.first()).toBeInViewport({ ratio: 1 });
    for (const firma of await firmas.all()) {
      await expect(firma).toHaveAttribute("href", AUTHOR.url);
    }
  });

  test("no hay desbordamiento horizontal", async ({ page }) => {
    await page.goto("/");
    const desborda = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(desborda).toBe(false);
  });
});
