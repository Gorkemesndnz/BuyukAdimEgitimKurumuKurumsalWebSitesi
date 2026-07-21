import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

export const articleImageType = defineType({
  name: 'articleImage',
  title: 'Yazı İçi Görsel',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'image',
      title: 'Görsel',
      type: 'image',
      options: {hotspot: true},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Görsel Açıklaması',
      type: 'string',
      description: 'Görseli göremeyen kullanıcılar için kısa ve açıklayıcı bir cümle yazın.',
      validation: (Rule) => Rule.required().max(180),
    }),
    defineField({name: 'caption', title: 'Alt Yazı', type: 'string', validation: (Rule) => Rule.max(220)}),
    defineField({
      name: 'size',
      title: 'Görsel Boyutu',
      type: 'string',
      initialValue: 'normal',
      options: {
        layout: 'radio',
        list: [
          {title: 'Normal', value: 'normal'},
          {title: 'Geniş', value: 'wide'},
        ],
      },
    }),
  ],
  preview: {
    select: {title: 'caption', subtitle: 'alt', media: 'image'},
    prepare: ({title, subtitle, media}) => ({title: title || 'Yazı içi görsel', subtitle, media}),
  },
})
