import { test, expect } from "@playwright/test";

test.describe("Portfolio de Deyvid — Suite E2E Completa", () => {
  test("1. estructura principal, 4 pestañas, perfil UTP 5.º ciclo y cero errores de consola", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page).toHaveTitle(/Deyvid.*Desarrollador Full Stack/i);

    // Exactamente 4 pestañas en navegación principal
    const navLinks = page.locator('nav[aria-label="Navegación principal"] a');
    await expect(navLinks).toHaveCount(4);

    // Secciones en orden vertical
    const sectionIds = ["inicio", "proyectos", "habilidades", "contacto"];
    for (const id of sectionIds) {
      await expect(page.locator(`section#${id}`)).toBeVisible();
    }

    // Hero + ProfileStrip (UTP 5.º ciclo + Freelance)
    await expect(
      page
        .locator("section#inicio")
        .getByText("Desarrollador Full Stack | Integración de Inteligencia Artificial"),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Universidad Tecnológica del Perú (UTP)" }),
    ).toBeVisible();
    await expect(page.getByText(/5\.º ciclo · En curso/)).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Experiencia práctica" }),
    ).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("2. carrusel de 4 proyectos y modal técnico limpio (sin bloques eliminados)", async ({
    page,
  }) => {
    await page.goto("/");

    const projectArticles = page.locator("section#proyectos article");
    await expect(projectArticles).toHaveCount(4);

    // Controles del carrusel accesibles
    const tabs = page.locator('section#proyectos [role="tab"]');
    await expect(tabs).toHaveCount(4);
    await page.getByRole("button", { name: "Siguiente proyecto" }).click();

    // Abrir modal técnico del primer proyecto
    await page
      .getByRole("button", { name: /Ver detalle/i })
      .first()
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("video")).toBeVisible();
    await expect(dialog.getByText("Arquitectura del sistema")).toBeVisible();
    await expect(dialog.getByText("Funcionalidades implementadas")).toBeVisible();
    await expect(dialog.getByText("Decisiones y desafíos técnicos")).toBeVisible();

    // Verificar que los bloques eliminados no existan en el modal
    await expect(dialog.getByText("Tecnologías utilizadas")).toHaveCount(0);
    await expect(dialog.getByText("Capturas del proyecto")).toHaveCount(0);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("3. habilidades depuradas y contacto directo (Gmail web, LinkedIn y GitHub)", async ({
    page,
  }) => {
    await page.goto("/");

    // 6 categorías de habilidades
    for (const cat of [
      "Lenguajes",
      "Frontend",
      "Backend",
      "Bases de datos",
      "Inteligencia artificial",
      "Herramientas",
    ]) {
      await expect(
        page.locator("section#habilidades").getByText(cat, { exact: true }),
      ).toBeVisible();
    }

    // Sin tecnologías eliminadas
    for (const removed of ["Next.js", "Embeddings", "Automatización con IA"]) {
      await expect(
        page.locator("section#habilidades").getByText(removed, { exact: true }),
      ).toHaveCount(0);
    }

    // Contacto sin formulario, sin mailto: (Outlook) y con Gmail web + LinkedIn + GitHub
    await expect(page.locator("section#contacto form")).toHaveCount(0);
    await expect(page.locator('section#contacto a[href^="mailto:"]')).toHaveCount(0);
    await expect(
      page
        .locator(
          'section#contacto a[href="https://mail.google.com/mail/?view=cm&fs=1&to=chupillonsilvadeyvid@gmail.com"]',
        )
        .first(),
    ).toBeVisible();
    await expect(
      page.locator(
        'section#contacto a[href="https://www.linkedin.com/in/deyvid-jair-chupillon-silva/"]',
      ),
    ).toBeVisible();
    await expect(
      page.locator('section#contacto a[href="https://github.com/Deyvid0932"]'),
    ).toBeVisible();
  });

  test("4. toggle de tema dark/light y disponibilidad del PDF del CV", async ({
    page,
    request,
  }) => {
    await page.goto("/");

    // Toggle dark -> light -> dark
    const html = page.locator("html");
    await expect(html).toHaveClass(/\bdark\b/);

    const themeBtn = page.getByRole("button", { name: "Cambiar tema" });
    await themeBtn.click();
    await expect(html).not.toHaveClass(/\bdark\b/);

    await themeBtn.click();
    await expect(html).toHaveClass(/\bdark\b/);

    // El PDF del CV responde 200 OK
    const cvResponse = await request.head("/CV-Deyvid-Jair-Chupillon-Silva.pdf");
    expect(cvResponse.status()).toBe(200);
  });

  test("5. responsive móvil: sin desbordamiento horizontal y navegación móvil funcional", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);

    const menuBtn = page.getByRole("button", { name: /Abrir menú/i });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    const mobileNav = page.getByRole("navigation", { name: "Menú móvil" });
    await expect(mobileNav).toBeVisible();
    await mobileNav.getByRole("link", { name: "Proyectos" }).click();
    await expect(mobileNav).toBeHidden();
  });
});
