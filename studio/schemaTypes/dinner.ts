import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'dinner',
  title: 'Dinner Event',
  type: 'document',
  fields: [
    defineField({
      name: 'id',
      title: 'Dinner ID',
      type: 'number',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Event Date',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'signup_date',
      title: 'Signup Date',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'organization',
      title: 'Organization',
      type: 'reference',
      to: [{type: 'organization'}],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'reference',
      to: [{type: 'venue'}],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'signup_link',
      title: 'Signup Link',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'event_link',
      title: 'Event Link',
      type: 'url',
    }),
    defineField({
      name: 'allowed_guests',
      title: 'Allowed Guests',
      type: 'string',
      description: 'Who can attend this dinner',
    }),
    defineField({
      name: 'price_without_alcohol',
      title: 'Price Without Alcohol',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'price_with_alcohol',
      title: 'Price With Alcohol',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'created_by_user_id',
      title: 'Created By User ID',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      date: 'date',
      orgName: 'organization.display_name',
      venueName: 'venue.venue_name',
    },
    prepare({title, date, orgName, venueName}) {
      const dateStr = date ? new Date(date).toLocaleDateString() : 'No date'
      return {
        title: title,
        subtitle: `${orgName} at ${venueName} - ${dateStr}`,
      }
    },
  },
})
