import {UsersIcon} from '@sanity/icons/Users'
import {defineField, defineType} from 'sanity'

export const teamPageType = defineType({
  name: 'teamPage',
  title: 'Kadromuz Sayfası',
  type: 'document',
  icon: UsersIcon,
  groups: [{name: 'content', title: 'Sayfa İçeriği', default: true}, {name: 'seo', title: 'SEO'}],
  fields: [
    defineField({name: 'introEyebrow', title: 'Üst Etiket', type: 'string', group: 'content', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'introTitle', title: 'Sayfa Başlığı', type: 'string', group: 'content', validation: (Rule) => Rule.required().max(120)}),
    defineField({name: 'introDescription', title: 'Sayfa Açıklaması', type: 'text', rows: 4, group: 'content', validation: (Rule) => Rule.required().max(500)}),
    defineField({name: 'emptyMessage', title: 'Kadro Yok Mesajı', type: 'string', group: 'content', description: 'Yayınlanmış kadro üyesi bulunmadığında gösterilir.', validation: (Rule) => Rule.required().max(240)}),
    defineField({name: 'seo', title: 'SEO Ayarları', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Kadromuz Sayfası'})},
})
