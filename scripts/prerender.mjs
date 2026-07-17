import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(dirname, "..");
const distDir = path.resolve(projectRoot, "dist");
const serverEntry = path.resolve(projectRoot, "dist-ssr/entry-server.js");
const { metadataFor, render } = await import(pathToFileURL(serverEntry).href);
const template = await fs.readFile(path.resolve(distDir, "index.html"), "utf8");

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const routes = ["/", "/privacy", "/tos", "/404.html"];

for (const route of routes) {
  const pageUrl = route === "/404.html" ? "/not-found" : route;
  const metadata = metadataFor(pageUrl);
  if (!metadata) throw new Error(`Missing prerender metadata for ${route}`);
  const social = metadata.socialImage
    ? `<meta property="og:image" content="${escapeHtml(metadata.socialImage)}" />\n<meta name="twitter:image" content="${escapeHtml(metadata.socialImage)}" />`
    : "";
  const head = [
    `<link rel="canonical" href="${escapeHtml(metadata.canonicalUrl)}" />`,
    `<meta name="robots" content="${escapeHtml(metadata.robots)}" />`,
    `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(metadata.canonicalUrl)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Web &amp; Wolf" />',
    `<meta name="twitter:card" content="${metadata.socialImage ? "summary_large_image" : "summary"}" />`,
    social,
  ].filter(Boolean).join("\n");
  const html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(metadata.title)}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/s, `<meta name="description" content="${escapeHtml(metadata.description)}" />`)
    .replace("<!--app-head-->", head)
    .replace(
      '<div id="root"></div>',
      `<div id="root" data-prerender-path="${escapeHtml(pageUrl)}">${render(pageUrl)}</div>`,
    );

  const target = route === "/"
    ? path.resolve(distDir, "index.html")
    : route === "/404.html"
      ? path.resolve(distDir, "404.html")
      : path.resolve(distDir, route.slice(1), "index.html");
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, html);
}

const siteUrl = new URL(metadataFor("/").canonicalUrl).origin;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", "/privacy", "/tos"].map((route) => `  <url><loc>${new URL(route, siteUrl).toString()}</loc></url>`).join("\n")}\n</urlset>\n`;
await fs.writeFile(path.resolve(distDir, "sitemap.xml"), sitemap);
await fs.writeFile(path.resolve(distDir, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
