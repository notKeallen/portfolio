/**
 * Every text, link and screenshot on the page lives here.
 * To change what the site says, edit this file; the components only lay it out.
 */

import type { StaticImageData } from "next/image";

import algoDesktop from "@/images/algo-desktop.webp";
import algoPhone from "@/images/algo-phone.webp";
import blitzDesktop from "@/images/blitz-desktop.webp";
import blitzPhone from "@/images/blitz-phone.webp";
import hubDesktop from "@/images/hub-desktop.webp";
import hubPhone from "@/images/hub-phone.webp";
import strikeDesktop from "@/images/strike-desktop.webp";
import strikePhone from "@/images/strike-phone.webp";

export type Project = {
  name: string;
  summary: string;
  points: string[];
  stack: string[];
  code: { label: string; url: string }[];
  /** The same screen on a desktop and on a phone, and one description for both. */
  wide: StaticImageData;
  phone: StaticImageData;
  alt: string;
  caption: string;
};

export type Fact = { name: string; text: string };

const github = "https://github.com/notKeallen";

export const site = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  title: "Nemanja Maslaković, team lead and full-stack engineer",
  description:
    "Team lead and full-stack engineer from Belgrade. Prediction markets, trading platforms and real-time web apps.",
};

export const person = {
  name: "Nemanja Maslaković",
  role: "Team lead and full-stack engineer",
  city: "Belgrade",
  country: "Serbia",
  email: "neca2609@gmail.com",
  github,
  linkedin: "https://www.linkedin.com/in/nemanja-maslakovic-90616720a",
  cv: "/Nemanja_Maslakovic_CV.pdf",
};

export const hero = {
  title: "I lead teams that build real-time trading platforms.",
  intro:
    "Team lead and full-stack engineer from Belgrade. Since April 2026 I have led the team behind Strike Markets, a prediction market platform we built from scratch.",
};

export const trading = {
  title: "Trading platforms",
  intro:
    "Prediction markets, trading bots, short trades and copy trading. I led all four projects as team lead and software architect, and built them with a small team. The code is private, and I am glad to walk you through it on a call.",
};

/** The carousel. It turns in a circle, so any number of projects from three up will do. */
export const projects: Project[] = [
  {
    name: "Strike Markets",
    summary:
      "A prediction market platform. People trade on politics, sports, crypto and culture at live odds, on a demo account or in funded challenges with strict rules.",
    points: [
      "Live odds come from Polymarket and Kalshi over WebSockets, with REST polling as the fallback.",
      "Money is stored in whole micro-dollars and every movement is a ledger entry. When a market has no real price, the page shows a dash instead of a guess.",
      "Challenge accounts go through a rule engine that checks drawdown, daily loss, position limits and profit targets. Staff follow them in an admin panel with roles and an audit log.",
    ],
    stack: ["TypeScript", "Node.js", "Express", "PostgreSQL", "WebSockets", "Next.js", "React", "Tailwind CSS", "Clerk"],
    code: [
      { label: "Backend", url: `${github}/polymarketback` },
      { label: "Web app", url: `${github}/polymarketfront` },
      { label: "Admin panel", url: `${github}/apanel` },
    ],
    wide: strikeDesktop,
    phone: strikePhone,
    alt: "Strike Markets: Hull City against Liverpool, a chart with the live odds for both teams and a draw, and a panel for buying Yes or No.",
    caption: "Hull City against Liverpool, live on 26 December 2026. Local build, real market data.",
  },
  {
    name: "Algo trading platform",
    summary:
      "Where trading bots for prediction markets are written, tested and run, with a portal where customers compare them.",
    points: [
      "The same Python strategy runs unchanged in a backtest, in paper trading and in live mode.",
      "Backtests replay market data that the platform recorded itself.",
      "On Kalshi and Polymarket the server only publishes target positions. The executor on the customer's side holds the keys and places the orders.",
    ],
    stack: ["Python", "FastAPI", "SQLite", "Docker", "Next.js", "TypeScript"],
    code: [
      { label: "Platform", url: `${github}/algoback` },
      { label: "Customer portal", url: `${github}/algofront` },
      { label: "Executor", url: `${github}/algos-executor` },
    ],
    wide: algoDesktop,
    phone: algoPhone,
    alt: "The customer portal: the equity curve of one algorithm, from 10,000 to 12,710 dollars in sample data.",
    caption: "An algorithm's page in the customer portal. Local build, sample data.",
  },
  {
    name: "Summit Blitz",
    summary:
      "A demo terminal for short trades. Pick a market, say up or down, choose how long, and the trade settles when the time runs out.",
    points: [
      "Prices come from six sources, from Binance to Alpaca, and each one sits behind the same adapter.",
      "Open trades survive a server restart. With no live price at expiry, the stake goes back and the reason is written on the trade.",
      "The two codebases carry more than 1,800 automated tests.",
    ],
    stack: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "Drizzle", "WebSockets", "Next.js", "Vitest"],
    code: [
      { label: "Backend", url: `${github}/summit-blitz-back` },
      { label: "Terminal", url: `${github}/summit-blitz-front` },
    ],
    wide: blitzDesktop,
    phone: blitzPhone,
    alt: "The Summit Blitz terminal: Bitcoin candles with an open trade marked on the chart, next to the trade amount and duration.",
    caption: "A trade open on Bitcoin. Local build, demo money.",
  },
  {
    name: "Summit Portal",
    summary:
      "The front end of a copy trading hub: find traders and automated strategies, see how they performed, then follow or copy them.",
    points: [
      "One provider holds every active copy, so the dashboard, the dialogs and the follow buttons always agree.",
      "It runs on typed sample data, ready to be swapped for a real API without touching the components.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts"],
    code: [{ label: "Front end", url: `${github}/hubfront` }],
    wide: hubDesktop,
    phone: hubPhone,
    alt: "The Summit Portal dashboard: a chart comparing the portfolio with the S&P 500 over six months.",
    caption: "The dashboard. Local build, sample data.",
  },
];

