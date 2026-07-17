import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { AppProviders } from "./App";
import { AppRoutes } from "./app/router";
import { fallbackSiteContent } from "./content/fallbackContent";

export function render(url: string) {
  return renderToString(
    <AppProviders>
      <MemoryRouter initialEntries={[url]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProviders>,
  );
}

export function metadataFor(url: string) {
  if (url === "/privacy" || url === "/tos") {
    return fallbackSiteContent.legalPages.find((page) => `/${page.slug}` === url)?.seo;
  }
  if (url === "/") return fallbackSiteContent.homepage.seo;
  return {
    ...fallbackSiteContent.settings.defaultSeo,
    title: "Page not found — Web & Wolf",
    robots: "noindex,nofollow",
    canonicalUrl: new URL(url, fallbackSiteContent.settings.defaultSeo.canonicalUrl).toString(),
  };
}
