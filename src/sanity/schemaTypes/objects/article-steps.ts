import {OlistIcon} from '@sanity/icons/Olist'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const articleStepsType = defineType({
  name: 'articleSteps',
  title: 'Adım Adım Anlatım',
  type: 'object',
  icon: OlistIcon,
  fields: [
    defineField({name: 'title', title: 'Bölüm Başlığı', type: 'string', validation: (Rule) => Rule.required().max(120)}),
    defineField({name: 'intro', title: 'Kısa Açıklama', type: 'text', rows: 3, validation: (Rule) => Rule.max(400)}),
    defineField({
      name: 'steps',
      title: 'Adımlar',
      type: 'array',
      validation: (Rule) => Rule.required().min(1).max(12),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'step',
          title: 'Adım',
          fields: [
            defineField({name: 'title', title: 'Adım Başlığı', type: 'string', validation: (Rule) => Rule.required().max(100)}),
            defineField({name: 'description', title: 'Açıklama', type: 'text', rows: 3, validation: (Rule) => Rule.required().max(500)}),
          ],
          preview: {select: {title: 'title', subtitle: 'description'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'title', steps: 'steps'},
    prepare: ({title, steps}) => ({title: title || 'Adım adım anlatım', subtitle: `${steps?.length || 0} adım`}),
  },
})
