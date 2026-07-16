import { Fragment, useEffect } from "react";
import type { ReactNode } from "react";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

type MarkdownBlock =
  | { kind: "heading"; level: 2 | 3; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; ordered: boolean; items: string[] };

const listPattern = /^(\d+\.|\*)\s+(.*)$/;

function parseMarkdown(markdown: string): MarkdownBlock[] {
  const lines = markdown.trim().split("\n");
  const blocks: MarkdownBlock[] = [];

  for (let index = 0; index < lines.length; ) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    const heading = line.match(/^(##|###)\s+(.*)$/);
    if (heading) {
      blocks.push({ kind: "heading", level: heading[1].length as 2 | 3, text: heading[2] });
      index += 1;
      continue;
    }

    const firstListItem = line.match(listPattern);
    if (firstListItem) {
      const ordered = firstListItem[1] !== "*";
      const items: string[] = [];

      while (index < lines.length) {
        const candidate = lines[index].trim();
        if (!candidate) {
          index += 1;
          continue;
        }
        const item = candidate.match(listPattern);
        if (!item || (item[1] !== "*") !== ordered) break;
        items.push(item[2]);
        index += 1;
      }

      blocks.push({ kind: "list", ordered, items });
      continue;
    }

    const paragraph: string[] = [line];
    index += 1;
    while (index < lines.length && lines[index].trim()) {
      const candidate = lines[index].trim();
      if (/^(##|###)\s+/.test(candidate) || listPattern.test(candidate)) break;
      paragraph.push(candidate);
      index += 1;
    }
    blocks.push({ kind: "paragraph", text: paragraph.join(" ") });
  }

  return blocks;
}

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);

  return parts.map((part, index) => {
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={`${part}-${index}`}>{bold[1]}</strong>;

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const isExternal = /^https?:/.test(link[2]);
      return (
        <a
          key={`${part}-${index}`}
          href={link[2]}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noreferrer" : undefined}
        >
          {link[1]}
        </a>
      );
    }

    return <Fragment key={`${part}-${index}`}>{part}</Fragment>;
  });
}

export default function LegalDocumentPage({ title, markdown }: { title: string; markdown: string }) {
  const blocks = parseMarkdown(markdown);

  useEffect(() => {
    document.title = `${title} — Web & Wolf`;
    window.scrollTo(0, 0);
  }, [title]);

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
            <p className="eyebrow">Web &amp; Wolf LLC</p>
            <h1>{title}</h1>
          </header>
          <div className="legal-document__content">
            {blocks.map((block, index) => {
              if (block.kind === "heading") {
                return block.level === 2 ? (
                  <h2 key={`${block.text}-${index}`}>{renderInline(block.text)}</h2>
                ) : (
                  <h3 key={`${block.text}-${index}`}>{renderInline(block.text)}</h3>
                );
              }
              if (block.kind === "list") {
                const List = block.ordered ? "ol" : "ul";
                return (
                  <List key={`list-${index}`}>
                    {block.items.map((item, itemIndex) => (
                      <li key={`${item}-${itemIndex}`}>{renderInline(item)}</li>
                    ))}
                  </List>
                );
              }
              return <p key={`${block.text}-${index}`}>{renderInline(block.text)}</p>;
            })}
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
