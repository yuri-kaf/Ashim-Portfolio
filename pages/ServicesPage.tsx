import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import FaqSection from '../components/FaqSection';
import { hubMeta } from '../lib/pageMeta';
import { DEFAULT_DATA } from '../lib/defaults.js';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Plus, Check } from 'lucide-react';
import SafeLottie from '../components/SafeLottie';
import { PortfolioData, Service } from '../types';
import { ownedServices, pointerServices } from '../lib/services';
import { ENGAGEMENTS } from '../lib/pageCopy';
import { shiftScrollBy } from '../components/SmoothScroll';
import {
  PageShell,
  Reveal,
  SplitText,
  SectionLabel,
  Stagger,
  StaggerItem,
  Magnetic,
  Marquee,
  EASE,
} from '../components/Motion';

interface ServicesPageProps {
  data: PortfolioData;
}

/** Rendered inside the sticky panel — a Lottie loop when present, else the still. */
const ServiceVisual: React.FC<{ service: Service }> = ({ service }) => {
  const still = (
    <img
      src={service.image}
      alt={service.title}
      className="h-full w-full object-cover"
      loading="lazy"
    />
  );

  if (service.lottieData) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-neutral-50 p-12">
        <SafeLottie
          animationData={service.lottieData}
          className="h-full w-full"
          fallback={still}
        />
      </div>
    );
  }

  return still;
};

