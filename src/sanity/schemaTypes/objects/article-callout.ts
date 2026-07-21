import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {defineField, defineType} from 'sanity'

export const articleCalloutType = defineType({
  name: 'articleCallout',
  title: 'Bilgi Kutusu',
  type: 'object',
  icon: InfoOutlineIcon,
  fields: [
    defineField({name: 'title', title: 'Kutu Başlığı', type: 'string', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'text', title: 'Açıklama', type: 'text', rows: 4, validation: (Rule) => Rule.required().max(700)}),
    defineField({
      name: 'tone',
      title: 'Kutu Türü',
      type: 'string',
      initialValue: 'info',
      options: {
        layout: 'radio',
        list: [
          {title: 'Bilgi', value: 'info'},
          {title: 'Öneri', value: 'tip'},
          {title: 'Dikkat', value: 'warning'},
        ],
      },
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'text'}},
})
