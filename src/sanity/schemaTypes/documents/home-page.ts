import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

const actionLabel = (name: string, title: string, description: string) => defineField({
  name,
  title,
  type: 'string',
  description,
  validation: (Rule) => Rule.max(40),
})

export const homePageType = defineType({
  name: 'homePage',
  title: 'Ana Sayfa',
  type: 'document',
  icon: HomeIcon,
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'highlights', title: 'Öne Çıkanlar'},
    {name: 'support', title: 'Destek İşaretleri'},
    {name: 'services', title: 'Hizmetler'},
    {name: 'steps', title: 'İlk Adımlar'},
    {name: 'reasons', title: 'Neden Biz?'},
    {name: 'team', title: 'Kadro'},
    {name: 'discovery', title: 'Galeri ve Blog'},
    {name: 'faq', title: 'Sık Sorulanlar'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'heroSlides', title: 'Hero Slaytları', type: 'array', group: 'hero', description: 'Slaytları sürükleyerek sıralayabilirsiniz. En fazla 5 slayt kullanın.', of: [defineArrayMember({type: 'heroSlide'})], validation: (Rule) => Rule.required().min(1).max(5)}),
    actionLabel('heroPhoneLabel', 'Telefon Butonu Yazısı', 'Telefon bağlantısı site ayarlarındaki ana telefon kanalından otomatik gelir.'),
    actionLabel('heroWhatsappLabel', 'WhatsApp Butonu Yazısı', 'WhatsApp bağlantısı site ayarlarındaki ana WhatsApp kanalından otomatik gelir.'),

    defineField({name: 'highlights', title: 'Kısa Bilgi Kartları', type: 'array', group: 'highlights', description: 'Hero bölümünün hemen altında görünen kısa kartlar.', of: [defineArrayMember({type: 'featureItem'})], validation: (Rule) => Rule.max(6)}),

    defineField({name: 'supportSection', title: 'Bölüm Başlığı', type: 'sectionCopy', group: 'support'}),
    defineField({name: 'supportPrimaryAction', title: 'Ana Buton', type: 'callToAction', group: 'support'}),
    defineField({name: 'supportSecondaryAction', title: 'İkincil Buton', type: 'callToAction', group: 'support'}),
    defineField({name: 'supportSignals', title: 'Gözlem Kartları', type: 'array', group: 'support', description: 'Ailelerin hangi durumlarda bilgi alabileceğini anlatan kartlar.', of: [defineArrayMember({type: 'featureItem'})], validation: (Rule) => Rule.max(6)}),

    defineField({name: 'servicesSection', title: 'Hizmetler Bölümü Başlığı', type: 'sectionCopy', group: 'services'}),
    actionLabel('servicesButtonLabel', 'Tüm Hizmetler Butonu', 'Buton /hizmetler sayfasına gider.'),
    defineField({name: 'featuredServices', title: 'Öne Çıkan Hizmetler', type: 'array', group: 'services', description: 'Boş bırakılırsa aktif hizmetlerin tamamı gösterilir.', of: [defineArrayMember({type: 'reference', to: [{type: 'service'}]})], validation: (Rule) => Rule.unique().max(8)}),

    defineField({name: 'firstStepsSection', title: 'Bölüm Başlığı', type: 'sectionCopy', group: 'steps'}),
    defineField({
      name: 'firstSteps', title: 'Adımlar', type: 'array', group: 'steps', description: 'Ziyaretçinin ilk iletişimden destek planına kadar izleyeceği adımlar.',
      of: [defineArrayMember({
        name: 'firstStep', title: 'Adım', type: 'object',
        fields: [
          defineField({name: 'title', title: 'Başlık', type: 'string', validation: (Rule) => Rule.required().max(100)}),
          defineField({name: 'description', title: 'Açıklama', type: 'text', rows: 4, validation: (Rule) => Rule.required().max(600)}),
          defineField({name: 'icon', title: 'Simge', type: 'string', options: {list: [{title: 'Mesaj', value: 'message'}, {title: 'İnsanlar', value: 'users'}, {title: 'Belge/Yol', value: 'route'}, {title: 'Kalp', value: 'heart'}]}, validation: (Rule) => Rule.required()}),
        ],
        preview: {select: {title: 'title', subtitle: 'description'}},
      })],
      validation: (Rule) => Rule.required().min(1).max(8),
    }),

    defineField({name: 'whyUsSection', title: 'Bölüm Başlığı', type: 'sectionCopy', group: 'reasons'}),
    defineField({name: 'founderEyebrow', title: 'Kurucu Mesajı Üst Etiketi', type: 'string', group: 'reasons', description: 'Kurucunun adı, unvanı ve mesajı genel site ayarlarından gelir.', validation: (Rule) => Rule.max(50)}),
    defineField({name: 'reasons', title: 'Neden Biz Kartları', type: 'array', group: 'reasons', of: [defineArrayMember({type: 'featureItem'})], validation: (Rule) => Rule.max(8)}),

    defineField({name: 'teamSection', title: 'Kadro Bölümü Başlığı', type: 'sectionCopy', group: 'team'}),
    actionLabel('teamButtonLabel', 'Tüm Kadromuz Butonu', 'Buton /kadromuz sayfasına gider.'),
    defineField({name: 'featuredTeam', title: 'Ana Sayfada Gösterilecek Ekip Üyeleri', type: 'array', group: 'team', description: 'Boş bırakılırsa “Ana sayfada öne çıkar” seçili aktif kişiler gösterilir.', of: [defineArrayMember({type: 'reference', to: [{type: 'teamMember'}]})], validation: (Rule) => Rule.unique().max(6)}),

    defineField({name: 'gallerySection', title: 'Galeri Bölümü Başlığı', type: 'sectionCopy', group: 'discovery'}),
    actionLabel('galleryButtonLabel', 'Galeri Butonu', 'Buton /galeri sayfasına gider.'),
    defineField({name: 'blogSection', title: 'Blog Bölümü Başlığı', type: 'sectionCopy', group: 'discovery'}),
    actionLabel('blogButtonLabel', 'Blog Butonu', 'Buton /blog sayfasına gider.'),

    defineField({name: 'faqSection', title: 'Sık Sorulanlar Bölümü Başlığı', type: 'sectionCopy', group: 'faq'}),
    defineField({name: 'faqs', title: 'Sorular ve Cevaplar', type: 'array', group: 'faq', description: 'Sıralamayı sürükleyerek değiştirebilirsiniz.', of: [defineArrayMember({type: 'faqItem'})], validation: (Rule) => Rule.max(12)}),

    defineField({name: 'contactSection', title: 'Eski İletişim Bölümü', type: 'sectionCopy', deprecated: {reason: 'Site genelindeki iletişim çağrısı site ayarlarından yönetiliyor.'}, readOnly: true, hidden: ({value}) => value === undefined}),
    defineField({name: 'seo', title: 'Ana Sayfa SEO Ayarları', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Ana Sayfa İçeriği'})},
})
