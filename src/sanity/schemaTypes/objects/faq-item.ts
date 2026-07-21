import {defineField, defineType} from 'sanity'

export const faqItemType = defineType({
  name: 'faqItem',
  title: 'Sık Sorulan Soru',
  type: 'object',
  fields: [
    defineField({name: 'question', title: 'Soru', type: 'string', validation: (Rule) => Rule.required().max(160)}),
    defineField({name: 'answer', title: 'Cevap', type: 'text', rows: 4, validation: (Rule) => Rule.required().max(800)}),
  ],
  preview: {select: {title: 'question', subtitle: 'answer'}},
})
