import {ImagesIcon} from '@sanity/icons/Images'
import {defineField, defineType} from 'sanity'

export const galleryAlbumType = defineType({
  name: 'galleryAlbum',
  title: 'Galeri Albümü',
  type: 'document',
  icon: ImagesIcon,
  fields: [
    defineField({name: 'title', title: 'Albüm Adı', type: 'string', description: 'Galeri sayfasındaki albüm başlığı.', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'slug', title: 'Albüm Bağlantısı', type: 'slug', description: 'Ana sayfadaki albüm kartının galeri bölümüne bağlanmasını sağlar.', options: {source: 'title', maxLength: 80}, validation: (Rule) => Rule.required()}),
    defineField({name: 'tag', title: 'Kısa Etiket', type: 'string', description: 'Albüm başlığının üzerinde görünen kısa ifade. Örnek: Etkinlik', validation: (Rule) => Rule.required().max(40)}),
    defineField({name: 'description', title: 'Albüm Açıklaması', type: 'text', rows: 3, description: 'Albümde hangi tür fotoğrafların bulunduğunu açıklayın.', validation: (Rule) => Rule.required().max(300)}),
    defineField({name: 'order', title: 'Sıralama', type: 'number', initialValue: 0, description: 'Galeri sayfasında küçük sayı önce görünür.', validation: (Rule) => Rule.required().integer().min(0)}),
    defineField({
      name: 'status',
      title: 'Albüm Durumu',
      type: 'string',
      initialValue: 'active',
      description: 'Arşivlenen albüm ve içindeki görseller sitede gösterilmez.',
      options: {layout: 'radio', list: [{title: 'Aktif', value: 'active'}, {title: 'Arşivlendi', value: 'archived'}]},
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'legacyKey', title: 'Eski Albüm Anahtarı', type: 'string', readOnly: true, hidden: ({value}) => !value}),
  ],
  orderings: [{title: 'Site Sırası', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'title', tag: 'tag', status: 'status'},
    prepare: ({title, tag, status}) => ({title, subtitle: status === 'archived' ? `${tag || ''} • Arşivlendi` : tag}),
  },
})
