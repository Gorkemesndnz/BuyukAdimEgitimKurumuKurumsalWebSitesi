import {UsersIcon} from '@sanity/icons/Users'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const teamMemberType = defineType({
  name: 'teamMember',
  title: 'Kadro Üyesi',
  type: 'document',
  icon: UsersIcon,
  groups: [{name: 'profile', title: 'Profil', default: true}, {name: 'media', title: 'Fotoğraf'}, {name: 'settings', title: 'Yayın Ayarları'}],
  fields: [
    defineField({name: 'legacyKey', title: 'Aktarım Anahtarı', type: 'string', group: 'settings', description: 'Tekrarlanabilir veri aktarımı için kullanılır; değiştirmeyin.', readOnly: true, hidden: ({value}) => value === undefined}),
    defineField({name: 'name', title: 'Ad Soyad', type: 'string', group: 'profile', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'title', title: 'Unvan', type: 'string', group: 'profile', validation: (Rule) => Rule.required().max(120)}),
    defineField({name: 'group', title: 'Kadro Grubu', type: 'reference', group: 'profile', description: 'Kişinin sitede hangi başlık altında gösterileceğini belirler.', to: [{type: 'teamGroup'}], validation: (Rule) => Rule.required()}),
    defineField({name: 'category', title: 'Eski Kadro Grubu', type: 'string', deprecated: {reason: 'Kadro Grubu referansı kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined}),
    defineField({name: 'photo', title: 'Fotoğraf', type: 'image', group: 'media', description: 'Boş bırakılırsa kişinin baş harflerinden görsel üretilir.', options: {hotspot: true}, fields: [defineField({name: 'alt', title: 'Alternatif Metin', type: 'string', validation: (Rule) => Rule.custom((value, context) => context.parent && !value ? 'Fotoğraf eklediyseniz alternatif metin de yazın.' : true)})]}),
    defineField({name: 'bio', title: 'Kısa Özgeçmiş', type: 'text', rows: 5, group: 'profile', description: 'Kişinin görevini ve çalışma yaklaşımını anlatan kısa metin.', validation: (Rule) => Rule.required().max(1200)}),
    defineField({name: 'specialties', title: 'Uzmanlık Alanları', type: 'array', group: 'profile', of: [defineArrayMember({type: 'string'})], validation: (Rule) => Rule.max(10).unique()}),
    defineField({name: 'order', title: 'Sıralama', type: 'number', group: 'settings', description: 'Aynı grupta küçük sayı önce gösterilir.', initialValue: 0, validation: (Rule) => Rule.required().integer().min(0)}),
    defineField({name: 'homeFeatured', title: 'Ana Sayfada Öne Çıkar', type: 'boolean', group: 'settings', initialValue: false}),
    defineField({name: 'status', title: 'Durum', type: 'string', group: 'settings', initialValue: 'active', options: {layout: 'radio', list: [{title: 'Sitede göster', value: 'active'}, {title: 'Gizle', value: 'hidden'}]}, validation: (Rule) => Rule.required()}),
    defineField({name: 'isActive', title: 'Eski Aktiflik Alanı', type: 'boolean', deprecated: {reason: 'Durum alanı kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined}),
  ],
  orderings: [{title: 'Site Sırası', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}, {field: 'name', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'title', media: 'photo', status: 'status'}, prepare: ({title, subtitle, media, status}) => ({title, subtitle: status === 'hidden' ? `Gizli • ${subtitle || ''}` : subtitle, media})},
})
