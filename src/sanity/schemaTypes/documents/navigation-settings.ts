import {MenuIcon} from '@sanity/icons/Menu'
import {defineArrayMember, defineField, defineType} from 'sanity'

const internalPages = [
  {title: 'Ana Sayfa', value: 'home'},
  {title: 'Hakkımızda', value: 'about'},
  {title: 'Hizmetler', value: 'services'},
  {title: 'Kadromuz', value: 'team'},
  {title: 'Blog', value: 'blog'},
  {title: 'Galeri', value: 'gallery'},
  {title: 'İletişim', value: 'contact'},
  {title: 'KVKK Aydınlatma Metni', value: 'privacy'},
  {title: 'Çerez Politikası', value: 'cookies'},
]

const placements = [
  {title: 'Üst Menü', value: 'header'},
  {title: 'Footer Hızlı Erişim', value: 'footerPrimary'},
  {title: 'Footer Yasal Bağlantılar', value: 'footerLegal'},
]

function validateUniqueActions(value: unknown) {
  if (!Array.isArray(value)) return true
  const types = value
    .filter((item) => item && typeof item === 'object' && (item as {status?: string}).status !== 'hidden')
    .map((item) => (item as {type?: string}).type)
    .filter(Boolean)
  return new Set(types).size === types.length || 'Aynı aksiyon türü birden fazla kez eklenemez.'
}

