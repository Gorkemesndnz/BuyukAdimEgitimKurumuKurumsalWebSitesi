import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'Hakkımızda Sayfası',
  type: 'document',
  icon: InfoOutlineIcon,
  groups: [
    {name: 'intro', title: 'Sayfa Üstü', default: true},
    {name: 'approach', title: 'Yaklaşım'},
    {name: 'founder', title: 'Kurucu'},
    {name: 'values', title: 'Değerler'},
    {name: 'facility', title: 'Merkez'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'introEyebrow', title: 'Üst Etiket', type: 'string', group: 'intro', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'introTitle', title: 'Sayfa Başlığı', type: 'string', group: 'intro', validation: (Rule) => Rule.required().max(120)}),
    defineField({name: 'introDescription', title: 'Sayfa Açıklaması', type: 'text', rows: 4, group: 'intro', validation: (Rule) => Rule.required().max(500)}),
    defineField({
      name: 'purposes', title: 'Misyon ve Vizyon Kartları', type: 'array', group: 'intro', description: 'Sayfa başlığının yanında gösterilen kurumsal amaç kartları.',
      of: [defineArrayMember({name: 'purpose', title: 'Amaç Kartı', type: 'object', fields: [
        defineField({name: 'title', title: 'Başlık', type: 'string', validation: (Rule) => Rule.required().max(80)}),
        defineField({name: 'description', title: 'Açıklama', type: 'text', rows: 4, validation: (Rule) => Rule.required().max(500)}),
      ], preview: {select: {title: 'title', subtitle: 'description'}}})], validation: (Rule) => Rule.required().min(1).max(4),
    }),
    defineField({
      name: 'approach', title: 'Yaklaşım Bölümü', type: 'object', group: 'approach',
      fields: [
        defineField({name: 'eyebrow', title: 'Üst Etiket', type: 'string', validation: (Rule) => Rule.required().max(50)}),
        defineField({name: 'statement', title: 'Görsel Üzerindeki Mesaj', type: 'text', rows: 3, validation: (Rule) => Rule.required().max(240)}),
        defineField({name: 'title', title: 'Başlık', type: 'string', validation: (Rule) => Rule.required().max(120)}),
        defineField({name: 'description', title: 'Açıklama', type: 'text', rows: 4, validation: (Rule) => Rule.required().max(600)}),
        defineField({name: 'points', title: 'Bilgi Notları', type: 'array', of: [defineArrayMember({type: 'text', rows: 3})], validation: (Rule) => Rule.max(6)}),
        defineField({name: 'image', title: 'Yaklaşım Görseli', type: 'image', options: {hotspot: true}, fields: [defineField({name: 'alt', title: 'Alternatif Metin', type: 'string', validation: (Rule) => Rule.custom((value, context) => context.parent && !value ? 'Görsel eklediyseniz alternatif metin de yazın.' : true)})]}),
      ],
    }),
    defineField({name: 'founderEyebrow', title: 'Üst Etiket', type: 'string', group: 'founder', description: 'Kurucu adı, unvanı ve mesajı genel site ayarlarından alınır.', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'founderDescription', title: 'Kurucu Bölümü Açıklaması', type: 'text', rows: 4, group: 'founder', validation: (Rule) => Rule.max(600)}),
    defineField({name: 'founderImageLabel', title: 'Fotoğraf Yoksa Görünecek Etiket', type: 'string', group: 'founder', validation: (Rule) => Rule.max(80)}),

    defineField({name: 'valuesSection', title: 'Bölüm Başlığı', type: 'sectionCopy', group: 'values'}),
    defineField({name: 'values', title: 'Değer Kartları', type: 'array', group: 'values', of: [defineArrayMember({type: 'featureItem'})], validation: (Rule) => Rule.max(8)}),

    defineField({name: 'facilitySection', title: 'Bölüm Başlığı', type: 'sectionCopy', group: 'facility'}),
    defineField({
      name: 'facilityVisuals', title: 'Merkez Görselleri', type: 'array', group: 'facility', description: 'İlk görsel büyük, diğerleri daha küçük gösterilir. Görselleri sürükleyerek sıralayabilirsiniz.',
      of: [defineArrayMember({name: 'facilityVisual', title: 'Merkez Görseli', type: 'object', fields: [
        defineField({name: 'label', title: 'Kısa Etiket', type: 'string', validation: (Rule) => Rule.required().max(80)}),
        defineField({
          name: 'image',
          title: 'Görsel',
          type: 'image',
          options: {hotspot: true},
          fields: [defineField({name: 'alt', title: 'Alternatif Metin', type: 'string', validation: (Rule) => Rule.required()})],
        }),
      ], preview: {select: {title: 'label', media: 'image'}}})], validation: (Rule) => Rule.max(8),
    }),
    defineField({name: 'emptyVisualsMessage', title: 'Görsel Yok Mesajı', type: 'string', group: 'facility', description: 'Henüz merkez görseli eklenmediyse editöre ve ziyaretçiye gösterilecek kısa mesaj.', validation: (Rule) => Rule.max(160)}),
    defineField({name: 'seo', title: 'SEO Ayarları', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Hakkımızda Sayfası'})},
})
