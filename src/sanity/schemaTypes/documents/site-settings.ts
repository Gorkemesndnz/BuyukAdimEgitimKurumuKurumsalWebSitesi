import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site ve İletişim Ayarları',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'Genel', default: true},
    {name: 'contact', title: 'İletişim Kanalları'},
    {name: 'location', title: 'Konum ve Saatler'},
    {name: 'founder', title: 'Kurucu'},
    {name: 'social', title: 'Sosyal Medya'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'name', title: 'Kısa Kurum Adı', type: 'string', group: 'general', validation: (Rule) => Rule.required().max(80)}),
    defineField({name: 'legalName', title: 'Resmî Kurum Adı', type: 'string', group: 'general', validation: (Rule) => Rule.required().max(160)}),
    defineField({name: 'description', title: 'Kurum Açıklaması', type: 'text', rows: 4, group: 'general', validation: (Rule) => Rule.required().max(500)}),
    defineField({name: 'siteUrl', title: 'Site Adresi', type: 'url', group: 'general', validation: (Rule) => Rule.uri({scheme: ['http', 'https']})}),
    defineField({
      name: 'globalCta',
      title: 'Site Geneli İletişim Çağrısı',
      type: 'object',
      group: 'general',
      description: 'Sayfaların sonunda ortak olarak gösterilen iletişim kutusunun metinleri.',
      fields: [
        defineField({name: 'title', title: 'Başlık', type: 'string', validation: (Rule) => Rule.required().max(100)}),
        defineField({name: 'phoneLabel', title: 'Telefon Butonu', type: 'string', validation: (Rule) => Rule.required().max(40)}),
        defineField({name: 'callbackLabel', title: 'Geri Arama Butonu', type: 'string', validation: (Rule) => Rule.required().max(40)}),
        defineField({name: 'whatsappLabel', title: 'WhatsApp Erişilebilirlik Etiketi', type: 'string', validation: (Rule) => Rule.required().max(80)}),
      ],
    }),

    defineField({
      name: 'contactChannels',
      title: 'İletişim Kanalları',
      type: 'array',
      group: 'contact',
      description: 'Kanal ekleyebilir, silebilir ve sürükleyerek sıralayabilirsiniz. Ana kanal Header, Footer ve hızlı erişimde kullanılır.',
      of: [
        defineArrayMember({
          name: 'contactChannel',
          title: 'İletişim Kanalı',
          type: 'object',
          fields: [
            defineField({name: 'type', title: 'Kanal Türü', type: 'string', options: {list: [{title: 'Telefon', value: 'phone'}, {title: 'WhatsApp', value: 'whatsapp'}, {title: 'E-posta', value: 'email'}, {title: 'Instagram', value: 'instagram'}, {title: 'Özel bağlantı', value: 'custom'}], layout: 'dropdown'}, validation: (Rule) => Rule.required()}),
            defineField({name: 'label', title: 'Başlık', type: 'string', description: 'Örnek: Danışma Hattı, WhatsApp, Instagram', validation: (Rule) => Rule.required().max(50)}),
            defineField({name: 'value', title: 'Numara / Adres / Kullanıcı Adı', type: 'string', description: 'Telefon ve WhatsApp için yalnızca numarayı; Instagram için kullanıcı adını veya tam adresi yazabilirsiniz.', validation: (Rule) => Rule.required().max(240)}),
            defineField({name: 'displayText', title: 'Sitede Görünecek Metin', type: 'string', description: 'Boş bırakırsanız değer otomatik biçimlendirilir.', validation: (Rule) => Rule.max(160)}),
            defineField({name: 'whatsappMessage', title: 'Hazır WhatsApp Mesajı', type: 'text', rows: 2, description: 'WhatsApp açıldığında mesaj kutusuna otomatik yazılır.', hidden: ({parent}) => parent?.type !== 'whatsapp', validation: (Rule) => Rule.max(300)}),
            defineField({name: 'customUrl', title: 'Bağlantı Adresi', type: 'url', description: 'Yalnızca özel bağlantı türünde gereklidir.', hidden: ({parent}) => parent?.type !== 'custom', validation: (Rule) => Rule.uri({scheme: ['http', 'https']})}),
            defineField({name: 'isPrimary', title: 'Ana Kanal', type: 'boolean', description: 'Bu türde birden fazla kayıt varsa site genelinde öncelikle bunu kullan.', initialValue: false}),
            defineField({name: 'status', title: 'Durum', type: 'string', initialValue: 'active', options: {layout: 'radio', list: [{title: 'Aktif', value: 'active'}, {title: 'Gizli', value: 'hidden'}]}, validation: (Rule) => Rule.required()}),
          ],
          preview: {select: {title: 'label', value: 'displayText', rawValue: 'value', type: 'type', status: 'status'}, prepare: ({title, value, rawValue, type, status}) => ({title: title || type, subtitle: [value || rawValue, status === 'hidden' ? 'Gizli' : undefined].filter(Boolean).join(' • ')})},
        }),
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'location',
      title: 'Kurum Konumu',
      type: 'object',
      group: 'location',
      description: 'Harita ve yol tarifi bağlantıları bu bilgilerden otomatik oluşturulur.',
      fields: [
        defineField({name: 'name', title: 'Konum Adı', type: 'string', description: 'Google Maps üzerinde aranan kurum adı.', validation: (Rule) => Rule.required().max(120)}),
        defineField({name: 'address', title: 'Açık Adres', type: 'text', rows: 3, validation: (Rule) => Rule.required().max(300)}),
        defineField({name: 'mapQuery', title: 'Harita Arama Metni', type: 'string', description: 'Boş bırakılırsa konum adı ve açık adres kullanılır. Haritada yanlış yer çıkarsa Google Maps’teki tam kurum adını yazın.', validation: (Rule) => Rule.max(300)}),
        defineField({name: 'latitude', title: 'Enlem', type: 'number', description: 'İsteğe bağlıdır. Girilirse harita noktasını kesinleştirir.', validation: (Rule) => Rule.min(-90).max(90)}),
        defineField({name: 'longitude', title: 'Boylam', type: 'number', description: 'İsteğe bağlıdır. Girilirse harita noktasını kesinleştirir.', validation: (Rule) => Rule.min(-180).max(180)}),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'workingHours', title: 'Çalışma Saatleri', type: 'string', group: 'location', description: 'İletişim sayfasında ve formun altında gösterilir.', validation: (Rule) => Rule.required().max(160)}),

    defineField({name: 'phone', title: 'Eski Telefon', type: 'string', group: 'contact', deprecated: {reason: 'İletişim Kanalları kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),
    defineField({name: 'whatsapp', title: 'Eski WhatsApp', type: 'string', group: 'contact', deprecated: {reason: 'İletişim Kanalları kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),
    defineField({name: 'email', title: 'Eski E-posta', type: 'string', group: 'contact', deprecated: {reason: 'İletişim Kanalları kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),
    defineField({name: 'address', title: 'Eski Adres', type: 'text', group: 'location', deprecated: {reason: 'Kurum Konumu kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),
    defineField({name: 'mapsUrl', title: 'Eski Harita Bağlantısı', type: 'url', group: 'location', deprecated: {reason: 'Harita bağlantıları otomatik oluşturuluyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),
    defineField({name: 'mapsEmbedUrl', title: 'Eski Embed Bağlantısı', type: 'url', group: 'location', deprecated: {reason: 'Harita bağlantıları otomatik oluşturuluyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),

    defineField({name: 'founderName', title: 'Kurucunun Adı', type: 'string', group: 'founder'}),
    defineField({name: 'founderTitle', title: 'Kurucunun Unvanı', type: 'string', group: 'founder'}),
    defineField({name: 'founderQuote', title: 'Kurucu Mesajı', type: 'text', rows: 4, group: 'founder', validation: (Rule) => Rule.max(600)}),
    defineField({name: 'founderPhoto', title: 'Kurucu Fotoğrafı', type: 'image', group: 'founder', options: {hotspot: true}, fields: [defineField({name: 'alt', title: 'Görsel Açıklaması', type: 'string'})]}),

    defineField({name: 'instagramUrl', title: 'Eski Instagram Adresi', type: 'url', group: 'social', deprecated: {reason: 'İletişim Kanalları kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),
    defineField({name: 'instagramUsername', title: 'Eski Instagram Kullanıcı Adı', type: 'string', group: 'social', deprecated: {reason: 'İletişim Kanalları kullanılıyor.'}, readOnly: true, hidden: ({value}) => value === undefined, initialValue: undefined}),
    defineField({name: 'seo', title: 'Genel SEO Ayarları', type: 'seo', group: 'seo'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'legalName'},
    prepare: ({title, subtitle}) => ({title: title || 'Site ve İletişim Ayarları', subtitle}),
  },
})
