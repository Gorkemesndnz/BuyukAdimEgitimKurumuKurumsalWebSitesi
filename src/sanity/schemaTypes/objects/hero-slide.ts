import {defineArrayMember, defineField, defineType} from 'sanity'

export const heroSlideType = defineType({
  name: 'heroSlide',
  title: 'Hero Slaytı',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Üst Etiket', type: 'string', description: 'İsteğe bağlı kısa vurgu metni.', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'title', title: 'Başlık', type: 'string', description: 'Slaytta büyük gösterilen ana mesaj.', validation: (Rule) => Rule.required().max(100)}),
    defineField({name: 'description', title: 'Açıklama', type: 'text', rows: 3, description: 'Başlığın altında görünen kısa açıklama.', validation: (Rule) => Rule.required().max(260)}),
    defineField({
      name: 'tone',
      title: 'Renk Teması',
      type: 'string',
      description: 'Slaytın arka plan renk ailesini belirler.',
      initialValue: 'aqua',
      options: {layout: 'radio', list: [{title: 'Turkuaz', value: 'aqua'}, {title: 'Yeşil', value: 'mint'}, {title: 'Mavi', value: 'sky'}]},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Görsel',
      type: 'image',
      options: {hotspot: true},
      description: 'Boş bırakılırsa marka illüstrasyonu gösterilir.',
      fields: [defineField({name: 'alt', title: 'Alternatif Metin', type: 'string', description: 'Görseli göremeyen ziyaretçiler için kısa ve açıklayıcı metin.', validation: (Rule) => Rule.custom((value, context) => context.parent && !value ? 'Görsel eklediyseniz alternatif metin de yazın.' : true)})],
    }),
    defineField({name: 'actions', title: 'Eski Slayt Butonları', type: 'array', of: [defineArrayMember({type: 'callToAction'})], deprecated: {reason: 'Hero butonları iletişim kanallarından otomatik oluşturuluyor.'}, readOnly: true, hidden: ({value}) => value === undefined, validation: (Rule) => Rule.max(2)}),
  ],
  preview: {select: {title: 'title', subtitle: 'eyebrow', media: 'image'}},
})
