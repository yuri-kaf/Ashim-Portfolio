import React from 'react';
import { Faq } from '../types';
import { Reveal, SectionLabel } from './Motion';

/**
 * Visible questions and answers, not an accordion that hides the answers
 * behind a click. The FAQPage schema emitted by <Seo> is ignored unless the
 * same questions and answers are on the page, and open text is what a reader
 * scanning for a price actually wants.
 */
const FaqSection: React.FC<{ faqs: Faq[]; title?: string; tone?: 'white' | 'paper' }> = ({
  faqs,
  title = 'Before you ask.',
  tone = 'white',
}) => {
  if (!faqs.length) return null;
  return (
    <section
      className={`border-t border-black/[0.05] px-6 py-24 ${tone === 'white' ? 'bg-white' : 'bg-[var(--paper)]'}`}
    >
      <div className="mx-auto max-w-[860px]">
        <Reveal>
          <SectionLabel className="mb-10">Questions</SectionLabel>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="display mb-14 text-4xl text-neutral-900 md:text-6xl">{title}</h2>
        </Reveal>

        <div className="border-t border-[var(--hairline)]">
          {faqs.map((faq, index) => (
            <Reveal key={faq.id} delay={Math.min(index, 4) * 0.06}>
              <div className="border-b border-[var(--hairline)] py-10">
                <h3 className="mb-4 text-xl font-medium tracking-tight text-neutral-900 md:text-2xl">
                  {faq.question}
                </h3>
                <p className="max-w-[680px] text-base font-light leading-[1.85] text-[var(--grey-1)] md:text-lg">
                  {faq.answer}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