export const casinos = {
  title: "Online casinos",
  intro: "Three casino sites I worked on as a full-stack developer at Mr.\u00a0O\u00a0Casino.",
  /** Each name is split in two, one line for each half. */
  sites: [
    { name: ["Mr. O", "Casino"], url: "https://mrocasino.com" },
    { name: ["Eternal", "Slots"], url: "https://eternalslots.com" },
    { name: ["Goat", "Spins"], url: "https://goatspins.com" },
  ],
  work: [
    {
      name: "From React to Next.js",
      text: "Moved legacy React applications to Next.js, and worked on their performance and SEO.",
    },
    {
      name: "New sites",
      text: "Built casino and iGaming products from scratch, with Casino Development Kit (CDK) libraries to ship them faster.",
    },
    {
      name: "APIs and sessions",
      text: "REST APIs with Node.js and Express on MySQL, PostgreSQL and SQLite, with Redis for caching and sessions.",
    },
    {
      name: "Automated content",
      text: "Connected headless CMS platforms and automated the updates, so less content had to be entered by hand.",
    },
  ] satisfies Fact[],
};

export const scraping = {
  title: "Web scraping at Neobits",
  intro:
    "For two years my job was to turn web pages into rows in a database, and to keep that working while the pages kept changing.",
  work: [
    {
      name: "Pipelines",
      text: "Built and maintained scrapers in Python and PHP, with Selenium and Playwright.",
    },
    {
      name: "Extraction",
      text: "Worked out page structures with HTML, CSS and XPath, and designed the MySQL schemas for the results.",
    },
    {
      name: "Repairs",
      text: "Watched the runs and fixed what broke because of site changes, CAPTCHAs and access limits.",
    },
    {
      name: "Reports",
      text: "Managed the backlog in Jira and presented data reports to stakeholders.",
    },
  ] satisfies Fact[],
  /** The small illustration of a page turning into rows. The icons are paths in a 24 by 24 box. */
  example: {
    address: "shop.example/tools",
    products: [
      {
        name: "Label printer",
        price: "129.00",
        stock: "14",
        icon: "M7 9V4h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v6H7z",
      },
      {
        name: "Lab scale",
        price: "84.50",
        stock: "3",
        icon: "M5 5h14M12 5v4M6 9h12a2 2 0 0 1 2 1.7l1 6.3a2 2 0 0 1-2 2.3H5A2 2 0 0 1 3 17l1-6.3A2 2 0 0 1 6 9ZM9 14.5h6",
      },
      {
        name: "Tape measure",
        price: "12.90",
        stock: "260",
        icon: "M4 17V11a7 7 0 0 1 14 0v6ZM4 17h17v3M11 8.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",
      },
      {
        name: "Barcode scanner",
        price: "59.00",
        stock: "41",
        icon: "M4 6v12M7.5 6v9M11 6v12M14 6v9M17 6v12M20 6v12",
      },
    ],
  },
};

export const jobs = [
  {
    company: "Strike Markets",
    role: "Team Lead",
    dates: "April 2026 to present",
    summary:
      "I lead the team that designed and built the platform from the ground up, and I am responsible for its architecture, technical direction, planning and delivery. The work covers the trading and settlement engine, real-time prices, betting bots and the web app, with USDC deposits and withdrawals on Polygon.",
  },
  {
    company: "Mr. O Casino",
    role: "Full-Stack Web Developer",
    dates: "May 2024 to April 2026",
    summary:
      "Casino and iGaming products, from the code to functional testing, project planning and UI/UX design.",
  },
  {
    company: "Neobits",
    role: "Web Scraping Specialist",
    dates: "March 2022 to May 2024",
    summary: "Collecting data from the web: the scrapers, the database behind them and the reports made from the results.",
  },
];

export const education = {
  school: "ICT College of Vocational Studies, Belgrade",
  subject: "Information Technology",
  dates: "2020 to 2025",
};

export const about = [
  "I started in 2022 with web scraping. Two years of casino products followed: moving old React apps to Next.js, building new sites and writing the APIs behind them.",
  "Now I lead a team. I decide what we build, how and why, and I plan the work. On some projects I write the code myself, on others I lead the people who write it, and I stay involved in every part.",
];

export const stack = [
  { name: "Languages", items: ["TypeScript", "JavaScript", "Python", "PHP", "SQL"] },
  { name: "Front end", items: ["Next.js", "React", "HTML", "CSS", "SEO"] },
  { name: "Back end", items: ["Node.js", "Express", "REST APIs", "WebSockets"] },
  { name: "Data", items: ["PostgreSQL", "MySQL", "SQLite", "Redis"] },
  { name: "Web3", items: ["Privy", "wagmi", "USDC on Polygon"] },
  { name: "DevOps", items: ["Linux VPS", "PM2", "Caddy", "Vercel", "Git"] },
  { name: "Automation", items: ["Betting bots", "Playwright", "Selenium"] },
  { name: "Leadership", items: ["Team lead", "Architecture", "Planning"] },
];

export const contact = {
  title: "Get in touch",
  text: "Write to me about work, or ask me anything about the projects above.",
};
