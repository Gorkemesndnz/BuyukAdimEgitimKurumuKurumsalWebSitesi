import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const contactPageType = defineType({
  name: 'contactPage',
  title: 'İletişim Sayfa Ayarları',
  type: 'document',
  icon: EnvelopeIcon,
  groups: [
    {name: 'content', title: 'Sayfa Metinleri', default: true},
    {name: 'form', title: 'Mesaj Formu'},
    {name: 'seo', title: 'Google / SEO'},
  ],
  fields: [
    defineField({name: 'introEyebrow', title: 'Üst Etiket', type: 'string', group: 'content', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'introTitle', title: 'Sayfa Başlığı', type: 'string', group: 'content', validation: (Rule) => Rule.required().max(120)}),
    defineField({name: 'introDescription', title: 'Sayfa Açıklaması', type: 'text', rows: 4, group: 'content', validation: (Rule) => Rule.required().max(420)}),
    defineField({name: 'channelsHeading', title: 'İletişim Kanalları Başlığı', type: 'string', group: 'content', initialValue: 'İletişim kanalları', validation: (Rule) => Rule.required().max(60)}),
    defineField({name: 'locationHeading', title: 'Konum Başlığı', type: 'string', group: 'content', initialValue: 'Kurum konumu', validation: (Rule) => Rule.required().max(60)}),
    defineField({name: 'formEyebrow', title: 'Form Üst Etiketi', type: 'string', group: 'form', initialValue: 'Mesaj formu', validation: (Rule) => Rule.required().max(50)}),
    defineField({name: 'formTitle', title: 'Form Başlığı', type: 'string', group: 'form', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'formDescription', title: 'Form Açıklaması', type: 'text', rows: 3, group: 'form', validation: (Rule) => Rule.required().max(300)}),
    defineField({
      name: 'callTimeOptions',
      title: 'Aranma Saati Seçenekleri',
      type: 'array',
      group: 'form',
      description: 'Ziyaretçinin seçebileceği saat aralıkları. Sürükleyerek sıralayabilirsiniz.',
      of: [defineArrayMember({type: 'string', validation: (Rule) => Rule.required().max(40)})],
      validation: (Rule) => Rule.required().min(1).unique(),
    }),
    defineField({
      name: 'topicOptions',
      title: 'Konu Seçenekleri',
      type: 'array',
      group: 'form',
      description: 'Formdaki konu seçim listesi. “Diğer” seçeneği otomatik eklenir.',
      of: [defineArrayMember({type: 'string', validation: (Rule) => Rule.required().max(80)})],
      validation: (Rule) => Rule.required().min(1).unique(),
    }),
    defineField({name: 'successMessage', title: 'Başarı Mesajı', type: 'text', rows: 2, group: 'form', validation: (Rule) => Rule.required().max(240)}),
    defineField({name: 'errorMessage', title: 'Hata Mesajı', type: 'text', rows: 2, group: 'form', validation: (Rule) => Rule.required().max(240)}),
    defineField({name: 'disabledMessage', title: 'Form Kapalı Mesajı', type: 'text', rows: 2, group: 'form', validation: (Rule) => Rule.required().max(240)}),
    defineField({name: 'emailSubject', title: 'E-posta Konu Başlığı', type: 'string', group: 'form', description: 'Form gönderildiğinde kurumun gelen kutusunda görünen başlık.', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'seo', title: 'SEO Ayarları', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'İletişim Sayfa Ayarları', subtitle: 'Sayfa, form seçenekleri ve SEO'})},
})
