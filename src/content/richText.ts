import type { InlineContent, LegalBlock } from './models'

const listPattern = /^(\d+\.|\*)\s+(.*)$/

export function parseMarkdown(markdown: string): LegalBlock[] {
  const lines = markdown.trim().split('\n')
  const blocks: LegalBlock[] = []

  for (let index = 0; index < lines.length; ) {
    const line = lines[index].trim()
    if (!line) {
      index += 1
      continue
    }

    const heading = line.match(/^(##|###)\s+(.*)$/)
    if (heading) {
      blocks.push({
        kind: 'heading',
        level: heading[1].length as 2 | 3,
        content: parseInline(heading[2]),
      })
      index += 1
      continue
    }

    const firstListItem = line.match(listPattern)
    if (firstListItem) {
      const ordered = firstListItem[1] !== '*'
      const items: InlineContent[][] = []

      while (index < lines.length) {
        const candidate = lines[index].trim()
        if (!candidate) {
          index += 1
          continue
        }
        const item = candidate.match(listPattern)
        if (!item || (item[1] !== '*') !== ordered) break
        items.push(parseInline(item[2]))
        index += 1
      }

      blocks.push({ kind: 'list', ordered, items })
      continue
    }

    const paragraph = [line]
    index += 1
    while (index < lines.length && lines[index].trim()) {
      const candidate = lines[index].trim()
      if (/^(##|###)\s+/.test(candidate) || listPattern.test(candidate)) break
      paragraph.push(candidate)
      index += 1
    }
    blocks.push({ kind: 'paragraph', content: parseInline(paragraph.join(' ')) })
  }

  return blocks
}

export function parseInline(text: string): InlineContent[] {
  return text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
    .filter(Boolean)
    .map((part) => {
      const bold = part.match(/^\*\*(.+)\*\*$/)
      if (bold) return { text: bold[1], bold: true }
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link) return { text: link[1], href: link[2] }
      return { text: part }
    })
}

type LexicalNode = {
  type?: unknown
  tag?: unknown
  text?: unknown
  format?: unknown
  url?: unknown
  listType?: unknown
  children?: unknown
}

const nodes = (value: unknown): LexicalNode[] =>
  Array.isArray(value) ? value.filter((node): node is LexicalNode => Boolean(node) && typeof node === 'object') : []

function lexicalInline(value: unknown, inheritedHref?: string): InlineContent[] {
  const result: InlineContent[] = []
  for (const node of nodes(value)) {
    const href = node.type === 'link' && typeof node.url === 'string' ? node.url : inheritedHref
    if (typeof node.text === 'string') {
      const format = typeof node.format === 'number' ? node.format : 0
      result.push({ text: node.text, bold: Boolean(format & 1), href })
    }
    if (node.children) result.push(...lexicalInline(node.children, href))
  }
  return result
}

export function normalizeLexicalRichText(value: unknown): LegalBlock[] {
  if (!value || typeof value !== 'object') throw new Error('Legal rich text is missing')
  const root = (value as { root?: LexicalNode }).root
  if (!root) throw new Error('Legal rich text root is missing')
  const blocks: LegalBlock[] = []

  for (const node of nodes(root.children)) {
    if (node.type === 'heading' && (node.tag === 'h2' || node.tag === 'h3')) {
      blocks.push({
        kind: 'heading',
        level: node.tag === 'h2' ? 2 : 3,
        content: lexicalInline(node.children),
      })
      continue
    }
    if (node.type === 'list') {
      blocks.push({
        kind: 'list',
        ordered: node.listType === 'number',
        items: nodes(node.children).map((item) => lexicalInline(item.children)),
      })
      continue
    }
    if (node.type === 'paragraph') {
      blocks.push({ kind: 'paragraph', content: lexicalInline(node.children) })
    }
  }

  if (!blocks.length) throw new Error('Legal rich text contains no supported content blocks')
  return blocks
}
