import {DocumentIcon} from '@sanity/icons/Document'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const footerSettingsType = defineType({
  name: 'footerSettings',
  title: 'Footer Ayarları',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'content', title: 'İçerik', default: true},
    {name: 'contact', title: 'İletişim'},
    {name: 'legal', title: 'Yasal Alan'},
  ],
  fields: [
    defineField({name: 'description', title: 'Kurum Tanıtım Metni', type: 'text', rows: 4, group: 'content', validation: (Rule) => Rule.required().max(320)}),
    defineField({name: 'quickLinksHeading', title: 'Hızlı Erişim Başlığı', type: 'string', group: 'content', validation: (Rule) => Rule.required().max(50)}),
    defineField({name: 'socialHeading', title: 'Sosyal Medya Başlığı', type: 'string', group: 'content', validation: (Rule) => Rule.required().max(70)}),
    defineField({name: 'contactHeading', title: 'İletişim Başlığı', type: 'string', group: 'contact', validation: (Rule) => Rule.required().max(50)}),
    defineField({
      name: 'contactItems',
      title: 'Gösterilecek İletişim Bilgileri',
      type: 'array',
      group: 'contact',
      description: 'Değerler İletişim Kanalları ve Konum alanından otomatik alınır. Burada yalnızca görünürlük ve sıra belirlenir.',
      of: [defineArrayMember({type: 'string'})],
      options: {list: [{title: 'Ana telefon', value: 'phone'}, {title: 'Ana WhatsApp', value: 'whatsapp'}, {title: 'Ana e-posta', value: 'email'}, {title: 'Ana Instagram', value: 'instagram'}, {title: 'Kurum adresi', value: 'address'}]},
      validation: (Rule) => Rule.required().min(1).max(5).unique(),
    }),
    defineField({name: 'copyrightSuffix', title: 'Telif Hakkı Son Metni', type: 'string', group: 'legal', description: 'Yıl ve resmî kurum adı otomatik eklenir.', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'cookiePreferencesLabel', title: 'Çerez Tercihleri Butonu', type: 'string', group: 'legal', validation: (Rule) => Rule.required().max(50)}),
    defineField({name: 'backToTopLabel', title: 'Yukarı Dön Etiketi', type: 'string', group: 'legal', description: 'Ekran okuyucular ve buton ipucu için kullanılır.', validation: (Rule) => Rule.required().max(60)}),
  ],
  preview: {prepare: () => ({title: 'Footer Ayarları', subtitle: 'Metinler, iletişim sırası ve yasal alan'})},
})
