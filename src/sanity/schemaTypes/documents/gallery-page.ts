import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

export const galleryPageType = defineType({
  name: 'galleryPage',
  title: 'Galeri Sayfa Ayarları',
  type: 'document',
  icon: ImageIcon,
  groups: [{name: 'content', title: 'Sayfa Metinleri', default: true}, {name: 'seo', title: 'Google / SEO'}],
  fields: [
    defineField({name: 'introEyebrow', title: 'Üst Etiket', type: 'string', group: 'content', description: 'Başlığın üzerindeki isteğe bağlı kısa metin.', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'introTitle', title: 'Sayfa Başlığı', type: 'string', group: 'content', validation: (Rule) => Rule.required().max(120)}),
    defineField({name: 'introDescription', title: 'Sayfa Açıklaması', type: 'text', rows: 3, group: 'content', validation: (Rule) => Rule.required().max(320)}),
    defineField({name: 'emptyMessage', title: 'Boş Galeri Mesajı', type: 'string', group: 'content', description: 'Henüz yayınlanmış görsel yoksa ziyaretçiye gösterilir.', validation: (Rule) => Rule.required().max(180)}),
    defineField({name: 'seo', title: 'SEO Ayarları', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Galeri Sayfa Ayarları', subtitle: 'Sayfa metinleri ve SEO'})},
})
