import {BlockquoteIcon} from '@sanity/icons/Blockquote'
import {defineField, defineType} from 'sanity'

export const articleQuoteType = defineType({
  name: 'articleQuote',
  title: 'Öne Çıkan Alıntı',
  type: 'object',
  icon: BlockquoteIcon,
  fields: [
    defineField({name: 'quote', title: 'Alıntı', type: 'text', rows: 4, validation: (Rule) => Rule.required().max(500)}),
    defineField({name: 'attribution', title: 'Söyleyen / Kaynak', type: 'string', validation: (Rule) => Rule.max(120)}),
  ],
  preview: {select: {title: 'quote', subtitle: 'attribution'}},
})
