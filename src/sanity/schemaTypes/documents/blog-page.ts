import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineField, defineType} from 'sanity'

export const blogPageType = defineType({
  name: 'blogPage',
  title: 'Blog Sayfa Ayarları',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'content', title: 'Sayfa Metinleri', default: true},
    {name: 'detail', title: 'Yazı Detayı'},
    {name: 'seo', title: 'Google / SEO'},
  ],
  fields: [
    defineField({name: 'introEyebrow', title: 'Üst Etiket', type: 'string', group: 'content', description: 'Başlığın üzerinde küçük harflerle görünen isteğe bağlı metin.', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'introTitle', title: 'Sayfa Başlığı', type: 'string', group: 'content', description: 'Blog sayfasının en büyük başlığı.', validation: (Rule) => Rule.required().max(120)}),
    defineField({name: 'introDescription', title: 'Sayfa Açıklaması', type: 'text', rows: 3, group: 'content', description: 'Ziyaretçiye blogda hangi konuları bulacağını kısaca anlatın.', validation: (Rule) => Rule.required().max(320)}),
    defineField({name: 'allPostsLabel', title: 'Tüm Yazılar Filtresi', type: 'string', group: 'content', initialValue: 'Tüm yazılar', description: 'Kategori seçilmediğinde görünen filtre düğmesi.', validation: (Rule) => Rule.required().max(40)}),
    defineField({name: 'emptyMessage', title: 'Boş Liste Mesajı', type: 'string', group: 'content', description: 'Seçilen kategoride yazı yoksa gösterilir.', validation: (Rule) => Rule.required().max(160)}),
    defineField({name: 'relatedEyebrow', title: 'Benzer Yazılar Etiketi', type: 'string', group: 'detail', initialValue: 'Benzer içerikler', validation: (Rule) => Rule.required().max(50)}),
    defineField({name: 'relatedTitle', title: 'Benzer Yazılar Başlığı', type: 'string', group: 'detail', description: 'Yazı detayındaki sağ sütunda görünür.', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'sidebarTipLabel', title: 'Bilgi Kutusu Etiketi', type: 'string', group: 'detail', initialValue: 'Pratik uygulama', validation: (Rule) => Rule.required().max(50)}),
    defineField({name: 'sidebarTip', title: 'Bilgi Kutusu Metni', type: 'text', rows: 3, group: 'detail', description: 'Her yazının yanında gösterilen kısa ve genel öneri.', validation: (Rule) => Rule.required().max(260)}),
    defineField({name: 'seo', title: 'SEO Ayarları', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Blog Sayfa Ayarları', subtitle: 'Başlıklar, yardımcı metinler ve SEO'})},
})
