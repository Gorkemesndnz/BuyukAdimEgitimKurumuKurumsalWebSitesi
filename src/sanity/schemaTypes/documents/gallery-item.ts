import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

export const galleryItemType = defineType({
  name: 'galleryItem',
  title: 'Galeri Görseli',
  type: 'document',
  icon: ImageIcon,
  groups: [{name: 'content', title: 'Görsel', default: true}, {name: 'settings', title: 'Yayın Ayarları'}],
  fields: [
    defineField({name: 'title', title: 'Görsel Başlığı', type: 'string', group: 'content', description: 'Fotoğraf kartında ve büyütülmüş görünümde gösterilir.', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'album', title: 'Albüm', type: 'reference', to: [{type: 'galleryAlbum'}], group: 'content', description: 'Görselin hangi albüm altında gösterileceğini seçin.', options: {filter: 'status != "archived"'}, validation: (Rule) => Rule.required()}),
    defineField({name: 'description', title: 'Açıklama', type: 'text', rows: 3, group: 'content', description: 'Fotoğrafın bağlamını ziyaretçiye anlatan isteğe bağlı kısa metin.', validation: (Rule) => Rule.max(500)}),
    defineField({name: 'image', title: 'Görsel', type: 'image', group: 'content', description: 'Mümkünse yüksek çözünürlüklü özgün fotoğraf yükleyin; odak noktasını düzenleyebilirsiniz.', options: {hotspot: true}, validation: (Rule) => Rule.required(), fields: [defineField({name: 'alt', title: 'Alternatif Metin', type: 'string', description: 'Ekran okuyucular için fotoğrafta görünenleri kısa ve nesnel biçimde anlatın.', validation: (Rule) => Rule.required().max(180)})]}),
    defineField({name: 'capturedAt', title: 'Çekim / Etkinlik Tarihi', type: 'date', group: 'content', description: 'İsteğe bağlıdır; büyütülmüş görsel açıklamasında gösterilir.'}),
    defineField({name: 'featured', title: 'Albüm Kapağında Öncelikli', type: 'boolean', group: 'settings', description: 'Ana sayfada bu albümün kapak görseli olarak öncelik kazanır.', initialValue: false}),
    defineField({name: 'order', title: 'Sıralama', type: 'number', group: 'settings', description: 'Albüm içinde küçük sayı önce görünür.', initialValue: 0, validation: (Rule) => Rule.required().integer().min(0)}),
    defineField({name: 'status', title: 'Gösterim Durumu', type: 'string', group: 'settings', description: 'Gizli görseller Sanity’de kalır ancak sitede gösterilmez.', initialValue: 'active', options: {layout: 'radio', list: [{title: 'Sitede göster', value: 'active'}, {title: 'Gizle', value: 'hidden'}]}, validation: (Rule) => Rule.required()}),
    defineField({name: 'category', title: 'Eski Albüm Anahtarı', type: 'string', group: 'settings', deprecated: {reason: 'Yeni Albüm alanı kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),
    defineField({name: 'isActive', title: 'Eski Gösterim Durumu', type: 'boolean', group: 'settings', deprecated: {reason: 'Yeni Gösterim Durumu alanı kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),
    defineField({name: 'legacyKey', title: 'Eski Görsel Anahtarı', type: 'string', group: 'settings', readOnly: true, hidden: ({value}) => !value, description: 'İlk veri aktarımında kullanılan teknik eşleştirme anahtarıdır.'}),
  ],
  orderings: [{title: 'Site Sırası', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', album: 'album.title', legacyAlbum: 'category', status: 'status', media: 'image'}, prepare: ({title, album, legacyAlbum, status, media}) => ({title, subtitle: [album || legacyAlbum, status === 'hidden' ? 'Gizli' : undefined].filter(Boolean).join(' • '), media})},
})
