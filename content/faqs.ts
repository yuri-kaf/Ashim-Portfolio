import type { Faq } from '../types.js';

/**
 * FAQ copy for the pages that need to rank, written against searches a
 * low-authority site can realistically win (Dec 2026 keyword check): price
 * questions ("website design price in nepal", "ecommerce website price in
 * nepal", "logo design price in nepal"), "freelance web designer nepal" and
 * "ui ux designer in nepal". The broad agency terms ("web design company in
 * nepal", "digital marketing agency in nepal") are held by Clutch and Upwork
 * listings, so they are not chased here.
 *
 * Prices are Ashim's own: the web ranges are the ones already published in the
 * UI/UX cost post, the logo, motion and ecommerce figures he set on 2026-12-09.
 * Each answer is plain text because it is also emitted as FAQPage schema.
 */

const faq = (id: string, question: string, answer: string): Faq => ({ id, question, answer });

const WEBSITE_PRICES =
  'A simple landing page usually costs NPR 10,000 to 25,000. A small business website of 5 to 10 pages sits around NPR 25,000 to 50,000. UI/UX for a web or mobile app is typically NPR 50,000 to 100,000, and bigger platforms such as marketplaces or fintech products start from NPR 100,000. Domain, hosting and ongoing maintenance are separate. The full breakdown is in my post on what UI/UX costs in Nepal.';

const ECOMMERCE_PRICE =
  'An online store with a product catalogue, cart and eSewa, Khalti or Fonepay checkout starts from NPR 100,000 (1 lakh). The final figure depends on how many products and categories you have, whether you need delivery zones or stock syncing, and who will add products after launch.';

const LOGO_PRICE =
  'A logo on its own costs NPR 10,000 to 25,000. A full brand identity, with the logo, colours, typography, social templates and a short guideline document, starts from NPR 40,000. Printing and signage are paid to the vendor separately.';

const MOTION_PRICE =
  'A short motion piece for social media, such as an animated post or a reel graphic, starts from NPR 5,000. A 60-second animated explainer starts from NPR 25,000. Voiceover and licensed music are quoted on top when the project needs them.';

export const PAGE_FAQS: { home: Faq[]; services: Faq[]; about: Faq[] } = {
  home: [
    faq(
      'home-what',
      'What does Ashim Kafle do?',
      'I am a UI/UX designer and marketer based in Kathmandu, Nepal. I design websites, apps and brands, and the teams I work with at Limi Creatives and Nomor build, launch and market them. Recent work includes the NEPSE Labs stock research platform, the Mortgage Superheroes brand and website, and Shopit Nepal.',
    ),
    faq(
      'home-freelance',
      'Are you a freelance web designer or an agency?',
      'Both, depending on what the project needs. Design work comes to me directly, the way it would with a freelance web designer in Nepal. When a project also needs development, content or ads, it runs through Limi Creatives or Nomor, the two companies I help run, so you still deal with one person from start to finish.',
    ),
    faq('home-price', 'How much does website design cost in Nepal?', WEBSITE_PRICES),
    faq(
      'home-abroad',
      'Do you work with clients outside Kathmandu or outside Nepal?',
      'Yes. Clients so far include businesses in Kathmandu, Australia and the UAE, such as Mortgage Superheroes and SEOxpert in Australia and Corvian Advisory in the UAE. Reviews happen over video calls and shared Figma files, so the process is the same wherever you are.',
    ),
    faq(
      'home-start',
      'How do I start a project with you?',
      'Send an email or use the contact page with a few lines about your business and what you need. We have a short call, I send a written quote with scope and timeline, and work starts once you approve it.',
    ),
  ],
  services: [
    faq('services-website', 'How much does a website cost in Nepal?', WEBSITE_PRICES),
    faq(
      'services-dynamic',
      'What is the price of a dynamic or ecommerce website in Nepal?',
      `A dynamic website, one you update yourself from a dashboard, usually lands at the top of the small business range or above it, depending on how many types of content it manages. ${ECOMMERCE_PRICE}`,
    ),
    faq('services-logo', 'How much does logo design cost in Nepal?', LOGO_PRICE),
    faq('services-motion', 'How much do motion graphics and animation cost?', MOTION_PRICE),
    faq(
      'services-marketing',
      'Do you also handle digital marketing and SEO?',
      'Yes, through Limi Creatives, the agency I co-founded. That covers social media content, reels and video, Meta and Google ads, and SEO. Mortgage Superheroes and Shopit Nepal are two clients where the same team runs the design and the marketing.',
    ),
    faq(
      'services-build',
      'Can you build the website as well as design it?',
      'Yes. I can hand over design files to your own developer, or the site can be built and launched by Nomor, the development company I work with. Say which you need when you ask for a quote, because it changes the scope and the price.',
    ),
  ],
  about: [
    faq(
      'about-who',
      'Who is Ashim Kafle?',
      'A UI/UX designer and marketer from Kathmandu. I co-founded Limi Creatives, where I am CMO, and I help run Nomor, a web and app development company. My work sits between design and marketing: making things that look good and also sell.',
    ),
    faq(
      'about-uiux',
      'Is there demand for UI/UX designers in Nepal?',
      'Yes. Nepali fintech, ecommerce and software teams hire for product design, and many designers here also work for clients abroad. My own work is a mix of both: NEPSE Labs and Shopit Nepal at home, SEOxpert and Mortgage Superheroes in Australia.',
    ),
    faq(
      'about-tools',
      'What tools do you design with?',
      'Figma for interface, web and brand design, Framer and Webflow for sites that need to launch fast, Blender for 3D, and React when a site needs custom code. Notion keeps each project and its feedback in one place.',
    ),
  ],
};

/** Price questions added to the three service pages, after their existing FAQs. */
export const SERVICE_FAQ_ADDITIONS: Record<string, Faq[]> = {
  'web-design': [
    faq('web-price', 'How much does website design cost in Nepal?', WEBSITE_PRICES),
    faq('web-ecommerce', 'How much does an ecommerce website cost in Nepal?', ECOMMERCE_PRICE),
    faq(
      'web-apps',
      'Do you design UI/UX for apps and software products?',
      'Yes. NEPSE Labs is an example: a stock market research platform where I designed the landing page and the product itself, including stock pages, charts, calculators and the mobile layouts, in light and dark themes.',
    ),
  ],
  branding: [faq('brand-price', 'How much does logo design cost in Nepal?', LOGO_PRICE)],
  'motion-animation': [faq('motion-price', 'How much does motion graphics work cost in Nepal?', MOTION_PRICE)],
};
