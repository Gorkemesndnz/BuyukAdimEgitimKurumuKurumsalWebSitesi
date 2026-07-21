import {defineField, defineType} from 'sanity'

export const sectionCopyType = defineType({
  name: 'sectionCopy',
  title: 'Bölüm Metni',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Üst Etiket', type: 'string', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'title', title: 'Başlık', type: 'string', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'description', title: 'Açıklama', type: 'text', rows: 3, validation: (Rule) => Rule.max(300)}),
  ],
})
