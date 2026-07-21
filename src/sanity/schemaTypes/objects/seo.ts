import {defineField, defineType} from 'sanity'

export const seoType = defineType({
  name: 'seo',
  title: 'Arama Motoru Ayarları (SEO)',
  type: 'object',
  options: {collapsible: true, collapsed: true},
  fields: [
    defineField({name: 'title', title: 'Sayfa Başlığı', type: 'string', validation: (Rule) => Rule.max(60).warning('60 karakterden kısa tutmanız önerilir.')}),
    defineField({name: 'description', title: 'Açıklama', type: 'text', rows: 3, validation: (Rule) => Rule.max(160).warning('160 karakterden kısa tutmanız önerilir.')}),
    defineField({name: 'image', title: 'Paylaşım Görseli', type: 'image', options: {hotspot: true}, fields: [defineField({name: 'alt', title: 'Görsel Açıklaması', type: 'string'})]}),
  ],
})
