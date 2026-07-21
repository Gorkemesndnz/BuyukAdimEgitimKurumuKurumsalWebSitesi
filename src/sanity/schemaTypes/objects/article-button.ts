import {LinkIcon} from '@sanity/icons/Link'
import {defineField, defineType} from 'sanity'
import {isSafeContentLink} from '../../../lib/safe-url'

export const articleButtonType = defineType({
  name: 'articleButton',
  title: 'Yönlendirme Butonu',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({name: 'label', title: 'Buton Yazısı', type: 'string', validation: (Rule) => Rule.required().max(50)}),
    defineField({name: 'href', title: 'Bağlantı', type: 'string', description: 'Örnek: /iletisim veya https://...', validation: (Rule) => Rule.required().custom((value) => isSafeContentLink(value) || 'Yalnızca / ile başlayan site içi adresler veya güvenli https:// adresleri kullanılabilir.')}),
    defineField({name: 'description', title: 'Buton Üstü Açıklama', type: 'text', rows: 2, validation: (Rule) => Rule.max(240)}),
  ],
  preview: {select: {title: 'label', subtitle: 'href'}},
})
