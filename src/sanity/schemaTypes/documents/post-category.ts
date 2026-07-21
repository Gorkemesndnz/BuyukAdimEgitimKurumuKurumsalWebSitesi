import {TagIcon} from '@sanity/icons/Tag'
import {defineField, defineType} from 'sanity'

export const postCategoryType = defineType({
  name: 'postCategory',
  title: 'Blog Kategorisi',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Kategori Adı',
      type: 'string',
      description: 'Yazı kartlarında ve blog filtrelerinde ziyaretçiye gösterilecek ad.',
      validation: (Rule) => Rule.required().min(2).max(60),
    }),
    defineField({
      name: 'slug',
      title: 'Filtre Adresi',
      type: 'slug',
      description: 'Kategori adını değiştirseniz bile bağlantının bozulmaması için sabit kalmalıdır.',
      options: {source: 'title', maxLength: 80},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Editör Açıklaması',
      type: 'text',
      rows: 3,
      description: 'Bu kategorinin hangi tür yazılar için kullanılacağını kurum içindeki editörlere anlatın.',
      validation: (Rule) => Rule.max(240),
    }),
    defineField({
      name: 'order',
      title: 'Sıralama',
      type: 'number',
      description: 'Blog filtrelerinde küçük sayı önce görünür.',
      initialValue: 0,
      validation: (Rule) => Rule.required().integer().min(0),
    }),
    defineField({
      name: 'status',
      title: 'Kullanım Durumu',
      type: 'string',
      description: 'Arşivlenen kategori yeni yazılarda seçilemez; mevcut yazı bağlantıları korunur.',
      initialValue: 'active',
      options: {
        layout: 'radio',
        list: [
          {title: 'Aktif', value: 'active'},
          {title: 'Arşivlendi', value: 'archived'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'legacyKey',
      title: 'Eski Kategori Anahtarı',
      type: 'string',
      readOnly: true,
      hidden: ({value}) => !value,
      description: 'İlk veri aktarımında kullanılan teknik eşleştirme anahtarıdır.',
    }),
  ],
  orderings: [
    {title: 'Site Sırası', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
    {title: 'Ada Göre', name: 'titleAsc', by: [{field: 'title', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', status: 'status', description: 'description'},
    prepare: ({title, status, description}) => ({
      title,
      subtitle: status === 'archived' ? 'Arşivlendi' : description || 'Aktif kategori',
    }),
  },
})
