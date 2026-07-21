import {UsersIcon} from '@sanity/icons/Users'
import {defineField, defineType} from 'sanity'

export const teamGroupType = defineType({
  name: 'teamGroup',
  title: 'Kadro Grubu',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({name: 'legacyKey', title: 'Aktarım Anahtarı', type: 'string', description: 'Tekrarlanabilir veri aktarımı için kullanılır; değiştirmeyin.', readOnly: true, hidden: ({value}) => value === undefined}),
    defineField({name: 'title', title: 'Grup Adı', type: 'string', description: 'Örnek: Yönetim Kadromuz veya Uzman Kadromuz.', validation: (Rule) => Rule.required().max(80)}),
    defineField({name: 'slug', title: 'Bölüm Anahtarı', type: 'slug', description: 'Sayfa içi bağlantılarda kullanılır. Yayından sonra gereksiz yere değiştirmeyin.', options: {source: 'title', maxLength: 96}, validation: (Rule) => Rule.required()}),
    defineField({name: 'description', title: 'Kısa Açıklama', type: 'text', rows: 3, description: 'İsteğe bağlı olarak grup başlığının altında gösterilir.', validation: (Rule) => Rule.max(300)}),
    defineField({name: 'layout', title: 'Kart Düzeni', type: 'string', description: 'Yönetim profilleri için geniş kart düzeni seçilebilir.', initialValue: 'standard', options: {layout: 'radio', list: [{title: 'Standart', value: 'standard'}, {title: 'Geniş', value: 'featured'}]}, validation: (Rule) => Rule.required()}),
    defineField({name: 'order', title: 'Sıralama', type: 'number', description: 'Küçük sayı önce gösterilir.', initialValue: 0, validation: (Rule) => Rule.required().integer().min(0)}),
    defineField({name: 'status', title: 'Durum', type: 'string', initialValue: 'active', options: {layout: 'radio', list: [{title: 'Aktif', value: 'active'}, {title: 'Arşivle', value: 'archived'}]}, validation: (Rule) => Rule.required()}),
  ],
  orderings: [{title: 'Site Sırası', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}, {field: 'title', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'description', status: 'status'}, prepare: ({title, subtitle, status}) => ({title, subtitle: [status === 'archived' ? 'Arşivde' : undefined, subtitle].filter(Boolean).join(' • ')})},
})
