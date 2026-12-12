import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { isMostlyDevanagari } from '../lib/lang';
import { slugify } from '../lib/slug';
import { smoothScrollTo } from './SmoothScroll';

/** The plain text inside rendered children, for deciding the block's language. */
const textOf = (node: React.ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return '';
};

/**
 * `lang="ne"` on a block that is mostly Nepali — see lib/lang.ts. Bilingual
 * posts alternate Nepali and English paragraphs, and Markdown cannot say
 * which is which.
 */
/** The text a blockquote starts with, to tell a callout from a pull quote. */
const quoteSource = (children: React.ReactNode): string => {
  const first = React.Children.toArray(children).find((child) => React.isValidElement(child));
  if (!React.isValidElement<{ children?: React.ReactNode }>(first)) return '';
  const lead = React.Children.toArray(first.props.children)[0];
  return React.isValidElement(lead) && lead.type === 'strong' ? '**' : '';
};

const lang = (children: React.ReactNode) => (isMostlyDevanagari(textOf(children)) ? 'ne' : undefined);

/**
 * Renders a post body written in Markdown.
 *
 * Uses react-markdown rather than setting innerHTML: post bodies are stored
 * text, and building React elements means a stray `<script>` in the content is
 * rendered as characters instead of executed.
 *
 * Headings map to real h2/h3 elements so posts carry a document outline that
 * search engines can read, which is the point of writing in Markdown here.
 */
const Markdown: React.FC<{ children: string; className?: string }> = ({
  children,
  className = '',
}) => (
  <div className={`markdown ${className}`}>
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // Headings carry an id from their text so a contents list can link to them
        // (lib/markdownHtml.ts gives the crawler copy the same ids).
        h1: ({ children: c }) => (
          <h2 id={slugify(textOf(c))} lang={lang(c)} className="display mb-5 mt-14 scroll-mt-28 text-3xl md:text-4xl">{c}</h2>
        ),
        h2: ({ children: c }) => (
          <h2 id={slugify(textOf(c))} lang={lang(c)} className="display mb-5 mt-14 scroll-mt-28 text-3xl md:text-4xl">{c}</h2>
        ),
        h3: ({ children: c }) => (
          <h3 id={slugify(textOf(c))} lang={lang(c)} className="mb-4 mt-10 scroll-mt-28 text-xl font-medium md:text-2xl">{c}</h3>
        ),
        // A paragraph holding only an image is a figure, which cannot sit in a <p>.
        p: ({ node, children: c }) => {
          const kids = node?.children ?? [];
          if (kids.length === 1 && kids[0].type === 'element' && kids[0].tagName === 'img') return <>{c}</>;
          return (
            <p lang={lang(c)} className="mb-6 text-base font-light leading-[1.85] text-[var(--grey-1)] md:text-lg">
              {c}
            </p>
          );
        },
        ul: ({ children: c }) => <ul className="mb-6 list-disc space-y-2 pl-6">{c}</ul>,
        ol: ({ children: c }) => <ol className="mb-6 list-decimal space-y-2 pl-6">{c}</ol>,
        li: ({ children: c }) => (
          <li lang={lang(c)} className="text-base font-light leading-relaxed text-[var(--grey-1)] md:text-lg">
            {c}
          </li>
        ),
        // A quote that opens with a bold label ("**Key takeaways**", "**Tip:**") is a
        // callout box; any other quote stays a pull quote.
        blockquote: ({ children: c }) =>
          /^\s*\*\*/.test(quoteSource(c)) ? (
            <aside className="callout mb-10 rounded-2xl [&>*:last-child]:mb-0 border border-[var(--hairline)] bg-[var(--paper-pure)] px-6 py-5 md:px-8 md:py-6">
              {c}
            </aside>
          ) : (
            <blockquote className="mb-8 border-l-2 border-[var(--ink)] pl-6 text-lg font-light italic leading-relaxed md:text-xl">
              {c}
            </blockquote>
          ),
        a: ({ href, children: c }) => (
          <a
            href={href}
            onClick={
              href?.startsWith('#')
                ? (event) => {
                    // In-page jumps go through Lenis, which otherwise ignores them.
                    const target = document.getElementById(decodeURIComponent(href.slice(1)));
                    if (!target) return;
                    event.preventDefault();
                    smoothScrollTo(target, { offset: -110 });
                    window.history.replaceState(null, '', href);
                  }
                : undefined
            }
            target={href?.startsWith('http') ? '_blank' : undefined}
            rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="link-wipe font-medium text-[var(--ink)]"
          >
            {c}
          </a>
        ),
        // `![alt](src "caption")`: the title becomes a visible caption.
        img: ({ src, alt, title }) => (
          <figure className="mb-10 mt-2">
            <img
              src={typeof src === 'string' ? src : undefined}
              alt={alt ?? ''}
              loading="lazy"
              className="w-full rounded-2xl border border-[var(--hairline)] bg-[var(--paper-pure)] object-cover"
            />
            {title && (
              <figcaption className="mt-3 text-sm font-light leading-relaxed text-[var(--grey-1)]">{title}</figcaption>
            )}
          </figure>
        ),
        code: ({ children: c }) => (
          <code className="mono rounded bg-black/[0.05] px-1.5 py-0.5 text-[0.85em] normal-case tracking-normal">
            {c}
          </code>
        ),
        pre: ({ children: c }) => (
          <pre className="mb-8 overflow-x-auto rounded-2xl bg-[#0a0a0a] p-6 text-sm text-white">
            {c}
          </pre>
        ),
        hr: () => <hr className="my-12 border-[var(--hairline)]" />,
        table: ({ children: c }) => (
          <div className="mb-10 overflow-x-auto rounded-2xl border border-[var(--hairline)] bg-[var(--paper-pure)]">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm md:text-[15px]">{c}</table>
          </div>
        ),
        th: ({ children: c }) => (
          <th className="border-b border-[var(--hairline)] bg-black/[0.03] px-4 py-3 font-semibold text-[var(--ink)]">{c}</th>
        ),
        td: ({ children: c }) => (
          <td className="border-b border-[var(--hairline)] px-4 py-3 align-top font-light leading-relaxed text-[var(--grey-1)] first:font-medium first:text-[var(--ink)]">
            {c}
          </td>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  </div>
);

export default Markdown;