export const navigationSettingsType = defineType({
  name: 'navigationSettings',
  title: 'Menü ve Hızlı Erişim',
  type: 'document',
  icon: MenuIcon,
  groups: [
    {name: 'menu', title: 'Menü Bağlantıları', default: true},
    {name: 'header', title: 'Header Kısayolları'},
    {name: 'mobile', title: 'Mobil Hızlı Erişim'},
  ],
  fields: [
    defineField({
      name: 'items',
      title: 'Site Bağlantıları',
      type: 'array',
      group: 'menu',
      description: 'Bağlantıları sürükleyerek sıralayın. Aynı kayıt navbar ve footer içinde kullanılabilir.',
      of: [
        defineArrayMember({
          name: 'navigationItem',
          title: 'Bağlantı',
          type: 'object',
          fields: [
            defineField({name: 'label', title: 'Görünen Başlık', type: 'string', validation: (Rule) => Rule.required().max(40)}),
            defineField({
              name: 'linkType',
              title: 'Bağlantı Türü',
              type: 'string',
              initialValue: 'internal',
              options: {layout: 'radio', list: [{title: 'Site içi sayfa', value: 'internal'}, {title: 'Harici bağlantı', value: 'external'}]},
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'internalPage',
              title: 'Site İçi Sayfa',
              type: 'string',
              options: {list: internalPages, layout: 'dropdown'},
              hidden: ({parent}) => parent?.linkType === 'external',
              validation: (Rule) => Rule.custom((value, context) => context.parent && (context.parent as {linkType?: string}).linkType !== 'external' && !value ? 'Bir site içi sayfa seçin.' : true),
            }),
            defineField({
              name: 'externalUrl',
              title: 'Harici HTTPS Adresi',
              type: 'url',
              description: 'Güvenlik için yalnızca https:// ile başlayan adresler kabul edilir.',
              hidden: ({parent}) => parent?.linkType !== 'external',
              validation: (Rule) => Rule.uri({scheme: ['https']}).custom((value, context) => context.parent && (context.parent as {linkType?: string}).linkType === 'external' && !value ? 'Harici bağlantı adresini yazın.' : true),
            }),
            defineField({name: 'openInNewTab', title: 'Yeni Sekmede Aç', type: 'boolean', initialValue: true, hidden: ({parent}) => parent?.linkType !== 'external'}),
            defineField({
              name: 'placements',
              title: 'Gösterileceği Yerler',
              type: 'array',
              of: [defineArrayMember({type: 'string'})],
              options: {list: placements, layout: 'grid'},
              validation: (Rule) => Rule.required().min(1).unique(),
            }),
            defineField({
              name: 'status',
              title: 'Durum',
              type: 'string',
              initialValue: 'active',
              options: {layout: 'radio', list: [{title: 'Aktif', value: 'active'}, {title: 'Gizli', value: 'hidden'}]},
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {title: 'label', internalPage: 'internalPage', externalUrl: 'externalUrl', status: 'status'},
            prepare: ({title, internalPage, externalUrl, status}) => ({title: title || 'Adsız bağlantı', subtitle: [externalUrl || internalPage, status === 'hidden' ? 'Gizli' : undefined].filter(Boolean).join(' • ')}),
          },
        }),
      ],
      validation: (Rule) => Rule.required().min(1).custom((value) => {
        if (!Array.isArray(value)) return true
        const activeHeader = value.filter((item) => item && typeof item === 'object' && (item as {status?: string}).status !== 'hidden' && (item as {placements?: string[]}).placements?.includes('header'))
        if (activeHeader.length > 6) return 'Üst menüde en fazla 6 aktif bağlantı olabilir.'
        const internal = value
          .filter((item) => item && typeof item === 'object' && (item as {status?: string}).status !== 'hidden' && (item as {linkType?: string}).linkType !== 'external')
          .map((item) => (item as {internalPage?: string}).internalPage)
          .filter(Boolean)
        return new Set(internal).size === internal.length || 'Aynı site içi sayfa birden fazla aktif kayıtta kullanılamaz.'
      }),
    }),
    defineField({
      name: 'headerShortcuts',
      title: 'Header Kısayolları',
      type: 'array',
      group: 'header',
      description: 'Masaüstünde menünün sağında görünen ikonları sıralayın.',
      of: [defineArrayMember({
        name: 'headerShortcut',
        title: 'Header Kısayolu',
        type: 'object',
        fields: [
          defineField({name: 'type', title: 'Aksiyon', type: 'string', options: {list: [{title: 'WhatsApp', value: 'whatsapp'}, {title: 'Instagram', value: 'instagram'}, {title: 'İletişim sayfası', value: 'contact'}]}, validation: (Rule) => Rule.required()}),
          defineField({name: 'label', title: 'Erişilebilirlik Etiketi', type: 'string', description: 'İkonun ekran okuyucu ve ipucu metni.', validation: (Rule) => Rule.required().max(60)}),
          defineField({name: 'status', title: 'Durum', type: 'string', initialValue: 'active', options: {layout: 'radio', list: [{title: 'Aktif', value: 'active'}, {title: 'Gizli', value: 'hidden'}]}, validation: (Rule) => Rule.required()}),
        ],
        preview: {select: {title: 'label', type: 'type', status: 'status'}, prepare: ({title, type, status}) => ({title: title || type, subtitle: status === 'hidden' ? 'Gizli' : type})},
      })],
      validation: (Rule) => Rule.max(3).custom(validateUniqueActions),
    }),
    defineField({
      name: 'mobileQuickActions',
      title: 'Mobil Hızlı Erişim',
      type: 'array',
      group: 'mobile',
      description: 'Mobil ekranın altındaki hızlı erişim düğmelerini sıralayın.',
      of: [defineArrayMember({
        name: 'mobileQuickAction',
        title: 'Mobil Aksiyon',
        type: 'object',
        fields: [
          defineField({name: 'type', title: 'Aksiyon', type: 'string', options: {list: [{title: 'Telefonla ara', value: 'phone'}, {title: 'WhatsApp', value: 'whatsapp'}, {title: 'Yol tarifi', value: 'directions'}]}, validation: (Rule) => Rule.required()}),
          defineField({name: 'label', title: 'Buton Metni', type: 'string', validation: (Rule) => Rule.required().max(24)}),
          defineField({name: 'status', title: 'Durum', type: 'string', initialValue: 'active', options: {layout: 'radio', list: [{title: 'Aktif', value: 'active'}, {title: 'Gizli', value: 'hidden'}]}, validation: (Rule) => Rule.required()}),
        ],
        preview: {select: {title: 'label', type: 'type', status: 'status'}, prepare: ({title, type, status}) => ({title: title || type, subtitle: status === 'hidden' ? 'Gizli' : type})},
      })],
      validation: (Rule) => Rule.max(3).custom(validateUniqueActions),
    }),
  ],
  preview: {prepare: () => ({title: 'Menü ve Hızlı Erişim', subtitle: 'Navbar, header ikonları ve mobil aksiyonlar'})},
})
