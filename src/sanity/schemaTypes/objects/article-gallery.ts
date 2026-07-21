import {ImagesIcon} from '@sanity/icons/Images'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const articleGalleryType = defineType({
  name: 'articleGallery',
  title: 'Yazı İçi Galeri',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({name: 'title', title: 'Galeri Başlığı', type: 'string', validation: (Rule) => Rule.max(120)}),
    defineField({
      name: 'images',
      title: 'Görseller',
      type: 'array',
      validation: (Rule) => Rule.required().min(2).max(8),
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({name: 'alt', title: 'Görsel Açıklaması', type: 'string', validation: (Rule) => Rule.required().max(180)}),
            defineField({name: 'caption', title: 'Alt Yazı', type: 'string', validation: (Rule) => Rule.max(180)}),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'title', media: 'images.0', images: 'images'},
    prepare: ({title, media, images}) => ({title: title || 'Yazı içi galeri', subtitle: `${images?.length || 0} görsel`, media}),
  },
})
