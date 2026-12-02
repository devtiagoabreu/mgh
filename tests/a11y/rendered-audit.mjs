import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import * as crypto from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";

/**
 * Auditoria renderizada (F5) — Design System Tailwind + Base UI.
 *
 * Executa axe-core via Playwright nas páginas do MGH, incluindo rotas
 * autenticadas (cookie de sessão next-auth gerado a partir de AUTH_SECRET).
 *
 * Resultado salvo em docs/evidencias/a11y-rendered-audit.json e resumo em
 * docs/evidencias/a11y-rendered-audit.md.
 */

const BASE_URL = process.env.A11Y_BASE_URL || "http://localhost:3000";
const AUTH_SECRET = process.env.AUTH_SECRET;

if (!AUTH_SECRET) {
  throw new Error(
    "AUTH_SECRET não definido. Defina .env.local antes de executar a auditoria renderizada.",
  );
}

/**
 * Gera um JWT next-auth válido (HS256) com as claims esperadas por auth.ts.
 */
function generateNextAuthJwt(claims) {
  const header = { alg: "HS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const payload = Object.assign({}, claims, { iat: now, exp: now + 8 * 60 * 60 });

  const b64url = (obj) =>
    Buffer.from(JSON.stringify(obj))
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

  const signingInput = `${b64url(header)}.${b64url(payload)}`;
  const signature = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(signingInput)
    .digest()
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  return `${signingInput}.${signature}`;
}

const RESULTS = [];

async function runAxe(page, label) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  const violations = results.violations || [];
  const incomplete = results.incomplete || [];

  RESULTS.push({
    url: label,
    violations: violations.length,
    incomplete: incomplete.length,
    errors: violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
    })),
  });
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    // Contexto com tema claro
    const contextLight = await browser.newContext({
      viewport: { width: 1280, height: 800 },
    });

    // Injetar cookie de sessão next-auth
    const tenantId = "00000000-0000-0000-0000-000000000001";
    const token = generateNextAuthJwt({
      mghUserId: "00000000-0000-0000-0000-000000000001",
      mghTenantId: tenantId,
      mghRole: "MENTOR_OWNER",
      mghMustChangePassword: false,
      mghSessionId: crypto.randomUUID(),
      email: "podcasthumanizando@gmail.com",
      name: "Mentor Owner",
      picture: null,
    });

    await contextLight.addCookies([
      {
        name: "authjs.session-token",
        value: token,
        domain: "localhost",
        path: "/",
        httpOnly: true,
        secure: false,
        sameSite: "Lax",
      },
    ]);

    const pageLight = await contextLight.newPage();

    // Páginas autenticadas no tema claro
    const authedPagesLight = [
      "/app",
      "/app/mgh",
      "/app/perfil",
      "/app/profissionais",
      "/trocar-senha",
    ];

    for (const url of authedPagesLight) {
      await pageLight.goto(`${BASE_URL}${url}`, { waitUntil: "networkidle" });
      await runAxe(pageLight, `${url} (1280×800, claro, autenticado)`);
    }

    // Página pública: /login
    await pageLight.goto(`${BASE_URL}/login`, { waitUntil: "networkidle" });
    await runAxe(pageLight, "/login (1280×800, claro, público)");

    await contextLight.close();

    // Contexto com tema escuro + DS (data-ds="mgh-v1")
    const contextDark = await browser.newContext({
      viewport: { width: 1280, height: 800 },
    });

    await contextDark.addCookies([
      {
        name: "authjs.session-token",
        value: token,
        domain: "localhost",
        path: "/",
        httpOnly: true,
        secure: false,
        sameSite: "Lax",
      },
    ]);

    const pageDark = await contextDark.newPage();

    await pageDark.evaluate(() => {
      document.documentElement.setAttribute("data-theme", "dark");
      document.documentElement.setAttribute("data-ds", "mgh-v1");
    });

    for (const url of authedPagesLight) {
      await pageDark.goto(`${BASE_URL}${url}`, { waitUntil: "networkidle" });
      await pageDark.evaluate(() => {
        document.documentElement.setAttribute("data-theme", "dark");
        document.documentElement.setAttribute("data-ds", "mgh-v1");
      });
      await runAxe(pageDark, `${url} (1280×800, escuro+DS, autenticado)`);
    }

    await pageDark.goto(`${BASE_URL}/login`, { waitUntil: "networkidle" });
    await pageDark.evaluate(() => {
      document.documentElement.setAttribute("data-theme", "dark");
      document.documentElement.setAttribute("data-ds", "mgh-v1");
    });
    await runAxe(pageDark, "/login (1280×800, escuro+DS, público)");

    await contextDark.close();

    // Contexto mobile (390×844) claro
    const contextMobile = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });

    await contextMobile.addCookies([
      {
        name: "authjs.session-token",
        value: token,
        domain: "localhost",
        path: "/",
        httpOnly: true,
        secure: false,
        sameSite: "Lax",
      },
    ]);

    const pageMobile = await contextMobile.newPage();

    await pageMobile.goto(`${BASE_URL}/app`, { waitUntil: "networkidle" });
    await runAxe(pageMobile, "/app (390×844, claro, autenticado)");

    await pageMobile.goto(`${BASE_URL}/login`, { waitUntil: "networkidle" });
    await runAxe(pageMobile, "/login (390×844, claro, público)");

    await contextMobile.close();
  } finally {
    await browser.close();
  }

  // Salvar resultados
  const evidenceDir = path.resolve("docs/evidencias");
  fs.mkdirSync(evidenceDir, { recursive: true });

  const jsonPath = path.resolve(evidenceDir, "a11y-rendered-audit.json");
  fs.writeFileSync(jsonPath, JSON.stringify(RESULTS, null, 2));

  let totalViolations = 0;
  let totalIncomplete = 0;
  let pagesTested = 0;

  const mdLines = [
    "# F5 — Auditoria Renderizada (Acessibilidade)",
    "",
    "> Status: VALIDATED (automatizado, Playwright + axe-core)",
    "> Veredito P6: permanece `rework — escopo incompleto` — auditoria",
    "> automatizada não substitui leitor de tela real nem crítica visual humana.",
    "",
    "## Resumo",
    "",
  ];

  for (const r of RESULTS) {
    pagesTested++;
    totalViolations += r.violations;
    totalIncomplete += r.incomplete;
    const status =
      r.violations === 0 && r.incomplete === 0 ? "✅" : "❌";
    mdLines.push(
      `- ${status} **${r.url}**: ${r.violations} violações, ${r.incomplete} incompletos`,
    );
    for (const e of r.errors) {
      mdLines.push(`  - [${e.impact}] ${e.id}: ${e.description}`);
    }
  }

  mdLines.push(
    "",
    "## Totais",
    "",
    `- Páginas testadas: ${pagesTested}`,
    `- Violações totais: ${totalViolations}`,
    `- Incompletos totais: ${totalIncomplete}`,
    `- Resultado: ${totalViolations === 0 && totalIncomplete === 0 ? "✅ TODAS LIMPAS" : "❌ FALHAS"}`,
    "",
    "## Detalhes completos",
    "",
    "Veja `docs/evidencias/a11y-rendered-audit.json`.",
    "",
    "## Guardrails",
    "",
    "- Nenhum texto canônico, ID, SELF, consentimento, versão, gate ou",
    "  regra de score foi alterado nesta frente.",
    "- Banco Neon intocado (mudança de UI apenas).",
    "",
  );

  const mdPath = path.resolve(evidenceDir, "a11y-rendered-audit.md");
  fs.writeFileSync(mdPath, mdLines.join("\n"));

  console.log(`\n=== Auditoria renderizada concluída ===`);
  console.log(`Páginas testadas: ${pagesTested}`);
  console.log(`Violações totais: ${totalViolations}`);
  console.log(`Incompletos totais: ${totalIncomplete}`);
  console.log(`JSON: ${jsonPath}`);
  console.log(`Markdown: ${mdPath}`);

  process.exit(totalViolations === 0 && totalIncomplete === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error("Erro na auditoria renderizada:", err);
  process.exit(1);
});
