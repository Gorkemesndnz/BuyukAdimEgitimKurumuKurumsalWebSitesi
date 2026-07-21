import {defineField, defineType} from 'sanity'

export const featureItemType = defineType({
  name: 'featureItem',
  title: 'Bilgi Kartı',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Başlık', type: 'string', description: 'Kartın kısa ve anlaşılır başlığı.', validation: (Rule) => Rule.required().max(80)}),
    defineField({name: 'description', title: 'Açıklama', type: 'text', rows: 3, description: 'Kartta gösterilecek destekleyici metin.', validation: (Rule) => Rule.required().max(300)}),
    defineField({
      name: 'icon',
      title: 'Simge',
      type: 'string',
      description: 'İçeriğin anlamına en yakın simgeyi seçin.',
      options: {list: [
        {title: 'Kalp', value: 'heart'}, {title: 'Kitap', value: 'book'}, {title: 'Yapboz', value: 'puzzle'},
        {title: 'Hareket', value: 'movement'}, {title: 'İnsanlar', value: 'users'}, {title: 'Kalkan', value: 'shield'},
        {title: 'Mesaj', value: 'message'}, {title: 'Yol', value: 'route'}, {title: 'Parıltı', value: 'sparkle'},
        {title: 'Takvim', value: 'calendar'}, {title: 'Ev', value: 'home'}, {title: 'Harita', value: 'map'},
      ]},
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'description'}},
})