const ServicesPage: React.FC<ServicesPageProps> = ({ data }) => {
  // Owned pages first, then the outbound pointers. A service in neither list
  // — unpublished, or page-mode with no body — renders no card at all: the
  // build writes it no file, so a card for it would be a visible broken link.
  const services = [...ownedServices(data), ...pointerServices(data)];
  const email = data?.contact?.email || DEFAULT_DATA.contact.email;
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  // Every panel starts open, so a visitor (and Google) sees all of it. A panel
  // folds shut once it has been scrolled fully past; the header stays, and a
  // tap opens it again. Panels are never unmounted, only collapsed, so the
  // text is always in the page.
  const [closed, setClosed] = useState<Set<string>>(() => new Set());
  // Panels folded by scrolling collapse instantly (they are off screen), and
  // the scroll position is moved up by the height they gave back, so nothing
  // the reader is looking at moves.
  const [instant, setInstant] = useState<Set<string>>(() => new Set());
  // The first row still on screen when panels fold, and where it was: after
  // the fold the page is shifted until that row is back in the same place.
  const anchor = useRef<{ el: HTMLElement; top: number } | null>(null);
  // Below the last row, so a fast scroll past the whole list still has a pin.
  const listEnd = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const toggle = (id: string) => {
    setInstant(new Set());
    setClosed((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  useLayoutEffect(() => {
    const pinned = anchor.current;
    if (!pinned) return;
    anchor.current = null;
    shiftScrollBy(pinned.el.getBoundingClientRect().top - pinned.top);
  }, [closed]);

  // Chrome's own scroll anchoring also reacts to the folds, at moments of its
  // choosing, and the smooth scroller then writes its stale position back. Off
  // on this page; the fold correction below does the anchoring instead.
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflowAnchor;
    root.style.overflowAnchor = 'none';
    return () => {
      root.style.overflowAnchor = previous;
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    let settle = 0;

    // Follow the reader: the service whose row sits nearest a line 35% down
    // the screen drives the sticky preview.
    const track = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let best = -1;
      let bestDistance = Infinity;
      services.forEach((service, index) => {
        const el = itemRefs.current.get(service.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const distance = rect.top <= line && rect.bottom >= line ? 0 : Math.min(Math.abs(rect.top - line), Math.abs(rect.bottom - line));
        if (distance < bestDistance) {
          bestDistance = distance;
          best = index;
        }
      });
      if (best >= 0) setActive(best);
    };

    // A panel folds once it is fully above the screen and scrolling has paused,
    // so the correction never interrupts a smooth or momentum scroll.
    const fold = () => {
      const folding: string[] = [];
      let pin: { el: HTMLElement; top: number } | null = null;
      services.forEach((service) => {
        const el = itemRefs.current.get(service.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0) {
          if (!closed.has(service.id)) folding.push(service.id);
        } else if (!pin) {
          pin = { el, top: rect.top };
        }
      });
      if (!folding.length) return;
      if (!pin && listEnd.current) pin = { el: listEnd.current, top: listEnd.current.getBoundingClientRect().top };
      anchor.current = pin;
      setInstant(new Set(folding));
      setClosed((previous) => new Set([...previous, ...folding]));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(track);
      window.clearTimeout(settle);
      settle = window.setTimeout(fold, 150);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(settle);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [services, closed]);

  const activeService = services[active];

  return (
    <PageShell className="min-h-screen bg-[var(--paper)]">
      <Seo defaults={data.seo} data={data} {...hubMeta(data, 'services')} />
      {/* ---------- Masthead ---------- */}
      <header className="grain relative overflow-hidden bg-white px-6 pb-28 pt-40">
        <div className="pointer-events-none absolute -left-40 top-20 h-[560px] w-[560px] animate-drift rounded-full bg-[var(--ink)]/[0.04] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel className="mb-8">Service Suite</SectionLabel>
          </Reveal>

          <SplitText
            as="h1"
            text="Design Services in Nepal."
            accent={['Nepal.']}
            className="display mb-14 max-w-5xl text-[3.25rem] text-neutral-900 md:text-[7.5rem]"
          />

          <Reveal delay={0.3} className="max-w-2xl">
            <p className="text-lg font-light leading-relaxed text-neutral-500 md:text-2xl">
              I bridge the gap between complex technology and human emotion through strategic design
              and marketing.
            </p>
          </Reveal>
        </div>
      </header>

      {/* ---------- Scrolling capability marquee ---------- */}
      <div className="marquee-mask border-y border-black/[0.05] bg-[var(--paper)] py-6">
        <Marquee speed={38}>
          {['Product Design', 'Brand Identity', 'Design Systems', 'Motion', 'Growth Marketing', 'Webflow Build'].map(
            (item) => (
              <span key={item} className="flex items-center whitespace-nowrap px-8">
                <span className="text-2xl font-normal tracking-tight text-neutral-300 md:text-4xl">
                  {item}
                </span>
                <span className="ml-8 h-1.5 w-1.5 rounded-full bg-[var(--ink)]/60" />
              </span>
            ),
          )}
        </Marquee>
      </div>

      {/* ---------- Accordion + sticky preview ---------- */}
      <section className="px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_460px] lg:gap-24">
          {/* Accordion */}
          <div>
            {services.map((service, idx) => {
              const isOpen = !closed.has(service.id);
              const isActive = active === idx;
              const deliverables = service.deliverables ?? [];

              return (
                <Reveal
                  key={service.id}
                  delay={idx * 0.08}
                  className="border-b border-black/[0.07] first:border-t"
                >
                  <div
                    ref={(el) => {
                      if (el) itemRefs.current.set(service.id, el);
                      else itemRefs.current.delete(service.id);
                    }}
                  >
                  <button
                    onClick={() => {
                      toggle(service.id);
                      setActive(idx);
                    }}
                    onMouseEnter={() => !reduced && setActive(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`service-panel-${service.id}`}
                    className="group flex w-full items-center gap-6 py-8 text-left"
                  >
                    <span
                      className={`text-[11px] font-bold tabular-nums transition-colors duration-500 ${
                        isActive ? 'text-[var(--grey-1)]' : 'text-neutral-300'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <h2
                      className={`flex-1 text-3xl font-medium tracking-tight transition-colors duration-500 md:text-5xl ${
                        isActive && isOpen ? 'text-[var(--grey-1)]' : 'text-neutral-900 group-hover:text-neutral-500'
                      }`}
                    >
                      {service.title}
                    </h2>

                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                        isOpen
                          ? 'border-[var(--ink)] bg-[var(--ink)] text-white'
                          : 'border-black/10 text-neutral-400'
                      }`}
                    >
                      <Plus size={16} />
                    </motion.span>
                  </button>

                  {/* Always mounted, collapsed with a grid-rows transition, so
                      the copy stays in the DOM for search engines even when a
                      panel is folded. */}
                  <div
                    id={`service-panel-${service.id}`}
                    inert={!isOpen}
                    aria-hidden={!isOpen}
                    className={`grid ${
                      instant.has(service.id) || reduced ? '' : 'transition-[grid-template-rows,opacity] duration-500 ease-out'
                    } ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                      <div className="min-h-0 overflow-hidden">
                        <div className="pb-10 pl-0 md:pl-[3.25rem]">
                          {/* Mobile-only visual — the sticky panel is hidden below lg */}
                          <div className="mb-8 aspect-[16/10] overflow-hidden bg-neutral-100 lg:hidden">
                            <ServiceVisual service={service} />
                          </div>

                          <p className="mb-8 max-w-xl text-base font-light leading-relaxed text-neutral-500 md:text-lg">
                            {service.description}
                          </p>

                          <Stagger className="mb-10 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2" stagger={0.06}>
                            {deliverables.map((item) => (
                              <StaggerItem
                                key={item}
                                className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500"
                              >
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--ink)]/10">
                                  <Check size={10} className="text-[var(--grey-1)]" />
                                </span>
                                {item}
                              </StaggerItem>
                            ))}
                          </Stagger>

                          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                            {service.mode === 'page' ? (
                              <Link
                                to={`/services/${service.slug}`}
                                className="group/cta inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--grey-1)]"
                              >
                                <span className="link-wipe">View full service page</span>
                                <ArrowRight
                                  size={14}
                                  className="transition-transform duration-300 group-hover/cta:translate-x-1"
                                />
                              </Link>
                            ) : (
                              <a
                                href={service.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/cta inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--grey-1)]"
                              >
                                <span className="link-wipe">via Limi Creatives ↗</span>
                                <ArrowUpRight
                                  size={14}
                                  className="transition-transform duration-300 group-hover/cta:translate-x-1"
                                />
                              </a>
                            )}

                            <a
                              href={`mailto:${email}?subject=${encodeURIComponent(
                                `Enquiry — ${service.title}`,
                              )}`}
                              className="group/cta inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--grey-1)]"
                            >
                              <span className="link-wipe">Enquire about this service</span>
                              <ArrowRight
                                size={14}
                                className="transition-transform duration-300 group-hover/cta:translate-x-1"
                              />
                            </a>
                          </div>
                        </div>
                      </div>
                  </div>
                  </div>
                </Reveal>
              );
            })}

            <div ref={listEnd} aria-hidden />

            {services.length === 0 && (
              <div className="surface-inset py-20 text-center text-neutral-400">
                No services defined yet.
              </div>
            )}
          </div>

          {/* Sticky preview */}
          <div className="hidden lg:block">
            <div className="sticky top-32">
              <div className="border-t border-[var(--ink)]">
                <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                  {/* Direct render, not AnimatePresence mode="wait" — see the
                      note on the accordion above for why. The key still
                      forces a remount (and its entrance transition) on
                      every service switch, it just isn't crossfaded with the
                      outgoing image. */}
                  {activeService ? (
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="absolute inset-0"
                    >
                      <ServiceVisual service={activeService} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center bg-neutral-50"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-300">
                        Select a service
                      </p>
                    </motion.div>
                  )}
                </div>

                <div className="px-6 pb-6 pt-5">
                  <motion.div
                    key={activeService?.id ?? 'none'}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.25em] text-[var(--grey-1)]">
                      {activeService ? `Service ${String(active + 1).padStart(2, '0')}` : 'Overview'}
                    </p>
                    <h3 className="text-xl font-medium tracking-tight text-neutral-900">
                      {activeService?.title ?? 'Full service suite'}
                    </h3>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Engagement models ---------- */}
      <section className="border-t border-black/[0.05] bg-white px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel className="mb-8">How we work</SectionLabel>
          </Reveal>
          <SplitText
            as="h2"
            text="Three ways to engage."
            accent={['engage.']}
            className="display mb-16 text-4xl text-neutral-900 md:text-6xl"
          />

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3" stagger={0.12}>
            {ENGAGEMENTS.map((tier) => (
              <StaggerItem key={tier.name}>
                <motion.div
                  whileHover={reduced ? undefined : { y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className={`grain relative flex h-full flex-col overflow-hidden rounded-none p-9 ${
                    tier.featured
                      ? 'bg-neutral-900 text-white'
                      : 'border border-black/[0.06] bg-[var(--paper)]'
                  }`}
                >
                  {tier.featured && (
                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 animate-drift rounded-full bg-white/10 blur-[80px]" />
                  )}

                  <div className="relative z-10 flex flex-1 flex-col">
                    <div className="mb-8 flex items-baseline justify-between">
                      <h3
                        className={`text-2xl font-medium tracking-tight ${
                          tier.featured ? 'text-white' : 'text-neutral-900'
                        }`}
                      >
                        {tier.name}
                      </h3>
                      <span
                        className={`text-[9px] font-bold uppercase tracking-[0.2em] ${
                          tier.featured ? 'text-white/70' : 'text-[var(--grey-1)]'
                        }`}
                      >
                        {tier.meta}
                      </span>
                    </div>

                    <p
                      className={`mb-8 flex-1 text-sm font-light leading-relaxed ${
                        tier.featured ? 'text-neutral-300' : 'text-neutral-500'
                      }`}
                    >
                      {tier.desc}
                    </p>

                    <ul className="space-y-3">
                      {tier.points.map((point) => (
                        <li
                          key={point}
                          className={`flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] ${
                            tier.featured ? 'text-neutral-400' : 'text-neutral-500'
                          }`}
                        >
                          <span className="h-1 w-1 rounded-full bg-[var(--ink)]" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- FAQs ---------- */}
      <FaqSection faqs={data.pageFaqs?.services ?? []} title="Prices and practicalities." />

      {/* ---------- CTA ---------- */}
      <section className="px-6 py-28">
        <Reveal className="mx-auto max-w-7xl">
          <div data-nav-theme="dark" className="grain relative overflow-hidden bg-neutral-900 p-12 md:p-24">
            <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] animate-drift rounded-full bg-white/10 blur-[120px]" />

            <div className="relative z-10 flex flex-col items-center justify-between gap-12 md:flex-row">
              <div className="max-w-xl text-center md:text-left">
                <SplitText
                  as="h2"
                  text="Ready to evolve your digital presence?"
                  accent={['digital', 'presence?']}
                  className="display mb-6 text-4xl text-white md:text-6xl"
                />
                <Reveal delay={0.3}>
                  <p className="text-lg font-light text-neutral-400">
                    Let's discuss how we can scale your project with precision and soul.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.4} direction="left">
                <Magnetic strength={0.3}>
                  <a
                    href={`mailto:${email}?subject=Booking%20a%20consult`}
                    className="group inline-flex items-center gap-5 rounded-full bg-white py-4 pl-9 pr-3 shadow-2xl transition-colors duration-500 hover:bg-[var(--ink)]"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-900 transition-colors duration-500 group-hover:text-white">
                      Book a consult
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 transition-colors duration-500 group-hover:bg-white">
                      <ArrowRight
                        size={16}
                        className="text-neutral-900 transition-transform duration-500 group-hover:translate-x-0.5"
                      />
                    </span>
                  </a>
                </Magnetic>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
};

export default ServicesPage;
