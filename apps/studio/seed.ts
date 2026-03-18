import { createClient } from "@sanity/client";
import { studioEnv } from "./env";

if (!studioEnv.seedToken) {
  throw new Error(
    "Seeding requires SANITY_STUDIO_SEED_TOKEN or SANITY_API_TOKEN in your environment.",
  );
}

const client = createClient({
  projectId: studioEnv.projectId,
  dataset: studioEnv.dataset,
  apiVersion: studioEnv.apiVersion,
  useCdn: false,
  token: studioEnv.seedToken,
});

async function seedData() {
  console.log("Starting seed process...");

  const authorRes = await client.createOrReplace({
    _id: "author-alice",
    _type: "author",
    name: "Alice Williams",
    slug: { current: "alice-williams", _type: "slug" },
    bio: [
      {
        _type: "block",
        style: "normal",
        children: [
          {
            _type: "span",
            marks: [],
            text: "Senior editor at ContentForge, focused on content operations and launch systems.",
          },
        ],
      },
    ],
  });

  const categoryRes = await client.createOrReplace({
    _id: "category-tech",
    _type: "category",
    title: "Technology",
    slug: { current: "technology", _type: "slug" },
    description: "News and updates about modern content systems and the teams running them.",
  });

  await client.createOrReplace({
    _id: "post-1",
    _type: "post",
    title: "How senior teams structure content systems that keep shipping",
    slug: { current: "future-of-cms", _type: "slug" },
    author: { _type: "reference", _ref: authorRes._id },
    categories: [{ _type: "reference", _ref: categoryRes._id, _key: "1" }],
    excerpt:
      "A quick look at the architecture, editorial workflow, and deployment habits that make a modern CMS setup durable.",
    publishedAt: new Date().toISOString(),
    body: [
      {
        _type: "block",
        style: "normal",
        children: [
          {
            _type: "span",
            marks: [],
            text: "The strongest content stacks feel boring in the best possible way: clear environment boundaries, dependable preview flows, and a frontend that does not crumble when editors start using it for real.",
          },
        ],
      },
    ],
    seo: {
      metaTitle: "How senior teams structure content systems",
      metaDescription:
        "Architecture notes on building a durable Sanity and Next.js publishing stack.",
    },
  });

  await client.createOrReplace({
    _id: "page-home",
    _type: "page",
    title: "Home",
    slug: { current: "home", _type: "slug" },
    seo: {
      metaTitle: "ContentForge | Content systems built for launch speed",
      metaDescription:
        "A polished Sanity and Next.js starter for teams that need clean preview flows, editorial confidence, and Vercel-ready deployment.",
    },
    sections: [
      {
        _key: "hero1",
        _type: "hero",
        heading: "Ship polished marketing pages without fighting your CMS.",
        subtitle:
          "ContentForge gives startups and internal teams a cleaner Sanity workflow, a more intentional frontend system, and a Next.js codebase that is easier to deploy and maintain.",
        cta: {
          heading: "Open the blog",
          buttonLabel: "Explore the journal",
          buttonUrl: "/blog",
        },
        secondaryCta: {
          heading: "Open pricing",
          buttonLabel: "View pricing",
          buttonUrl: "/#pricing",
        },
      },
      {
        _key: "feat1",
        _type: "features",
        heading: "Everything a production-ready content frontend needs",
        subtitle:
          "Use the starter as a launchpad for editorial sites, product marketing pages, or internal content systems.",
        featureList: [
          {
            _key: "f1",
            title: "Preview-ready architecture",
            description:
              "Draft mode is wired through the content layer so editors can validate changes before publishing.",
            icon: "Eye",
          },
          {
            _key: "f2",
            title: "Typed query boundaries",
            description:
              "The frontend keeps Sanity access behind shared query and fetch helpers, which makes behavior easier to reason about.",
            icon: "Sparkles",
          },
          {
            _key: "f3",
            title: "Vercel-friendly deployment",
            description:
              "The monorepo structure, env examples, and build scripts are ready for a straightforward Vercel setup.",
            icon: "Rocket",
          },
        ],
      },
      {
        _key: "price1",
        _type: "pricing",
        heading: "Simple pricing blocks for your marketing site",
        subtitle: "Keep these plans, replace them, or use the section as a content-managed comparison table.",
        plans: [
          {
            _key: "p1",
            name: "Starter",
            price: "$29",
            interval: "/mo",
            description: "A clean foundation for a single brand or product site.",
            features: ["Single workspace", "Preview access", "Core analytics hooks"],
            highlighted: false,
            cta: {
              heading: "Read more",
              buttonLabel: "Read the blog",
              buttonUrl: "/blog",
            },
          },
          {
            _key: "p2",
            name: "Pro",
            price: "$79",
            interval: "/mo",
            description: "A better fit for teams with multiple content owners and faster release cycles.",
            features: ["Multiple contributors", "Advanced preview workflows", "Reusable page sections"],
            highlighted: true,
            cta: {
              heading: "Explore content",
              buttonLabel: "Explore content",
              buttonUrl: "/blog",
            },
          },
        ],
      },
      {
        _key: "test1",
        _type: "testimonial",
        heading: "Built for teams that need speed without losing control",
        testimonials: [
          {
            _key: "t1",
            quote:
              "This setup removed the usual launch friction. Content changes, preview checks, and deploys finally feel connected.",
            name: "Sarah Connor",
            role: "CTO",
            company: "Cyberdyne",
          },
          {
            _key: "t2",
            quote:
              "It feels like someone already cleaned up the sharp edges you normally discover halfway through implementation.",
            name: "John Smith",
            role: "Lead Developer",
            company: "Acme Corp",
          },
        ],
      },
      {
        _key: "faq1",
        _type: "faq",
        heading: "Frequently asked questions",
        subtitle:
          "Use this section for operational questions, implementation notes, or objections you hear during onboarding.",
        items: [
          {
            _key: "q1",
            question: "How do I deploy the frontend?",
            answer:
              "Deploy the Next.js app to Vercel, add the documented environment variables, and point the Vercel project at apps/web or use the root build script.",
          },
          {
            _key: "q2",
            question: "Can I add new content sections?",
            answer:
              "Yes. Create the schema object in Sanity, extend the shared TypeScript types, and add a matching renderer in the frontend.",
          },
        ],
      },
      {
        _key: "cta1",
        _type: "cta",
        heading: "Ready to turn this into a real product site?",
        subtitle:
          "Plug in your brand system, update the content model, and you have a cleaner starting point than most internal boilerplates.",
        buttonLabel: "Start with the blog",
        buttonUrl: "/blog",
      },
    ],
  });

  console.log("Seeding completed.");
}

seedData().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
