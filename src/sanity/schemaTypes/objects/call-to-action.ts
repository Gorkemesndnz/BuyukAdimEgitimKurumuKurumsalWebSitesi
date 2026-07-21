import {defineField, defineType} from 'sanity'
import {isSafeContentLink} from '../../../lib/safe-url'

export const callToActionType = defineType({
  name: 'callToAction',
  title: 'Buton',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Buton Yazısı', type: 'string', validation: (Rule) => Rule.required().max(40)}),
    defineField({name: 'href', title: 'Bağlantı', type: 'string', description: 'Örnek: /hizmetler veya https://...', validation: (Rule) => Rule.required().custom((value) => isSafeContentLink(value) || 'Yalnızca / ile başlayan site içi adresler veya güvenli https:// adresleri kullanılabilir.')}),
    defineField({
      name: 'style',
      title: 'Görünüm',
      type: 'string',
      initialValue: 'primary',
      options: {layout: 'radio', list: [{title: 'Ana buton', value: 'primary'}, {title: 'İkincil buton', value: 'secondary'}]},
    }),
  ],
})
