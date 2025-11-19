import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'pub',
  title: 'Pub Event',
  type: 'document',
  fields: [
    defineField({
      name: 'event_id',
      title: 'Event ID',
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
      title: 'Date',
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
      name: 'cohost',
      title: 'Co-host Organization',
      type: 'reference',
      to: [{type: 'organization'}],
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
    }),
    defineField({
      name: 'fb_link',
      title: 'Facebook Event Link',
      type: 'url',
    }),
    defineField({
      name: 'beer_price',
      title: 'Beer Price',
      type: 'number',
    }),
    defineField({
      name: 'cider_price',
      title: 'Cider Price',
      type: 'number',
    }),
    defineField({
      name: 'drink_price',
      title: 'Drink Price',
      type: 'number',
    }),
    defineField({
      name: 'visible',
      title: 'Visible',
      type: 'boolean',
      description: 'Show this event on the website',
      initialValue: true,
    }),
    defineField({
      name: 'ratio_visible',
      title: 'Show Ratio',
      type: 'boolean',
      description: 'Show member/non-member ratio',
      initialValue: false,
    }),
    defineField({
      name: 'auto_created',
      title: 'Auto Created',
      type: 'number',
      description: 'Flag indicating if event was automatically created',
      initialValue: 0,
    }),
    defineField({
      name: 'line_length',
      title: 'Line Length',
      type: 'string',
      description: 'Current line length status',
    }),
    defineField({
      name: 'patches',
      title: 'Patches',
      type: 'number',
      description: 'Number of patches',
      initialValue: 0,
    }),
    defineField({
      name: 'member_count',
      title: 'Member Count',
      type: 'number',
      description: 'Number of members attending',
    }),
    defineField({
      name: 'non_member_count',
      title: 'Non-Member Count',
      type: 'number',
      description: 'Number of non-members attending',
    }),
    defineField({
      name: 'total_attendance',
      title: 'Total Attendance',
      type: 'number',
      description: 'Total number of attendees',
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
