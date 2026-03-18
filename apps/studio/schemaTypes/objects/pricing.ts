import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'pricing',
  title: 'Pricing Section',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'plans',
      title: 'Pricing Plans',
      type: 'array',
      of: [
        defineType({
          name: 'plan',
          title: 'Plan',
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              title: 'Plan Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'price',
              title: 'Price',
              type: 'string',
              description: 'e.g., "$29", "Custom"',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'interval',
              title: 'Billing Interval',
              type: 'string',
              description: 'e.g., "/month", "forever"',
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'features',
              title: 'Included Features',
              type: 'array',
              of: [{type: 'string'}],
            }),
            defineField({
              name: 'highlighted',
              title: 'Highlight Plan',
              type: 'boolean',
              description: 'Make this plan stand out (e.g., "Most Popular")',
              initialValue: false,
            }),
            defineField({
              name: 'cta',
              title: 'Call to Action',
              type: 'cta',
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.required().min(1).max(3),
    }),
  ],
  preview: {
    select: {
      title: 'heading',
    },
    prepare({title}) {
      return {
        title: title || 'Pricing',
        subtitle: 'Pricing Section',
      }
    },
  },
})
