import {defineArrayMember, defineField, defineType} from 'sanity'
import {isSafeContentLink} from '../../../lib/safe-url'

export const blockContentType = defineType({
  name: 'blockContent',
  title: 'Yazı İçeriği',
  type: 'array',
  description: 'İçeriği yazın; görsel, adımlar, bilgi kutusu ve diğer bölümleri + menüsünden istediğiniz yere ekleyip sürükleyerek sıralayın.',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Başlık 2', value: 'h2'},
        {title: 'Başlık 3', value: 'h3'},
        {title: 'Alıntı', value: 'blockquote'},
      ],
      lists: [{title: 'Madde işaretli', value: 'bullet'}, {title: 'Numaralı', value: 'number'}],
      marks: {
        decorators: [
          {title: 'Kalın', value: 'strong'},
          {title: 'İtalik', value: 'em'},
        ],
        annotations: [
          {
            name: 'link',
            title: 'Bağlantı',
            type: 'object',
            fields: [
              defineField({name: 'href', title: 'Adres', type: 'string', description: 'Site içi bağlantılar için /iletisim gibi bir adres yazabilirsiniz.', validation: (Rule) => Rule.required().custom((value) => isSafeContentLink(value) || 'Yalnızca / ile başlayan site içi adresler veya güvenli https:// adresleri kullanılabilir.')}),
              defineField({name: 'openInNewTab', title: 'Yeni Sekmede Aç', type: 'boolean', initialValue: false}),
            ],
          },
        ],
      },
    }),
    defineArrayMember({type: 'articleImage'}),
    defineArrayMember({type: 'articleSteps'}),
    defineArrayMember({type: 'articleCallout'}),
    defineArrayMember({type: 'articleQuote'}),
    defineArrayMember({type: 'articleVideo'}),
    defineArrayMember({type: 'articleButton'}),
    defineArrayMember({type: 'articleGallery'}),
  ],
})
