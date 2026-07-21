import {ProjectsIcon} from '@sanity/icons/Projects'
import {defineField, defineType} from 'sanity'

export const servicesPageType = defineType({
  name: 'servicesPage',
  title: 'Hizmetler Sayfası',
  type: 'document',
  icon: ProjectsIcon,
  groups: [{name: 'content', title: 'Sayfa İçeriği', default: true}, {name: 'seo', title: 'SEO'}],
  fields: [
    defineField({name: 'introEyebrow', title: 'Üst Etiket', type: 'string', group: 'content', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'introTitle', title: 'Sayfa Başlığı', type: 'string', group: 'content', validation: (Rule) => Rule.required().max(120)}),
    defineField({name: 'introDescription', title: 'Sayfa Açıklaması', type: 'text', rows: 4, group: 'content', validation: (Rule) => Rule.required().max(500)}),
    defineField({name: 'emptyMessage', title: 'Hizmet Yok Mesajı', type: 'string', group: 'content', description: 'Aktif hizmet bulunmadığında gösterilir.', validation: (Rule) => Rule.required().max(200)}),
    defineField({name: 'seo', title: 'SEO Ayarları', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Hizmetler Sayfası'})},
})
