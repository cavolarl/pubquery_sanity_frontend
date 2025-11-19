import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'venue',
  title: 'Venue',
  type: 'document',
  fields: [
    defineField({
      name: 'venue_name',
      title: 'Venue Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'City or area',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location_group',
      title: 'Location Group',
      type: 'string',
      description: 'Optional grouping for locations',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'maps_link',
      title: 'Google Maps Link',
      type: 'url',
    }),
    defineField({
      name: 'max_capacity',
      title: 'Maximum Capacity',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
  ],
  preview: {
    select: {
      title: 'venue_name',
      subtitle: 'location',
    },
  },
})
