import type { Project } from '../types.js';

/**
 * Real client work, written in the repo so it is reviewed like code.
 *
 * Same rule as content/posts: this is the seed. The live site reads the
 * stored document, so a change here reaches visitors once it is pushed to the
 * store (scripts/push-projects.mjs) or saved from the dashboard.
 *
 * Copy is about how the work was done, not about the client's numbers.
 */
const w = (slug: string, file: string) => `/work/${slug}/${file}.webp`;

export const REAL_PROJECTS: Project[] = [
  {
    id: 'nepse-labs',
    slug: 'nepse-labs',
    title: 'NEPSE Labs',
    subtitle: 'Landing page, design system and the whole stock-market platform behind it',
    category: 'UI/UX Design',
    description:
      'A stock-market research platform for Nepali investors: live charts, stock pages, broker data, calculators and Pro tools. I designed the landing page and the system behind it, in light and dark, from desktop down to phone.',
    image: w('nepse-labs', 'cover'),
    images: [
      w('nepse-labs', 'stock-details'),
      w('nepse-labs', 'mobile'),
      w('nepse-labs', 'pricing'),
      w('nepse-labs', 'calculator'),
    ],
    caseStudy: '',
    challenge:
      'NEPSE data is dense. A single stock has prices, financial statements, dividends, broker flows and floorsheet trades, and most Nepali investors meet all of it at once on sites built like spreadsheets. NEPSE Labs wanted the opposite: a product a first-time investor can read, with enough depth that a full-time trader stays. They also wanted free tools that are good enough to bring people in, and Pro features that feel worth paying for without making the free side feel broken.',
    approach:
      "I started from the client's own wireframes and FigJam feature list and kept to it. Visuals were mine to push; features and tabs were theirs to decide. The first screen of the site is a live market dashboard rather than a marketing hero, because the data is the pitch.\n\nFrom there I built a proper design system: colour tokens for light and dark, type styles (Montserrat for headings, Karla for interface text, Geist Mono for every number so columns line up, Mukta for Nepali), and components for tables, charts, chips and tabs. Green is the only colour you can click. A small lime accent marks Pro, and a whole family of locked states shows what Pro unlocks without hiding the page behind a wall.\n\nThe stock page was the hardest screen: price chart, today's trading, shareholding, key stats, financials, dividend history and peers, in an order that answers the questions an investor actually asks, top to bottom. Every screen was designed at desktop, tablet and phone, in both themes, and wired into clickable prototypes so the developers could see the flows, not just the frames.",
    outcome:
      'The landing page, stock pages, calculators and pricing are live at nepselabs.com, built from these designs. Work continues on the next parts of the platform, including the community site and the backtesting engine, round by round with the client.',
    results: [],
    year: '2026',
    client: 'NEPSE Labs',
    role: 'UI/UX designer',
    timeline: 'Ongoing since 2026',
    services: ['UI/UX design', 'Design system', 'Prototyping', 'Responsive design', 'Dark mode'],
    agencies: ['Nomor'],
    liveUrl: 'https://nepselabs.com',
    featured: true,
  },
  {
    id: 'mortgage-superheroes',
    slug: 'mortgage-superheroes',
    title: 'Mortgage Superheroes',
    subtitle: 'Brand, hero characters, website and the marketing that runs on them',
    category: 'Branding',
    description:
      'An Australian mortgage broker who wanted home loans to feel less frightening. We built the brand around a cast of superheroes, designed and developed the website, and now run the social content and videos every week.',
    image: w('mortgage-superheroes', 'cover'),
    images: [
      w('mortgage-superheroes', 'heroes'),
      w('mortgage-superheroes', 'site-services'),
      w('mortgage-superheroes', 'mobile'),
      w('mortgage-superheroes', 'videos'),
      w('mortgage-superheroes', 'playbook-post'),
    ],
    caseStudy: '',
    challenge:
      'Roshan Bhattarai is a mortgage broker in Tasmania who works with families across Australia. Mortgage websites all look the same: stock photos of keys, a rate table and a wall of fine print. He wanted people to remember him, and to feel that someone was on their side through the biggest purchase of their life. He also did not want to sound like a salesman. No award badges, no bragging, no promised rates.',
    approach:
      'We built the brand on one idea: not every hero wears a cape. Each loan type got its own hero (Hearth Hero for first home buyers, Rate Renegade for refinancing, Equity Guardian, Debt Buster, SME Bro and Capital Titan). We designed the characters, the teal and yellow palette and the logo, so every service has a face people can remember.\n\nThe website came next. We designed and developed mortgagesuperheroes.com.au with the heroes leading each service, a borrowing-power calculator, plain-English articles and one clear action on every page: book a call with Roshan.\n\nThen the marketing. Every week we plan, design and post content: recap posts, quizzes, a Mortgage Playbook video series, and short talking-head videos we script with Roshan and edit with natural colour, clean audio and captions on the words that matter. We keep the tone general and honest, because that is how Roshan talks to his clients.',
    outcome:
      'The site is live, the heroes now carry every post and video, and the weekly content calendar keeps running through the Limi Creatives content system, with Roshan reviewing before anything goes out.',
    results: [],
    year: '2026',
    client: 'Mortgage Superheroes',
    role: 'Brand, web and marketing lead',
    timeline: 'Ongoing since 2026',
    services: ['Branding', 'Character design', 'Web design', 'Web development', 'Social media', 'Video editing'],
    agencies: ['Limi Creatives'],
    liveUrl: 'https://www.mortgagesuperheroes.com.au',
    featured: true,
  },
  {
    id: 'corvian-advisory',
    slug: 'corvian-advisory',
    title: 'Corvian Advisory',
    subtitle: 'A corporate finance firm in Dubai, redesigned and set up to be found',
    category: 'SEO',
    description:
      'Corvian Advisory handles valuation, deals, tax and advisory work for businesses in the UAE and the GCC. We rebuilt their website and its SEO foundation so the right business owners can find them when they search.',
    image: w('corvian-advisory', 'cover'),
    images: [w('corvian-advisory', 'services'), w('corvian-advisory', 'mobile')],
    caseStudy: '',
    challenge:
      'Advisory firms sell trust, and the people who hire them search for very specific things: business valuation in Dubai, M&A advisory in the UAE, IFRS valuation. Corvian had six service lines and a strong senior team, but the old site said too little about each service for a search engine to rank it, and it did not look like a firm you would hand a deal to.',
    approach:
      'We started with structure. Every service line got its own page with a clear heading, the questions clients actually ask, and a path to an enquiry, so each one can rank for what it is rather than the whole firm competing for one homepage. The design is quiet and confident: dark skyline imagery, plenty of space, gold only on the actions. The client likes black and white, so the branding leans that way and the photography carries the colour.\n\nOn the technical side the site has clean URLs, page titles and descriptions written for search, fast mobile pages and a blog the team can publish to, with articles planned around the services so each one builds authority for a page that sells.',
    outcome:
      'The new site is live at corvianadvisory.com. The SEO work from here is steady: articles around each service and small improvements to pages as search data comes in.',
    results: [],
    year: '2026',
    client: 'Corvian Advisory',
    role: 'SEO and design lead',
    timeline: '2026',
    services: ['SEO', 'Technical SEO', 'Web design', 'Content plan'],
    agencies: ['Nomor'],
    liveUrl: 'https://corvianadvisory.com',
    featured: true,
  },
  {
    id: 'seoxpert',
    slug: 'seoxpert',
    title: 'SEOxpert',
    subtitle: 'Website UI for a Melbourne SEO agency',
    category: 'UI/UX Design',
    description:
      'SEOxpert is an SEO agency in Melbourne. I designed the UI for their website: a page that has to prove the agency knows search, and turn a visitor into a free-quote request without feeling pushy.',
    image: w('seoxpert', 'cover'),
    images: [w('seoxpert', 'sections'), w('seoxpert', 'mobile')],
    caseStudy: '',
    challenge:
      'An SEO agency is judged by its own website before anyone reads a word. It has to load fast, read clearly and show the kind of results-led thinking the agency sells. The audience is Melbourne business owners who have usually been burned by an agency before, so the page had to feel honest, local and practical rather than full of promises.',
    approach:
      'I designed the site around one action: enter your website and get a free quote. It sits in the hero and comes back at natural points down the page. The visual language is calm green on white, with small data cards (traffic, leads, conversions) floating around real photography, so the page looks like the work instead of describing it.\n\nThe sections follow the order a sceptical buyer thinks in: what the agency does, how it does it, and why the results last, with the quote form never far away. Service and blog templates use the same components, so the agency can add pages without a designer. Every layout was designed for mobile as carefully as desktop, since that is where most local search starts.',
    outcome: 'The design is live at seoxpert.com.au.',
    results: [],
    year: '2026',
    client: 'SEOxpert',
    role: 'UI designer',
    timeline: '2026',
    services: ['UI design', 'Landing page', 'Responsive design'],
    agencies: ['Nomor'],
    liveUrl: 'https://seoxpert.com.au',
    featured: false,
  },
  {
    id: 'limi-creatives-website',
    slug: 'limi-creatives-website',
    title: 'Limi Creatives website',
    subtitle: "Our agency's own site, designed to sound like the agency",
    category: 'Web Design',
    description:
      'Limi Creatives is the creative and marketing agency I co-founded and help run. I designed its website: bold, playful and direct, the way we talk to clients.',
    image: w('limi-creatives-website', 'cover'),
    images: [w('limi-creatives-website', 'mobile')],
    caseStudy: '',
    challenge:
      "An agency's site is its first piece of work a client sees. Most agency sites in Nepal say the same three things over the same stock photos. We wanted ours to show our personality in the first second, explain clearly what we do (SEO, content, paid ads, design and video) and make it easy to start a conversation.",
    approach:
      'The hero reads as one sentence built from type and small icons, "Marketing that helps you grow for good", so the line is the design. Red and black carry the brand, with a fine grid behind everything as a nod to how we plan. Each service has its own page written around the problem it solves, with a clear next step at the end.\n\nThe site also holds our work, a gallery of the team and a blog for marketing in Nepal. Navigation stays short, and every page ends with one action. On mobile the type scales down without losing the playful layout, because most of our clients first find us on their phones.',
    outcome:
      'The site is live at limicreatives.com and is where our clients, case studies and service pages live. This portfolio links to it for SEO, content and paid advertising work.',
    results: [],
    year: '2026',
    client: 'Limi Creatives',
    role: 'Co-founder, designer',
    timeline: '2026',
    services: ['Web design', 'Brand voice', 'Responsive design'],
    agencies: ['Limi Creatives'],
    liveUrl: 'https://limicreatives.com',
    featured: false,
  },
  {
    id: 'nomor-website',
    slug: 'nomor-website',
    title: 'Nomor website',
    subtitle: 'A tech company that promises less hassle, and a site that keeps that promise',
    category: 'Web Design',
    description:
      'Nomor designs, builds and secures websites, apps and automations. I designed its website around one promise: tech should help, not hassle.',
    image: w('nomor-website', 'cover'),
    images: [w('nomor-website', 'sections'), w('nomor-website', 'mobile')],
    caseStudy: '',
    challenge:
      'Software companies tend to describe themselves in jargon. Nomor works with business owners who want a website, an app or an automation that simply works, and who are tired of tech slowing them down. The site had to make a technical company feel calm and easy to approach, and still show real depth in its work.',
    approach:
      'The homepage leads with the promise in plain words, "Tech should help, not hassle. We make tech effortless." The design is light and quiet, with Nomor orange used sparingly and a rounded ring shape taken from the logo. Work is shown as real projects with the client and what was built. There is an assistant on every page, so a visitor can ask a question instead of filling in a form.\n\nService pages explain what each offer covers (websites, apps, automations, hosting) in the language a business owner uses, and the site is built to be fast, because a slow site from a tech company says everything.',
    outcome: 'The site is live at nomor.tech and is where Nomor shows its client work.',
    results: [],
    year: '2026',
    client: 'Nomor',
    role: 'Designer',
    timeline: '2026',
    services: ['Web design', 'UX writing', 'Responsive design'],
    agencies: ['Nomor'],
    liveUrl: 'https://nomor.tech',
    featured: false,
  },
  {
    id: 'shopit-nepal',
    slug: 'shopit-nepal',
    title: 'Shopit Nepal',
    subtitle: 'An instant grocery and food delivery brand in Kathmandu, from website to daily content',
    category: 'Web Design',
    description:
      'Shopit Nepal delivers groceries, food from its cloud kitchen and drinks around Kathmandu. We designed their website and have run their content for a year: posts, ads and videos written for how Kathmandu actually orders.',
    image: w('shopit-nepal', 'cover'),
    images: [w('shopit-nepal', 'site'), w('shopit-nepal', 'mobile'), w('shopit-nepal', 'posts')],
    caseStudy: '',
    challenge:
      'Delivery is a crowded space in Kathmandu, and people choose by habit. Shopit had a wide range (groceries, a cloud kitchen, liquor, daily basics) and a promise of delivery in minutes, but needed a store that is quick to use and content that gives people a reason to open the app tonight instead of next week.',
    approach:
      'The website is built like a shop window: offers and the spin-the-wheel reward up top, the kitchen menu next, then categories, so someone hungry gets to food in one scroll and someone shopping for the week gets to categories just as fast. Product cards show the price below MRP clearly, because that is the reason many people switch.\n\nFor content we write in the way people talk. Headlines are in Romanised Nepali ("Momo khane mann?", "Aaja ke chaiyo?", "Vok lagyo?") and posts are tied to moments: late-night cravings, a party at home, festivals, the kitchen reopening after Dashain. Each post shows real menu items and prices from the store. Video ads and reels follow the same voice, and campaigns are planned around the calendar so there is always something timely to say.',
    outcome:
      'We have worked with Shopit for a year. The website is live at shopitnepal.com, and we still plan and post their content every week, adjusting it to what people order and engage with.',
    results: [],
    year: '2025',
    client: 'Shopit Nepal',
    role: 'Web designer and content lead',
    timeline: '1 year, ongoing',
    services: ['Web design', 'Social media', 'Ad creatives', 'Video ads', 'Campaign planning'],
    agencies: ['Limi Creatives', 'Nomor'],
    liveUrl: 'https://shopitnepal.com',
    featured: true,
  },
  {
    id: 'everest-it',
    slug: 'everest-it',
    title: 'Everest IT',
    subtitle: 'Video and social content for an IT training school in Nepal and the US',
    category: 'Content & Video',
    description:
      'Everest IT trains people from zero to IT jobs, online and in class, with students in Nepal and the US. We make their videos and posts: scripts, shoots, edits and course launch campaigns.',
    image: w('everest-it', 'cover'),
    images: [w('everest-it', 'classes'), w('everest-it', 'ccna-poster')],
    caseStudy: '',
    challenge:
      'People thinking about an IT career are nervous. They wonder whether online classes can be practical, whether they need a background in computers, and whether the jobs are real. Everest IT had real answers (hands-on labs, live classes, graduates working in the field) but needed content that showed them instead of claiming them.',
    approach:
      'We built the content around proof. We filmed students at the server rack, live online classes with learners joining from Nepal and the US, and the founder and instructors explaining things in plain Nepali and English. Each video is scripted around one question a student actually asks, like "Can an online class be practical?" or "Is AI taking IT jobs?", and edited to answer it in under a minute with captions.\n\nCourse launches, such as the CCNA batch, get their own campaign: a poster in English and Nepali with the start date, what you learn and who it is for, followed by videos counting down to the first class. We also covered the October 2026 graduation day, and posts for festivals and announcements follow the same school style.',
    outcome:
      'We continue to script, shoot and edit Everest IT’s videos and design their course campaigns.',
    results: [],
    year: '2026',
    client: 'Everest IT',
    role: 'Content and video lead',
    timeline: 'Ongoing since 2026',
    services: ['Video production', 'Scriptwriting', 'Video editing', 'Social media', 'Campaign design'],
    agencies: ['Limi Creatives'],
    liveUrl: '',
    featured: false,
  },
  {
    id: 'times-computer',
    slug: 'times-computer',
    title: 'Times Computer Solutions',
    subtitle: 'Repair-shop videos for a laptop and Mac repair centre in Putalisadak',
    category: 'Content & Video',
    description:
      "Times Computer Solutions repairs laptops, Macs and motherboards in Putalisadak, Kathmandu. We script and edit their videos so people can see the repair bench and trust it before they walk in.",
    image: w('times-computer', 'cover'),
    images: [w('times-computer', 'videos'), w('times-computer', 'dashain')],
    caseStudy: '',
    challenge:
      "Repair shops are hard to trust. Most people only look for one when a laptop won't turn on, and then they worry about being overcharged or losing their data. Times Computer does chip-level repair that many shops send away, but nobody could see that from the street.",
    approach:
      'We put the bench on camera. The videos show the microscope, the board and the repair, with short Nepali lines on screen ("Laptop on nai bhayena?", "Afnai lab ma", "Chipsamma repair") so the message lands even on mute. One series is built around a real Google review from a customer whose dead Mac was fixed in a day for a fraction of the price he was quoted elsewhere. We turned that story into a short with motion graphics and a clear ending: where the shop is and how to reach it.\n\nThe look stays consistent across everything: brand blue, a 3D studio style for graphics, and the same end card with the address in Putalisadak. Festival posts like Dashain use the same system.',
    outcome:
      'The videos are part of an ongoing content plan for the shop, alongside festival and offer posts in the same style.',
    results: [],
    year: '2026',
    client: 'Times Computer Solutions',
    role: 'Content and video lead',
    timeline: 'Ongoing since 2026',
    services: ['Scriptwriting', 'Video editing', 'Motion graphics', 'Social media'],
    agencies: ['Limi Creatives'],
    liveUrl: '',
    featured: false,
  },
  {
    id: 'it-mart',
    slug: 'it-mart',
    title: 'IT Mart',
    subtitle: 'Campaigns and social content for a genuine-laptop store in Kathmandu',
    category: 'Content & Video',
    description:
      'IT Mart sells genuine laptops, accessories and software in Kathmandu and runs its own repair and care service. We design their campaigns and posts around one message: genuine products, genuine value.',
    image: w('it-mart', 'cover'),
    images: [w('it-mart', 'store')],
    caseStudy: '',
    challenge:
      'Laptop buyers in Kathmandu compare prices across dozens of shops on Facebook, and many listings are grey imports with no real warranty. IT Mart is an authorised seller for Lenovo, Dell, HP, ASUS, Acer and LG, but in a busy feed that difference is easy to miss.',
    approach:
      'We made "genuine" the centre of the content. Posts lead with the authorised brands and the warranty, show real products with clear prices, and explain the after-sales care (pickup and drop, quick repair turnaround) that a cheaper listing cannot offer. The visual style is bright and loud on purpose: IT Mart blue, a yellow highlight, chunky type and laptops cut out large, so the posts stand out in a feed full of plain product photos.\n\nSeasonal campaigns, like Dashain, carry the same style with festival greetings and offers, so the brand looks the same whether someone sees a sale, a new arrival or a holiday post.',
    outcome: 'We continue to plan and design IT Mart’s campaigns and social posts through the year.',
    results: [],
    year: '2026',
    client: 'IT Mart',
    role: 'Content lead',
    timeline: 'Ongoing since 2026',
    services: ['Social media', 'Campaign design', 'Ad creatives'],
    agencies: ['Limi Creatives'],
    liveUrl: 'https://itmart.com.np',
    featured: false,
  },
  {
    id: 'studio-btb',
    slug: 'studio-btb',
    title: 'Studio BTB',
    subtitle: 'A marketing film for Nepali card games, made for Dashain',
    category: 'Content & Video',
    description:
      'Studio BTB, by Beneath The Blueprint, makes Nepali card games: Bolchha Bhulchha, Paltaune Paheli and Ukhaan Charades. We made their marketing video for the Dashain season, when families sit down together to play.',
    image: w('studio-btb', 'cover'),
    images: [w('studio-btb', 'stills')],
    caseStudy: '',
    challenge:
      'Card games are a Dashain tradition in Nepal, and most families play the same games every year. Studio BTB had made something new and fully Nepali: party games with Nepali words, riddles and charades. In a short video they needed to show what each game is, how it plays and why it belongs on the table this Dashain, then get people to order.',
    approach:
      'We built the video like a game night. A host introduces each game in turn and the camera stays close on the cards and the hands playing them, with bold Nepali titles for each game and short lines on screen explaining the rules. The festival is in every frame: tika, jamara, swings and the feeling of a full house. The ending is a clear call to order.\n\nThe edit is quick but readable: one idea per shot, captions in Nepali, and the colourful card art used as the visual thread between scenes.',
    outcome:
      'The film was made for the Dashain season to bring orders in for all three games, in the voice of the brand: playful, warm and very Nepali.',
    results: [],
    year: '2026',
    client: 'Studio BTB',
    role: 'Creative and video lead',
    timeline: 'Dashain 2026',
    services: ['Video production', 'Scriptwriting', 'Video editing'],
    agencies: ['Limi Creatives'],
    liveUrl: '',
    featured: false,
  },
];
