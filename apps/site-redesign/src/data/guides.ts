// The head-term guide pages, rendered by components/sections/guide-article.tsx.
//
// Copy is Notion "New-page briefs from head-term data", toggle **V1** → Copy,
// transcribed verbatim. Inline markup: **bold**, `code`, [label](href). Links
// stay absolute as written in the copy. "[publish date]" in each update history
// is the copy's own placeholder, left for the publish date.
//
// Each brief also sets rules the copy already follows; keep them when editing:
// no "best", "top", "only" or "first"; no Prisma limits in the first paragraph;
// "in one project", never "one bill" or "one plan"; Prisma ORM is optional; and
// competitor facts come from each vendor's own pages, dated under Sources.

export type GuideBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; columns: string[]; rows: string[][] }
  | { type: "cta"; text: string };

export type Guide = {
  path: string;
  seo: { title: string; description: string };
  back: { label: string; href: string };
  kicker: { label: string; color: string };
  title: string;
  /** The direct answer the page opens with. */
  answer: string;
  disclosure: string;
  sections: { heading: string; blocks: GuideBlock[] }[];
  faqs: { question: string; answer: string }[];
  /** A closing call to action after the FAQs, where the copy places one there. */
  closer?: string;
  sources: string[];
  updates: string[];
};

const FIRST_PUBLISHED = "[publish date]: first published.";

const SOURCED = "Rows are alphabetical. Figures are from each vendor's own pages, on the dates listed under Sources.";

