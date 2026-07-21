import {ProjectsIcon} from '@sanity/icons/Projects'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const serviceType = defineType({
  name: 'service',
  title: 'Hizmet',
  type: 'document',
  icon: ProjectsIcon,
  groups: [
    {name: 'content', title: 'İçerik', default: true},
    {name: 'media', title: 'Görsel'},
    {name: 'settings', title: 'Yayın Ayarları'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'legacyKey', title: 'Aktarım Anahtarı', type: 'string', group: 'settings', description: 'Tekrarlanabilir veri aktarımı için kullanılır; değiştirmeyin.', readOnly: true, hidden: ({value}) => value === undefined}),
    defineField({name: 'title', title: 'Hizmet Adı', type: 'string', group: 'content', description: 'Detay sayfasındaki tam hizmet adı.', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'shortTitle', title: 'Kısa Ad', type: 'string', group: 'content', description: 'Kartlarda gösterilen kısa ad.', validation: (Rule) => Rule.required().max(50)}),
    defineField({name: 'slug', title: 'Sayfa Adresi', type: 'slug', group: 'content', description: 'Yayınlandıktan sonra değiştirirseniz eski bağlantılar bozulabilir.', options: {source: 'title', maxLength: 96}, validation: (Rule) => Rule.required()}),
    defineField({name: 'summary', title: 'Kısa Özet', type: 'text', rows: 3, group: 'content', description: 'Hizmet kartında ve arama sonuçlarında kullanılabilecek kısa özet.', validation: (Rule) => Rule.required().max(320)}),
    defineField({name: 'description', title: 'Giriş Açıklaması', type: 'text', rows: 5, group: 'content', description: 'Detay sayfasındaki ilk açıklama paragrafı.', validation: (Rule) => Rule.required().max(800)}),
    defineField({name: 'details', title: 'Hizmet Detay Paragrafları', type: 'array', group: 'content', description: 'Her madde sitede ayrı paragraf olarak gösterilir; sürükleyerek sıralayabilirsiniz.', of: [defineArrayMember({type: 'text', rows: 4})], validation: (Rule) => Rule.min(1).max(8)}),
    defineField({name: 'focusAreas', title: 'Desteklenen Beceri Alanları', type: 'array', group: 'content', description: 'Detay sayfasındaki madde listesi.', of: [defineArrayMember({type: 'string'})], validation: (Rule) => Rule.required().min(1).max(12).unique()}),
    defineField({name: 'focusAreasTitle', title: 'Beceri Alanları Başlığı', type: 'string', group: 'content', initialValue: 'Desteklenen beceri alanları', validation: (Rule) => Rule.max(80)}),
    defineField({name: 'contactButtonLabel', title: 'Bilgi Alma Butonu', type: 'string', group: 'content', initialValue: 'Hizmet hakkında bilgi alın', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'image', title: 'Hizmet Görseli', type: 'image', group: 'media', description: 'İsteğe bağlıdır; eklenmezse hizmet simgesi kullanılır.', options: {hotspot: true}, fields: [defineField({name: 'alt', title: 'Alternatif Metin', type: 'string', validation: (Rule) => Rule.custom((value, context) => context.parent && !value ? 'Görsel eklediyseniz alternatif metin de yazın.' : true)})]}),
    defineField({
      name: 'icon', title: 'Simge', type: 'string', group: 'settings', description: 'Kartlarda ve görsel eklenmeyen detay sayfasında kullanılır.',
      options: {list: [
        {title: 'Kalp', value: 'heart'}, {title: 'Kitap', value: 'book'}, {title: 'Yapboz', value: 'puzzle'},
        {title: 'Hareket', value: 'movement'}, {title: 'İnsanlar', value: 'users'}, {title: 'Kalkan', value: 'shield'},
        {title: 'Mesaj', value: 'message'}, {title: 'Yol', value: 'route'}, {title: 'Parıltı', value: 'sparkle'},
      ]}, validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'tone', title: 'Renk Teması', type: 'string', group: 'settings', initialValue: 'aqua', options: {layout: 'radio', list: [{title: 'Turkuaz', value: 'aqua'}, {title: 'Mavi', value: 'sky'}, {title: 'Yeşil', value: 'mint'}, {title: 'Lacivert', value: 'navy'}]}, validation: (Rule) => Rule.required()}),
    defineField({name: 'order', title: 'Sıralama', type: 'number', group: 'settings', description: 'Küçük sayı önce gösterilir.', initialValue: 0, validation: (Rule) => Rule.required().integer().min(0)}),
    defineField({name: 'status', title: 'Durum', type: 'string', group: 'settings', initialValue: 'active', options: {layout: 'radio', list: [{title: 'Sitede göster', value: 'active'}, {title: 'Arşivle', value: 'archived'}]}, validation: (Rule) => Rule.required()}),
    defineField({name: 'isActive', title: 'Eski Aktiflik Alanı', type: 'boolean', deprecated: {reason: 'Durum alanı kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined}),
    defineField({name: 'seo', title: 'SEO Ayarları', type: 'seo', group: 'seo'}),
  ],
  orderings: [{title: 'Site Sırası', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}, {field: 'title', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'summary', media: 'image', status: 'status'}, prepare: ({title, subtitle, media, status}) => ({title, subtitle: status === 'archived' ? `Arşivde • ${subtitle || ''}` : subtitle, media})},
})
