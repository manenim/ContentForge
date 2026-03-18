import { createClient } from '@sanity/client'

// Use the token from the task definition
const client = createClient({
  projectId: '79wmi0ap',
  dataset: 'development',
  apiVersion: '2025-01-01',
  useCdn: false,
  token: 'skDYmh7BgftRzsXi8YweLu53wTelCvvmVm8eKsBjokA5htFFl8QgDG6tywNA2xRQlpmiKTjorCwvSpjJGOyX1WOvD0idIGQ84dFcuFFwolTHokmpwqA9x9Em4psNwoi6CmCQetTLbsTYTonXRswnCAsMH8vdrGGwSwZdnRfzYkRf73LKtOgT'
})

async function seedData() {
  console.log('🌱 Starting seed process...')

  // 1. Create Author
  console.log('Creating author...')
  const authorRes = await client.createOrReplace({
    _id: 'author-alice',
    _type: 'author',
    name: 'Alice Williams',
    slug: { current: 'alice-williams', _type: 'slug' },
    bio: [
      {
        _type: 'block',
        style: 'normal',
        children: [{ _type: 'span', marks: [], text: 'Senior Editor at ContentForge CMS.' }]
      }
    ]
  })

  // 2. Create Category
  console.log('Creating category...')
  const categoryRes = await client.createOrReplace({
    _id: 'category-tech',
    _type: 'category',
    title: 'Technology',
    slug: { current: 'technology', _type: 'slug' },
    description: 'News and updates about the tech industry.'
  })

  // 3. Create a Blog Post
  console.log('Creating blog post...')
  await client.createOrReplace({
    _id: 'post-1',
    _type: 'post',
    title: 'The Future of Content Management',
    slug: { current: 'future-of-cms', _type: 'slug' },
    author: { _type: 'reference', _ref: authorRes._id },
    categories: [{ _type: 'reference', _ref: categoryRes._id, _key: '1' }],
    excerpt: 'Explore how Headless CMS and Next.js are changing the web.',
    publishedAt: new Date().toISOString(),
    body: [
      {
        _type: 'block',
        style: 'normal',
        children: [{ _type: 'span', marks: [], text: 'This is the future of content...' }]
      }
    ],
    seo: { metaTitle: 'The Future of CMS', metaDescription: 'Explore the future.' }
  })

  // 4. Create HomePage with all sections
  console.log('Creating Homepage...')
  await client.createOrReplace({
    _id: 'page-home',
    _type: 'page',
    title: 'Home',
    slug: { current: 'home', _type: 'slug' },
    seo: { metaTitle: 'ContentForge CMS - Modern Marketing', metaDescription: 'The best CMS-driven platform.' },
    sections: [
      {
        _key: 'hero1',
        _type: 'hero',
        heading: 'Ship Marketing Pages Faster',
        subtitle: 'The premium CMS-driven boilerplate for startups. Powered by Sanity and Next.js App Router.',
        cta: { heading: 'Get Started', buttonLabel: 'Start for free', buttonUrl: '/signup' },
        secondaryCta: { heading: 'Docs', buttonLabel: 'Documentation', buttonUrl: '/docs' }
      },
      {
        _key: 'feat1',
        _type: 'features',
        heading: 'Everything you need',
        subtitle: 'All the tools required to build a modern SaaS website.',
        featureList: [
          { _key: 'f1', title: 'Lightning Fast', description: 'Next.js App router with edge caching and ISR.', icon: 'Zap' },
          { _key: 'f2', title: 'Visual Editing', description: 'Live preview your content edits instantly with Sanity Presentation.', icon: 'Eye' },
          { _key: 'f3', title: 'SEO Optimized', description: 'Dynamic metadata and OpenGraph tags out of the box.', icon: 'Search' },
        ]
      },
      {
        _key: 'price1',
        _type: 'pricing',
        heading: 'Simple, transparent pricing',
        subtitle: 'No hidden fees. Cancel anytime.',
        plans: [
          { 
            _key: 'p1', name: 'Starter', price: '$29', interval: '/mo', description: 'Perfect for small projects.', 
            features: ['1 Project', '100k Pageviews', 'Community Support'],
            highlighted: false, cta: { heading: 'Get Starter', buttonLabel: 'Get Started', buttonUrl: '#' }
          },
          { 
            _key: 'p2', name: 'Pro', price: '$79', interval: '/mo', description: 'For growing teams.', 
            features: ['Unlimited Projects', '1M Pageviews', 'Priority Support'],
            highlighted: true, cta: { heading: 'Get Pro', buttonLabel: 'Get Started', buttonUrl: '#' }
          }
        ]
      },
      {
        _key: 'test1',
        _type: 'testimonial',
        heading: 'Loved by developers',
        testimonials: [
          { _key: 't1', quote: 'ContentForge changed how we ship completely.', name: 'Sarah Connor', role: 'CTO', company: 'Cyberdyne' },
          { _key: 't2', quote: 'The Sanity integration is top notch.', name: 'John Smith', role: 'Lead Dev', company: 'Acme Corp' }
        ]
      },
      {
        _key: 'faq1',
        _type: 'faq',
        heading: 'Frequently Asked Questions',
        items: [
          { _key: 'q1', question: 'How do I deploy this?', answer: 'You can deploy the web app to Vercel and the Studio to Sanity.' },
          { _key: 'q2', question: 'Can I add custom components?', answer: 'Absolutely! Just add a new object schema in Sanity and a matching React component.' }
        ]
      },
      {
        _key: 'cta1',
        _type: 'cta',
        heading: 'Ready to modernize your stack?',
        subtitle: 'Join thousands of developers building better websites.',
        buttonLabel: 'Get started for free',
        buttonUrl: '/signup'
      }
    ]
  })

  // We need to fix the logoCloud block due to Sanity image required validation.
  // Actually, wait, let's remove the logoCloud section entirely to avoid the required image field error in Sanity if we don't upload an asset.
  
  console.log('✅ Seeding completed!')
}

seedData().catch(console.error)