export const supabaseAlternatives: Guide = {
  path: "/compare/supabase-alternatives",
  seo: {
    title: "Supabase alternatives: full backends and database-only options (2026)",
    description:
      "Supabase alternatives sorted by why teams leave: auth already solved, a free tier that pauses, or a Lovable or Next.js app outgrowing its first backend. Covers full backend platforms and managed PostgreSQL options.",
  },
  back: { label: "All comparisons", href: "/compare" },
  kicker: { label: "Comparison", color: "bg-prism-cyan-400" },
  title: "Supabase alternatives, sorted by why teams leave",
  answer:
    "The right Supabase alternative depends on what you use Supabase for. If you want auth, storage and realtime bundled with your database, look at full backend platforms such as Appwrite, Convex, Firebase or Nhost. If you've already solved auth and only need PostgreSQL, a managed PostgreSQL service such as Neon or Prisma Postgres is the simpler swap. The table below sorts the main options by what they include.",
  disclosure:
    "We make Prisma Compute and Prisma Postgres. For a side-by-side of Prisma Postgres and Supabase, see our [Supabase comparison](https://www.prisma.io/compare/supabase).",
  sections: [
    {
      heading: "Which Supabase alternatives are there, and what does each include?",
      blocks: [
        { type: "paragraph", text: SOURCED },
        {
          type: "table",
          columns: ["Alternative", "Database", "Auth, storage and realtime included?", "Free tier", "Best for"],
          rows: [
            [
              "Appwrite",
              "Document-style API; open source (BSD-3-Clause), cloud or self-hosted",
              "Yes: auth, storage, functions, realtime and messaging",
              "Free plan with 2 projects; free projects with no development activity for 7 days are paused",
              "An open-source backend bundle you can also self-host",
            ],
            [
              "Convex",
              "Reactive document-relational database, written in TypeScript",
              "Auth integrations, file storage and realtime queries",
              "Free plan with built-in limits; pay-as-you-go beyond them",
              "TypeScript apps that want queries to update the UI automatically",
            ],
            [
              "Firebase",
              "Cloud Firestore (NoSQL); PostgreSQL through Firebase SQL Connect on Cloud SQL",
              "Yes: auth, storage and functions",
              "Spark plan at no cost",
              "Mobile apps and teams already on Google Cloud",
            ],
            [
              "Neon",
              "Serverless PostgreSQL",
              "Auth and object storage as separate products",
              "Free plan with 100 CU-hours and 1 GB per project; no time limit, no credit card",
              "PostgreSQL with copy-on-write branches and point-in-time restore on every plan",
            ],
            [
              "Nhost",
              "PostgreSQL with a GraphQL API (Hasura)",
              "Yes: auth, storage and functions",
              "One active project on the free Starter plan; inactive free projects pause",
              "Teams that want PostgreSQL with GraphQL and a bundled backend",
            ],
            [
              "PocketBase",
              "Embedded SQLite in a single Go binary; open source, self-hosted",
              "Yes: auth, file storage and realtime",
              "Free (you host it)",
              "Small apps and prototypes on your own server",
            ],
            [
              "Prisma Postgres",
              "Managed PostgreSQL with built-in connection pooling; any PostgreSQL client works, Prisma ORM optional",
              "No; Prisma Compute can host the TypeScript app in the same project",
              "$0, no credit card, no time limit; 200,000 operations a month, 2 GB; no backups on Free",
              "Teams that already have auth and want managed PostgreSQL, with app hosting if they want it",
            ],
            [
              "Self-hosted Supabase",
              "PostgreSQL; open source (Apache 2.0)",
              "Yes, the same Supabase products on your own servers",
              "Free software; you pay for and run the servers",
              "Keeping the Supabase stack while controlling the infrastructure",
            ],
          ],
        },
      ],
    },
    {
      heading: "What's a Supabase alternative if I already have auth?",
      blocks: [
        {
          type: "paragraph",
          text: "If your app already handles sign-in with a separate auth service, you only need a database, and a managed PostgreSQL service is the simplest swap. Your schema and data move with standard PostgreSQL tools, and your app connects with the client it already uses.",
        },
        { type: "paragraph", text: "Two things are worth comparing:" },
        {
          type: "list",
          items: [
            "**How the database is billed.** Some services bill for compute time while the database is awake (Neon bills by CU-hour and suspends after 5 idle minutes). Others bill per operation. Prisma Postgres counts operations, so query duration doesn't change the price, and paid plans have a hard spend limit that's on by default.",
            "**Connection pooling for serverless code.** Short-lived functions open many connections. Neon and Prisma Postgres both include a pooler.",
          ],
        },
        {
          type: "paragraph",
          text: "If you've already solved auth and only need PostgreSQL, Prisma Postgres is managed PostgreSQL billed per operation, with app hosting in the same project if you want it. It works with Prisma ORM and with any other PostgreSQL client, including `pg`, Drizzle and Kysely.",
        },
      ],
    },
    {
      heading: "What if my Supabase free project keeps pausing?",
      blocks: [
        {
          type: "paragraph",
          text: "Supabase pauses free projects after a week of inactivity. Several alternatives have their own rules for idle free projects:",
        },
        {
          type: "list",
          items: [
            "**Appwrite** pauses free projects with no development activity for 7 consecutive days. Data isn't deleted.",
            "**Neon** keeps free projects with no time limit. Its compute suspends after 5 idle minutes and wakes on the next query.",
            "**Nhost** allows one active free project, and inactive free projects pause.",
            "**Prisma Postgres** has a free plan with no time limit that needs no credit card: 200,000 operations a month and 2 GB of storage. Once a month's operations are used, the workspace's databases stop accepting queries until the next month or an upgrade.",
            "**PocketBase and self-hosted Supabase** run on your own server, so they stay up as long as your server does.",
          ],
        },
        {
          type: "paragraph",
          text: "If losing data would be costly, note that free plans often have no backups. On Prisma Postgres, Starter adds daily snapshots, and Pro adds point-in-time recovery up to 10 minutes ago and 7 days back.",
        },
      ],
    },
    {
      heading: "What's a Supabase alternative for a Lovable or Next.js app?",
      blocks: [
        {
          type: "paragraph",
          text: "You don't have to move everything at once. The frontend can stay where it's hosted today. Lovable connects to Supabase and also offers Lovable Cloud for its backend, and either can be the right choice while an app is young.",
        },
        {
          type: "paragraph",
          text: "When you do move the database, the PostgreSQL data moves with `pg_dump` and `pg_restore`. A dump copies your schemas and data. It doesn't migrate Supabase Auth users, Storage objects, Realtime configuration or Edge Functions, so each of those needs its own plan before you switch production traffic. The [migrate from Supabase guide](https://www.prisma.io/docs/guides/switch-to-prisma-postgres/from-supabase) and our [Supabase comparison](https://www.prisma.io/compare/supabase) have the steps.",
        },
        {
          type: "paragraph",
          text: "For a Node.js, Bun or Next.js backend, Prisma Compute can host the app next to Prisma Postgres in one project, with a preview and its own new database for every pushed branch.",
        },
      ],
    },
    {
      heading: "Which alternative fits which team?",
      blocks: [
        {
          type: "list",
          items: [
            "**Want auth, storage and realtime from one vendor?** Appwrite, Convex, Firebase or Nhost, or self-hosted Supabase if you want to keep the same stack.",
            "**Want a reactive TypeScript backend with no SQL?** Convex.",
            "**Want PostgreSQL with point-in-time restore on a free plan?** Neon.",
            "**Want a single binary on your own server?** PocketBase.",
            "**Already have auth, and want managed PostgreSQL with app hosting in the same project?** Prisma Postgres with Prisma Compute.",
          ],
        },
        {
          type: "paragraph",
          text: "Prisma Postgres is the wrong choice if you want auth, storage or realtime included with the database, or point-in-time recovery on a free or Starter plan (it starts on Pro). Prisma Compute doesn't run WebSocket servers or have built-in cron today; both are planned for early 2027.",
        },
        {
          type: "cta",
          text: "[Start free](https://console.prisma.io/sign-up), no credit card. Or try a database first with `npx create-db@latest`: no sign-up, and it's deleted after 72 hours unless you claim it.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Which Supabase alternatives include auth?",
      answer:
        "Appwrite, Firebase, Nhost and PocketBase include auth, as does self-hosted Supabase. Convex works with auth providers, and Neon offers auth as a separate product. Prisma Postgres doesn't include auth, so you pair it with an auth service.",
    },
    {
      question: "Which Supabase alternatives are just a database?",
      answer:
        "Neon and Prisma Postgres are managed PostgreSQL services you connect to with any PostgreSQL client. Prisma Postgres can also host your TypeScript app on Prisma Compute in the same project.",
    },
    {
      question: "Which Supabase alternatives pause inactive free projects?",
      answer:
        "Appwrite pauses free projects after 7 days with no development activity, and Nhost pauses inactive free projects. Neon keeps free projects with no time limit and suspends idle compute until the next query. Prisma Postgres's free plan has no time limit.",
    },
    {
      question: "Can I use a separate auth service with a managed PostgreSQL database?",
      answer:
        "Yes. Your app verifies users with the auth service and reads and writes data in PostgreSQL. Keep authorization checks in your server code or in database row-level security.",
    },
    {
      question: "Where should a Lovable app's backend live if it leaves Supabase?",
      answer:
        "The PostgreSQL data can move to any managed PostgreSQL host with `pg_dump` and `pg_restore`, and the app server can run on a host for Node.js apps, such as Prisma Compute. Plan for auth, file storage and realtime separately, since a database dump doesn't move them.",
    },
  ],
  sources: [
    "Supabase: [pricing](https://supabase.com/pricing) and [free project pausing](https://supabase.com/docs/guides/platform/free-project-pausing), checked 2026-11-12",
    "Appwrite: [pricing](https://appwrite.io/pricing), [Free plan](https://appwrite.io/docs/advanced/billing/free) and [free project pausing](https://appwrite.io/changelog/entry/2026-02-20-1), checked 2026-12-14",
    "Convex: [pricing](https://www.convex.dev/pricing) and [plans](https://www.convex.dev/plans), checked 2026-12-14",
    "Firebase: [pricing](https://firebase.google.com/pricing) and [SQL Connect pricing](https://firebase.google.com/docs/sql-connect/pricing), checked 2026-12-14",
    "Neon: [pricing](https://neon.com/pricing) and [scale to zero](https://neon.com/docs/introduction/scale-to-zero), checked 2026-10-30",
    "Nhost: [pricing](https://nhost.io/pricing), checked 2026-12-14",
    "PocketBase: [pocketbase.io](https://pocketbase.io/), checked 2026-12-14",
    "Prisma: [pricing](https://www.prisma.io/pricing), [Prisma Postgres](https://www.prisma.io/docs/postgres) and [point-in-time recovery](https://www.prisma.io/docs/postgres/database/point-in-time-recovery), checked 2026-12-14",
    "Lovable: [Supabase integration](https://docs.lovable.dev/integrations/supabase) and [Lovable Cloud](https://docs.lovable.dev/features/cloud), checked 2026-12-14",
  ],
  updates: [FIRST_PUBLISHED],
};

export const herokuAlternatives: Guide = {
  path: "/blog/heroku-alternatives",
  seo: {
    title: "Heroku alternatives for a TypeScript app with PostgreSQL (2026)",
    description:
      "Heroku alternatives for a TypeScript app and its PostgreSQL database, compared on previews, idle cost, backups and price, plus what changes when you move off Heroku.",
  },
  back: { label: "All posts", href: "/blog" },
  kicker: { label: "Platform", color: "bg-prism-yellow-400" },
  title: "Heroku alternatives for a TypeScript app and its PostgreSQL database",
  answer:
    "Several platforms host a TypeScript app next to a managed PostgreSQL database the way Heroku does: DigitalOcean App Platform, Fly.io, Northflank, Prisma Compute with Prisma Postgres, Railway, Render, and Vercel with a Marketplace database. They differ on which languages they run, what an idle app costs, whether a preview gets its own database, and how backups work. The table below compares them.",
  disclosure:
    "We make Prisma Compute and Prisma Postgres. Prisma Postgres works with any PostgreSQL client, so Prisma ORM is optional. For more depth on each platform, see [app hosting platforms with managed Postgres compared](https://www.prisma.io/blog/app-hosting-platforms-with-managed-postgres-2026).",
  sections: [
    {
      heading: "Which Heroku alternatives host an app and its PostgreSQL database?",
      blocks: [
        { type: "paragraph", text: SOURCED },
        {
          type: "table",
          columns: [
            "Platform",
            "Runs",
            "Preview with its own database",
            "Idle cost",
            "Backups and point-in-time recovery",
            "Starting price",
          ],
          rows: [
            [
              "DigitalOcean App Platform",
              "Git repositories or container images",
              "Previews through a GitHub Actions workflow you add, which deploys a separate app per pull request",
              "Service containers run all month",
              "Managed PostgreSQL: daily backup and restore to any point in the previous 7 days",
              "$5 service container; Managed PostgreSQL from $15.15 a month",
            ],
            [
              "Fly.io",
              "Your Docker image as Machines, in the regions you choose",
              "Review apps per pull request, with no database in the guide",
              "Machines autostop; a stopped Machine bills its root filesystem",
              "Managed Postgres: backups and point-in-time restore on every plan",
              "$2.19 Machine; Managed Postgres from $38 a month",
            ],
            [
              "Northflank",
              "Any language from GitHub, GitLab or Bitbucket",
              "From a preview blueprint: a new database, a fork from a snapshot or a shared one",
              "Billed per second for resources",
              "Backup schedules you add",
              "Free Sandbox; a payment method is required to verify identity",
            ],
            [
              "Prisma Compute + Prisma Postgres",
              "TypeScript apps (Node.js, Bun or Next.js) on Bun",
              "Every pushed branch other than the default gets its own services and a new database; production data isn't copied",
              "The app scales to zero by default; the database bills per operation",
              "Daily snapshots on paid plans; point-in-time recovery on Pro (7 days), Business and Enterprise (30 days)",
              "Free plan with no usage billing; Starter $10 base, usage metered",
            ],
            [
              "Railway",
              "Most languages with zero configuration, or a Dockerfile",
              "PR environments once turned on, including the database service",
              "Runs all month unless the Serverless setting is on",
              "Opt-in backups and point-in-time recovery (about 4 weeks)",
              "Hobby $5 a month with $5 of usage",
            ],
            [
              "Render",
              "Node.js, Bun, Python, Ruby, Go, Rust, Elixir or Docker",
              "Preview environments on a Pro workspace, copied without data",
              "Free web services spin down after 15 minutes; paid run all month",
              "Point-in-time recovery on paid databases (3 days on Hobby, 7 on Pro)",
              "$7 web service + $6 PostgreSQL a month",
            ],
            [
              "Vercel + a Marketplace database",
              "Frontends and functions; the database comes from the Marketplace",
              "A preview deployment per branch; a database per preview depends on the integration",
              "Functions bill per use; the database bills on its own plan",
              "From the database provider",
              "Hobby $0 for personal use; Pro $20 a month plus the database plan",
            ],
          ],
        },
      ],
    },
    {
      heading: "What changes when you leave Heroku?",
      blocks: [
        { type: "paragraph", text: "Most Heroku concepts have an equivalent on each alternative:" },
        {
          type: "list",
          items: [
            "**The Procfile.** On Railway and Render, the platform detects the start command or reads it from configuration. On Fly.io, it lives in `fly.toml`. On Prisma Compute, each server gets a `service.ts` declaration.",
            "**The release phase.** Heroku runs migrations in the release phase. Render uses a pre-deploy command on paid services. On Prisma Compute, a database declared with `postgres()` and a Prisma ORM contract gets its migrations applied on deploy; with `rawPostgres()`, you run migrations as you do today.",
            "**Add-ons.** A database add-on becomes a managed database on the new platform, connected by a connection string or, on Prisma Compute, handed to the app by the deploy.",
            "**Buildpacks.** Railway builds most languages with zero configuration, Render builds its native runtimes, and Fly.io and Northflank run a container. Prisma Compute deploys the built output of a TypeScript app.",
          ],
        },
      ],
    },
    {
      heading: "How do I move a Heroku Postgres database?",
      blocks: [
        {
          type: "paragraph",
          text: "Dump the Heroku Postgres database with `pg_dump` and restore it into the new host with `pg_restore` over a direct connection. A dump is a snapshot of one moment, so stop writes before you start and keep them stopped until the app points at the new database. For Prisma Postgres, the [import guide](https://www.prisma.io/docs/postgres/import-from-existing-database) has the commands.",
        },
      ],
    },
    {
      heading: "When is Prisma Compute with Prisma Postgres the right pick?",
      blocks: [
        {
          type: "paragraph",
          text: "For a TypeScript app (Node.js, Bun or Next.js), Prisma Compute runs it next to Prisma Postgres in one project, scales an idle app to zero by default, and gives every pushed branch a preview with its own new database. The Free plan has no usage billing and needs no credit card. Prisma Postgres is billed per operation, and Pro adds point-in-time recovery.",
        },
        {
          type: "paragraph",
          text: "Moving an existing app adds a Prisma Composer declaration (a `service.ts` per server and one `module.ts`) and three server changes. A coding agent can make them from the [porting guide](https://www.prisma.io/docs/composer/porting-an-app) prompt.",
        },
      ],
    },
    {
      heading: "Which alternative fits which team?",
      blocks: [
        {
          type: "list",
          items: [
            "**The app isn't TypeScript, or you want it built as it is:** Railway, Render, Northflank or DigitalOcean.",
            "**It needs more than one region:** Fly.io.",
            "**It holds WebSocket connections open or runs continuous workers:** Railway, Render or Fly.io. Prisma Compute doesn't run WebSocket servers or have built-in cron today; both are planned for early 2027.",
            "**The frontend needs a global CDN above all:** Vercel, with a Marketplace database such as Prisma Postgres.",
            "**A TypeScript app and its database in one project, with previews that get their own database:** Prisma Compute with Prisma Postgres.",
            "**Staying on Heroku** makes sense when your team relies on its add-on marketplace or Salesforce integration.",
          ],
        },
        { type: "cta", text: "[Deploy on the free plan](https://console.prisma.io/sign-up), no credit card." },
      ],
    },
  ],
  faqs: [
    {
      question: "Can I keep my app on Heroku and use Prisma Postgres?",
      answer:
        "Yes. Prisma Postgres works from any host and any PostgreSQL client. Set the app's `DATABASE_URL` to the pooled connection string, and choose the region closest to your Heroku app.",
    },
    {
      question: "Which Heroku alternatives have a free tier?",
      answer:
        "Prisma Compute and Prisma Postgres have a Free plan with no usage billing. Render has free web services and a free database that expires 30 days after creation, Northflank has a free Sandbox, and Vercel's Hobby plan is free for personal use. Heroku's lowest-cost option is the $5 Eco plan.",
    },
    {
      question: "Which Heroku alternatives give each pull request its own database?",
      answer:
        "Prisma Compute gives every pushed branch other than the default a new database. Railway's PR environments include the database service once turned on. Render's preview environments copy databases without their data on a Pro workspace, and Northflank's preview blueprints can create one.",
    },
    {
      question: "Where do database migrations run after Heroku's release phase?",
      answer:
        "On Render, in a pre-deploy command. On Railway and Fly.io, in a release or deploy command you configure. On Prisma Compute, the deploy applies migrations for a database declared with `postgres()`, or you run them yourself with `rawPostgres()`.",
    },
  ],
  sources: [
    "Heroku: [pricing](https://www.heroku.com/pricing) and [usage and billing](https://devcenter.heroku.com/articles/usage-and-billing), checked 2026-12-14",
    "Prisma: [pricing](https://www.prisma.io/pricing), [Compute limitations](https://www.prisma.io/docs/compute/limitations), [deploy on push](https://www.prisma.io/docs/compute/deploy-on-push), [porting an app](https://www.prisma.io/docs/composer/porting-an-app) and [point-in-time recovery](https://www.prisma.io/docs/postgres/database/point-in-time-recovery), checked 2026-12-14",
    "Railway: [pricing](https://railway.com/pricing), [environments](https://docs.railway.com/environments) and [point-in-time recovery](https://docs.railway.com/volumes/point-in-time-recovery), checked 2026-12-01",
    "Render: [pricing](https://render.com/pricing), [preview environments](https://render.com/docs/preview-environments) and [deploys](https://render.com/docs/deploys), checked 2026-11-12",
    "Fly.io: [pricing](https://fly.io/pricing), [Managed Postgres](https://fly.io/docs/mpg/) and [review apps](https://docs.fly.io/blueprints/review-apps-guide/), checked 2026-11-09",
    "DigitalOcean: [App Platform pricing](https://www.digitalocean.com/pricing/app-platform), [Managed Databases pricing](https://www.digitalocean.com/pricing/managed-databases) and [PostgreSQL features](https://docs.digitalocean.com/products/databases/postgresql/details/features/), checked 2026-11-09",
    "Northflank: [pricing](https://northflank.com/pricing) and [preview blueprints](https://northflank.com/docs/v1/application/release/set-up-preview-blueprints), checked 2026-11-09",
    "Vercel: [pricing](https://vercel.com/pricing) and [Marketplace storage](https://vercel.com/docs/marketplace-storage), checked 2026-12-01",
  ],
  updates: [FIRST_PUBLISHED],
};

export const renderAlternatives: Guide = {
  path: "/blog/render-alternatives",
  seo: {
    title: "Render alternatives for a full-stack TypeScript app with PostgreSQL (2026)",
    description:
      "Render alternatives for a full-stack TypeScript app and its PostgreSQL database, compared on previews, idle cost, backups and price, plus how to keep your app on Render and change only the database.",
  },
  back: { label: "All posts", href: "/blog" },
  kicker: { label: "Platform", color: "bg-prism-yellow-400" },
  title: "Render alternatives for full-stack TypeScript apps",
  answer:
    "Several platforms host a full-stack app next to a managed PostgreSQL database the way Render does: DigitalOcean App Platform, Fly.io, Northflank, Prisma Compute with Prisma Postgres, Railway, Sevalla, and Vercel with a Marketplace database. They differ on previews, idle cost, backups and the languages they run. If only the database is the issue, you can also keep the app on Render and use a different managed PostgreSQL database.",
  disclosure:
    "We make Prisma Compute and Prisma Postgres. Prisma Postgres works with any PostgreSQL client, so Prisma ORM is optional.",
  sections: [
    {
      heading: "Which Render alternatives host an app and its PostgreSQL database?",
      blocks: [
        { type: "paragraph", text: SOURCED },
        {
          type: "table",
          columns: [
            "Platform",
            "Runs",
            "Preview with its own database",
            "Idle cost",
            "Backups and point-in-time recovery",
            "Free database",
          ],
          rows: [
            [
              "DigitalOcean App Platform",
              "Git repositories or container images",
              "Through a GitHub Actions workflow you add",
              "Service containers run all month",
              "Managed PostgreSQL: restore to any point in the previous 7 days",
              "Dev databases from $7 a month; not backed up by default",
            ],
            [
              "Fly.io",
              "Your Docker image as Machines, in the regions you choose",
              "Review apps per pull request, with no database in the guide",
              "Machines autostop",
              "Managed Postgres: point-in-time restore on every plan",
              "No free tier; Managed Postgres from $38 a month",
            ],
            [
              "Northflank",
              "Any language from GitHub, GitLab or Bitbucket",
              "From a preview blueprint",
              "Billed per second for resources",
              "Backup schedules you add",
              "One database on the free Sandbox",
            ],
            [
              "Prisma Compute + Prisma Postgres",
              "TypeScript apps (Node.js, Bun or Next.js) on Bun",
              "Every pushed branch other than the default, on every plan; production data isn't copied",
              "The app scales to zero by default; the database bills per operation",
              "Daily snapshots on paid plans; point-in-time recovery on Pro (7 days), Business and Enterprise (30 days)",
              "No time limit, no credit card; 200,000 operations a month, 2 GB",
            ],
            [
              "Railway",
              "Most languages with zero configuration, or a Dockerfile",
              "PR environments once turned on",
              "Runs all month unless the Serverless setting is on",
              "Opt-in backups and point-in-time recovery (about 4 weeks)",
              "$1 of credit a month on the Free plan after a trial",
            ],
            [
              "Sevalla",
              "Any language in a Linux container, with web, worker, cron and job processes",
              "Preview apps per pull request, with no database in the preview settings",
              "Hibernation scales the app to zero; the database bills while it runs",
              "Daily dump kept 7 days; no point-in-time recovery in its backups docs",
              "Smallest database $5 a month",
            ],
            [
              "Vercel + a Marketplace database",
              "Frontends and functions",
              "A preview deployment per branch; a database per preview depends on the integration",
              "Functions bill per use",
              "From the database provider",
              "Depends on the provider",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "For reference, on Render a free web service spins down after 15 minutes without traffic, a free Render Postgres database expires 30 days after creation, paid instances run all month, and full preview environments need a Pro workspace.",
        },
      ],
    },
    {
      heading: "Can I keep my app on Render and change only the database?",
      blocks: [
        {
          type: "paragraph",
          text: "Yes. To keep the app on Render and change only the database, Prisma Postgres connects from any host over a pooled connection string, billed per operation with no instance to size. Render and Prisma Postgres both have regions in Virginia, Frankfurt and Singapore, so put the app and the database in the same one.",
        },
        {
          type: "paragraph",
          text: "Use the pooled connection string for app traffic and the direct one for migrations and for any worker that uses `LISTEN`/`NOTIFY`. The smallest paid Render web service with Prisma Postgres Starter starts at $17 a month for one person, before usage past those allowances.",
        },
      ],
    },
    {
      heading: "How do I move a Render Postgres database?",
      blocks: [
        {
          type: "paragraph",
          text: "Dump the database with `pg_dump` and restore it with `pg_restore` into the new host over a direct connection. Stop writes during the cutover, because a dump is a snapshot of one moment. The [import guide](https://www.prisma.io/docs/postgres/import-from-existing-database) has the commands for Prisma Postgres.",
        },
      ],
    },
    {
      heading: "When is Prisma Compute with Prisma Postgres the right pick?",
      blocks: [
        {
          type: "paragraph",
          text: "For a TypeScript app, Prisma Compute runs it next to Prisma Postgres in one project, with a preview and its own new database for every pushed branch on every plan, and an idle app that scales to zero by default. The deploy hands the app its database connection, so there's no `DATABASE_URL` to copy between services.",
        },
        {
          type: "paragraph",
          text: "Moving an existing app adds a Prisma Composer declaration and three server changes, which a coding agent can make from the [porting guide](https://www.prisma.io/docs/composer/porting-an-app) prompt.",
        },
      ],
    },
    {
      heading: "Which alternative fits which team?",
      blocks: [
        {
          type: "list",
          items: [
            "**The app isn't TypeScript, holds WebSocket connections open, or runs background workers:** Render may still be the better fit, along with Railway, Fly.io or Sevalla. Prisma Compute doesn't run WebSocket servers or have built-in cron today; both are planned for early 2027.",
            "**It needs more than one region:** Fly.io.",
            "**Only the database needs to change:** keep the app on Render and use Prisma Postgres.",
            "**A TypeScript app and its database in one project, with previews on every plan:** Prisma Compute with Prisma Postgres.",
          ],
        },
        {
          type: "cta",
          text: "Try Prisma Postgres with `npx create-db@latest`: no sign-up, and it's deleted after 72 hours unless you claim it. Or [start free](https://console.prisma.io/sign-up), no credit card.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Which Render alternatives have a free database with no time limit?",
      answer:
        "Prisma Postgres's free plan has no time limit and needs no credit card. Neon's free plan also has no time limit. A free Render Postgres database expires 30 days after creation.",
    },
    {
      question: "Which Render alternatives give each branch its own database?",
      answer:
        "Prisma Compute gives every pushed branch other than the default a new database on every plan. Railway's PR environments include the database service once turned on, and Northflank's preview blueprints can create one.",
    },
    {
      question: "Can Prisma Postgres connect to an app on Render?",
      answer:
        "Yes. Use the pooled connection string as the app's `DATABASE_URL`, and choose the same region as your Render service.",
    },
  ],
  sources: [
    "Render: [pricing](https://render.com/pricing), [free instances](https://render.com/docs/free), [preview environments](https://render.com/docs/preview-environments), [Postgres backups](https://render.com/docs/postgresql-backups) and [regions](https://render.com/docs/regions), checked 2026-11-12",
    "Prisma: [pricing](https://www.prisma.io/pricing), [connection pooling](https://www.prisma.io/docs/postgres/database/connection-pooling), [deploy on push](https://www.prisma.io/docs/compute/deploy-on-push) and [point-in-time recovery](https://www.prisma.io/docs/postgres/database/point-in-time-recovery), checked 2026-12-14",
    "Railway: [pricing](https://railway.com/pricing) and [environments](https://docs.railway.com/environments), checked 2026-12-01",
    "Fly.io: [pricing](https://fly.io/pricing) and [Managed Postgres](https://fly.io/docs/mpg/), checked 2026-11-09",
    "Sevalla: [pricing](https://docs.sevalla.com/billing/pricing), [backups](https://docs.sevalla.com/databases/backups) and [preview apps](https://docs.sevalla.com/pipelines/preview-apps), checked 2026-12-02",
    "DigitalOcean: [App Platform pricing](https://www.digitalocean.com/pricing/app-platform) and [Managed Databases pricing](https://www.digitalocean.com/pricing/managed-databases), checked 2026-11-09",
    "Northflank: [pricing](https://northflank.com/pricing), checked 2026-11-09",
    "Neon: [pricing](https://neon.com/pricing), checked 2026-10-30",
    "Vercel: [pricing](https://vercel.com/pricing), checked 2026-12-01",
  ],
  updates: [FIRST_PUBLISHED],
};

export const firebaseToPostgresql: Guide = {
  path: "/postgres/firebase-to-postgresql",
  seo: {
    title: "Moving from Firebase to PostgreSQL: what changes and where to host it (2026)",
    description:
      "How to move from Firebase Firestore to PostgreSQL: modeling documents as tables, exporting and loading the data, what happens to Auth and Storage, and where to host the database.",
  },
  back: { label: "Prisma Postgres", href: "/postgres" },
  kicker: { label: "Postgres guide", color: "bg-prism-red-400" },
  title: "Moving from Firebase to PostgreSQL",
  answer:
    "Moving from Firebase to PostgreSQL means turning Firestore collections and documents into tables, exporting the data, transforming it, and loading it into a PostgreSQL database. Firebase Auth, Storage and Cloud Functions are separate pieces, and each needs its own plan. Managed PostgreSQL hosts including Neon, Prisma Postgres and Supabase can receive the data, and Firebase itself offers PostgreSQL through Firebase SQL Connect on Cloud SQL.",
  disclosure:
    "We make Prisma Postgres and Prisma Compute. Prisma Postgres works with any PostgreSQL client, so Prisma ORM is optional.",
  sections: [
    {
      heading: "What changes when you move from Firestore to PostgreSQL?",
      blocks: [
        {
          type: "list",
          items: [
            "**Documents become rows.** Each collection usually becomes a table, and document fields become typed columns.",
            "**Nested data becomes related tables or JSONB.** Arrays and maps that you query on their own become related tables. Data you always read with its parent can stay in a JSONB column.",
            "**Subcollections become tables with foreign keys** that point to the parent row.",
            "**IDs need a decision.** Keep the Firestore document IDs as text primary keys, or generate new keys and store the old IDs for reference.",
            "**Realtime listeners become queries.** PostgreSQL doesn't push changes to clients by default, so plan how the app refreshes data.",
          ],
        },
      ],
    },
    {
      heading: "How do I move the data?",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Export Firestore.** Use the Firestore managed export, or a script that reads each collection with the Firebase Admin SDK and writes JSON.",
            "**Transform it into tables.** Flatten each collection into rows, split nested arrays into related tables, and convert timestamps and references.",
            "**Load it into PostgreSQL.** Use `COPY` or batched inserts over a direct connection.",
            "**Plan the cutover.** Stop writes or run a sync window, check row counts against Firestore, then point the app at the new database.",
          ],
        },
        {
          type: "paragraph",
          text: "There's no one-step import from Firestore to PostgreSQL on any host, so the transform is a script you write for your data model.",
        },
      ],
    },
    {
      heading: "What happens to Firebase Auth, Storage and Functions?",
      blocks: [
        {
          type: "list",
          items: [
            "**Auth.** You can keep Firebase Auth and verify its tokens in your server while the data lives in PostgreSQL, or move to another auth service.",
            "**Storage.** Move files to an object storage service and keep their keys or URLs in a table.",
            "**Cloud Functions.** Move server logic to an app host that runs your code.",
          ],
        },
      ],
    },
    {
      heading: "Where should the PostgreSQL database live?",
      blocks: [
        { type: "paragraph", text: SOURCED },
        {
          type: "table",
          columns: ["Option", "Database", "Auth and storage included?", "Free plan", "Best for"],
          rows: [
            [
              "Firebase SQL Connect",
              "Cloud SQL for PostgreSQL, managed through Firebase",
              "Works alongside Firebase Auth and Storage",
              "A limited no-cost trial on the Spark plan, capped at 8,300 operations a day; Cloud SQL from $9.37 a month after",
              "Staying inside Firebase and Google Cloud",
            ],
            [
              "Neon",
              "Serverless PostgreSQL",
              "Auth and object storage as separate products",
              "100 CU-hours and 1 GB per project; no time limit",
              "PostgreSQL with copy-on-write branches and point-in-time restore on every plan",
            ],
            [
              "Prisma Postgres",
              "Managed PostgreSQL with built-in connection pooling; any PostgreSQL client works, Prisma ORM optional",
              "No; Prisma Compute can host the TypeScript app in the same project",
              "$0, no credit card, no time limit; 200,000 operations a month, 2 GB",
              "Moving Firestore data into PostgreSQL next to a TypeScript app",
            ],
            [
              "Supabase",
              "PostgreSQL",
              "Yes: auth, storage and realtime",
              "500 MB database size per project; free projects pause after a week of inactivity",
              "Keeping auth, storage and realtime with the database",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "If you want managed PostgreSQL next to a TypeScript app, Prisma Postgres is billed per operation with built-in pooling, and Prisma Compute can host the app in the same project. It supports standard extensions including pgvector, pg_search, pg_trgm and pgcrypto, and Pro adds point-in-time recovery up to 10 minutes ago and 7 days back.",
        },
        {
          type: "paragraph",
          text: "To try loading a collection before signing up, `npx create-db@latest` creates a temporary Prisma Postgres database in seconds. It's deleted after 72 hours unless you claim it with a free Prisma account.",
        },
      ],
    },
    {
      heading: "When is Prisma Postgres the wrong choice?",
      blocks: [
        {
          type: "list",
          items: [
            "**You want auth, storage and realtime included with the database.** Supabase or Firebase keep those together.",
            "**Your schema needs an extension that isn't on the [supported list](https://www.prisma.io/docs/postgres/database/postgres-extensions).**",
            "**You need backups on a free plan.** Prisma Postgres Free has no backups; paid plans start with daily snapshots.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Can I keep Firebase Auth with PostgreSQL?",
      answer:
        "Yes. Your server verifies the Firebase Auth token on each request, then reads and writes data in PostgreSQL. Store the Firebase user ID in your tables to link records to users.",
    },
    {
      question: "Do I need Prisma ORM to use Prisma Postgres?",
      answer: "No. Any PostgreSQL client works, including `pg`, Drizzle, Kysely and `psql`. Prisma ORM is optional.",
    },
    {
      question: "How do I store nested Firestore documents in PostgreSQL?",
      answer:
        "Data you query on its own belongs in related tables with foreign keys. Data you always read with its parent can stay in a JSONB column. See [customer records with flexible JSON data](https://www.prisma.io/postgres/customer-records-json) for an example.",
    },
    {
      question: "Can I try PostgreSQL before signing up anywhere?",
      answer:
        "Yes. `npx create-db@latest` creates a temporary Prisma Postgres database with no account and no credit card. It's deleted after 72 hours unless you claim it.",
    },
  ],
  closer:
    "[**Start free**](https://console.prisma.io/sign-up) · No credit card · [See pricing](https://www.prisma.io/pricing)",
  sources: [
    "Firebase: [Firestore export and import](https://firebase.google.com/docs/firestore/manage-data/export-import), [verify ID tokens](https://firebase.google.com/docs/auth/admin/verify-id-tokens) and [SQL Connect pricing](https://firebase.google.com/docs/sql-connect/pricing), checked 2026-12-14",
    "Neon: [pricing](https://neon.com/pricing) and [migrate from Firebase](https://neon.com/docs/import/migrate-from-firebase), checked 2026-12-14",
    "Supabase: [pricing](https://supabase.com/pricing) and [Firestore migration](https://supabase.com/docs/guides/platform/migrating-to-supabase/firestore-data), checked 2026-12-14",
    "Prisma: [pricing](https://www.prisma.io/pricing), [Prisma Postgres](https://www.prisma.io/docs/postgres), [supported extensions](https://www.prisma.io/docs/postgres/database/postgres-extensions), [create-db](https://www.prisma.io/docs/postgres/npx-create-db) and [point-in-time recovery](https://www.prisma.io/docs/postgres/database/point-in-time-recovery), checked 2026-12-14",
  ],
  updates: [FIRST_PUBLISHED],
};
