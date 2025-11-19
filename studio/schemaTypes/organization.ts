import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'organization',
  title: 'Organization',
  type: 'document',
  fields: [
    defineField({
      name: 'organization_id',
      title: 'Organization ID',
      type: 'number',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'display_name',
      title: 'Display Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo_url',
      title: 'Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'fb_page',
      title: 'Facebook Page URL',
      type: 'url',
    }),
    defineField({
      name: 'standard_beer_price',
      title: 'Standard Beer Price',
      type: 'number',
    }),
    defineField({
      name: 'standard_cider_price',
      title: 'Standard Cider Price',
      type: 'number',
    }),
    defineField({
      name: 'standard_drink_price',
      title: 'Standard Drink Price',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'display_name',
      media: 'logo_url',
      subtitle: 'organization_id',
    },
  },
})
