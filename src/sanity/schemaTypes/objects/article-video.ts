import {VideoIcon} from '@sanity/icons/Video'
import {defineField, defineType} from 'sanity'

export const articleVideoType = defineType({
  name: 'articleVideo',
  title: 'YouTube Videosu',
  type: 'object',
  icon: VideoIcon,
  fields: [
    defineField({
      name: 'youtubeId',
      title: 'YouTube Video Kimliği',
      type: 'string',
      description: 'Örnek: youtube.com/watch?v=ABC123 adresindeki ABC123 bölümü.',
      validation: (Rule) => Rule.required().regex(/^[\w-]{6,20}$/, {name: 'YouTube video kimliği'}),
    }),
    defineField({name: 'title', title: 'Video Başlığı', type: 'string', validation: (Rule) => Rule.required().max(140)}),
    defineField({name: 'caption', title: 'Video Açıklaması', type: 'text', rows: 2, validation: (Rule) => Rule.max(300)}),
  ],
  preview: {select: {title: 'title', subtitle: 'caption'}},
})
