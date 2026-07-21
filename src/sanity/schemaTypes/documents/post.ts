import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineField, defineType} from 'sanity'

export const postType = defineType({
  name: 'post',
  title: 'Blog Yazısı',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'content', title: 'Yazı', default: true},
    {name: 'settings', title: 'Yayın Ayarları'},
    {name: 'seo', title: 'Google / SEO'},
  ],
  fields: [
    defineField({name: 'title', title: 'Yazı Başlığı', type: 'string', group: 'content', description: 'Blog kartında ve yazı detayında görünen ana başlık.', validation: (Rule) => Rule.required().max(120)}),
    defineField({name: 'slug', title: 'Sayfa Adresi', type: 'slug', group: 'content', description: 'Yazı yayınlandıktan sonra değiştirmek eski bağlantıları bozabilir.', options: {source: 'title', maxLength: 96}, validation: (Rule) => Rule.required()}),
    defineField({name: 'excerpt', title: 'Liste ve Kapak Özeti', type: 'text', rows: 3, group: 'content', description: 'Blog kartında ve yazının üst bölümünde görünen kısa açıklama.', validation: (Rule) => Rule.required().min(60).max(300)}),
    defineField({
      name: 'coverImage',
      title: 'Kapak Görseli',
      type: 'image',
      group: 'content',
      description: 'Eklenmezse seçtiğiniz renk temasına göre dekoratif kapak kullanılır.',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Görsel Açıklaması', type: 'string', description: 'Görseli göremeyen ziyaretçiler için kısa ve gerçek bir açıklama yazın.', validation: (Rule) => Rule.required()})],
    }),
    defineField({
      name: 'coverTone',
      title: 'Kapak Renk Teması',
      type: 'string',
      group: 'content',
      initialValue: 'aqua',
      options: {
        layout: 'radio',
        list: [
          {title: 'Turkuaz', value: 'aqua'},
          {title: 'Mavi', value: 'sky'},
          {title: 'Yeşil', value: 'mint'},
          {title: 'Lacivert', value: 'navy'},
        ],
      },
    }),
    defineField({
      name: 'body',
      title: 'Yazı İçeriği',
      type: 'blockContent',
      group: 'content',
      description: 'İmleci istediğiniz yere getirip + düğmesinden görsel veya özel bölüm ekleyebilirsiniz.',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'categoryRef',
      title: 'Kategori',
      type: 'reference',
      to: [{type: 'postCategory'}],
      group: 'settings',
      description: 'Yeni kategori gerekiyorsa Blog > Kategoriler bölümünden oluşturabilirsiniz.',
      options: {filter: 'status != "archived"'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'publishedAt', title: 'Yayın Tarihi', type: 'datetime', group: 'settings', description: 'Yazının sitede gösterilecek ilk yayın tarihi.', initialValue: () => new Date().toISOString(), validation: (Rule) => Rule.required()}),
    defineField({name: 'reviewedAt', title: 'Son Gözden Geçirme Tarihi', type: 'date', group: 'settings', description: 'İçerik uzman tarafından yeniden kontrol edildiyse tarihi güncelleyin. Boşsa son Sanity güncellemesi kullanılır.'}),
    defineField({name: 'featured', title: 'Öne Çıkan Yazı', type: 'boolean', group: 'settings', description: 'Blog listesinin başında büyük kart olarak gösterilmesini sağlar.', initialValue: false}),
    defineField({name: 'category', title: 'Eski Kategori', type: 'string', group: 'settings', deprecated: {reason: 'Yeni Kategori alanı kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),
    defineField({name: 'sourcePath', title: 'Eski İçerik Kaynağı', type: 'string', group: 'settings', description: 'MDX aktarımından kalan teknik kaynak bilgisidir.', readOnly: true, hidden: ({value}) => !value}),
    defineField({name: 'seo', title: 'SEO Ayarları', type: 'seo', group: 'seo', description: 'Boş bırakılan alanlarda yazı başlığı, özeti ve kapak görseli kullanılır.'}),
  ],
  orderings: [{title: 'En Yeni', name: 'publishedAtDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {
    select: {title: 'title', category: 'categoryRef.title', legacyCategory: 'category', publishedAt: 'publishedAt', media: 'coverImage'},
    prepare: ({title, category, legacyCategory, publishedAt, media}) => ({title, subtitle: [category || legacyCategory, publishedAt ? new Date(publishedAt).toLocaleDateString('tr-TR') : undefined].filter(Boolean).join(' • '), media}),
  },
})
