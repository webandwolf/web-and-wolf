import { Fragment, useEffect } from "react";
import type { ReactNode } from "react";
import type { InlineContent, LegalPageContent } from "../content/models";
import { usePageMetadata } from "../content/usePageMetadata";
import { useSiteContent } from "../content/SiteContentProvider";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

function renderInline(content: InlineContent[]): ReactNode[] {
  return content.map((part, index) => {
    const value = part.bold ? <strong>{part.text}</strong> : part.text;
    if (part.href) {
      const isExternal = /^https?:/.test(part.href);
      return (
        <a
          key={`${part.text}-${index}`}
          href={part.href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noreferrer" : undefined}
        >
          {value}
        </a>
      );
    }
    return <Fragment key={`${part.text}-${index}`}>{value}</Fragment>;
  });
}

export default function LegalDocumentPage({ page }: { page: LegalPageContent }) {
  const { content } = useSiteContent();
  usePageMetadata(page.seo, content.settings.identity.siteName);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page.slug]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-[var(--ink)] px-4 py-2 text-sm text-[var(--paper)] transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="legal-page">
        <article className="legal-document">
          <header className="legal-document__header">
            <p className="eyebrow">{content.settings.identity.legalName}</p>
            <h1>{page.title}</h1>
          </header>
          <div className="legal-document__content">
            {page.blocks.map((block, index) => {
              if (block.kind === "heading") {
                return block.level === 2 ? (
                  <h2 key={`heading-${index}`}>{renderInline(block.content)}</h2>
                ) : (
                  <h3 key={`heading-${index}`}>{renderInline(block.content)}</h3>
                );
              }
              if (block.kind === "list") {
                const List = block.ordered ? "ol" : "ul";
                return (
                  <List key={`list-${index}`}>
                    {block.items.map((item, itemIndex) => (
                      <li key={`item-${index}-${itemIndex}`}>{renderInline(item)}</li>
                    ))}
                  </List>
                );
              }
              return <p key={`paragraph-${index}`}>{renderInline(block.content)}</p>;
            })}
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
