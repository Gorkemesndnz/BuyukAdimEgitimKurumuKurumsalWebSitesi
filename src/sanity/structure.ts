import {CogIcon} from '@sanity/icons/Cog'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HomeIcon} from '@sanity/icons/Home'
import {ImageIcon} from '@sanity/icons/Image'
import {ImagesIcon} from '@sanity/icons/Images'
import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {MenuIcon} from '@sanity/icons/Menu'
import {ProjectsIcon} from '@sanity/icons/Projects'
import {TagIcon} from '@sanity/icons/Tag'
import {UsersIcon} from '@sanity/icons/Users'
import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Büyük Adım Yönetim Paneli')
    .items([
      S.listItem()
        .title('Site Yönetimi')
        .icon(CogIcon)
        .child(S.list().title('Site Yönetimi').items([
          S.listItem().title('Genel, Marka ve İletişim').icon(CogIcon).child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Genel, Marka ve İletişim')),
          S.listItem().title('Menü ve Hızlı Erişim').icon(MenuIcon).child(S.document().schemaType('navigationSettings').documentId('navigationSettings').title('Menü ve Hızlı Erişim')),
          S.listItem().title('Footer').icon(DocumentTextIcon).child(S.document().schemaType('footerSettings').documentId('footerSettings').title('Footer Ayarları')),
        ])),
      S.divider(),
      S.listItem().title('Ana Sayfa').icon(HomeIcon).child(S.document().schemaType('homePage').documentId('homePage').title('Ana Sayfa İçeriği')),
      S.listItem().title('Hakkımızda').icon(InfoOutlineIcon).child(S.document().schemaType('aboutPage').documentId('aboutPage').title('Hakkımızda Sayfası')),
      S.listItem()
        .title('Hizmetler')
        .icon(ProjectsIcon)
        .child(S.list().title('Hizmet Yönetimi').items([
          S.listItem().title('Sayfa Ayarları').icon(CogIcon).child(S.document().schemaType('servicesPage').documentId('servicesPage').title('Hizmetler Sayfası')),
          S.documentTypeListItem('service').title('Hizmetler').icon(ProjectsIcon),
        ])),
      S.listItem()
        .title('Kadromuz')
        .icon(UsersIcon)
        .child(S.list().title('Kadro Yönetimi').items([
          S.listItem().title('Sayfa Ayarları').icon(CogIcon).child(S.document().schemaType('teamPage').documentId('teamPage').title('Kadromuz Sayfası')),
          S.documentTypeListItem('teamMember').title('Kadro Üyeleri').icon(UsersIcon),
          S.documentTypeListItem('teamGroup').title('Kadro Grupları').icon(TagIcon),
        ])),
      S.divider(),
      S.listItem()
        .title('Blog')
        .icon(DocumentTextIcon)
        .child(S.list().title('Blog Yönetimi').items([
          S.listItem().title('Sayfa Ayarları').icon(CogIcon).child(S.document().schemaType('blogPage').documentId('blogPage').title('Blog Sayfa Ayarları')),
          S.documentTypeListItem('post').title('Yazılar').icon(DocumentTextIcon),
          S.documentTypeListItem('postCategory').title('Kategoriler').icon(TagIcon),
        ])),
      S.listItem()
        .title('Galeri')
        .icon(ImagesIcon)
        .child(S.list().title('Galeri Yönetimi').items([
          S.listItem().title('Sayfa Ayarları').icon(CogIcon).child(S.document().schemaType('galleryPage').documentId('galleryPage').title('Galeri Sayfa Ayarları')),
          S.documentTypeListItem('galleryAlbum').title('Albümler').icon(ImagesIcon),
          S.documentTypeListItem('galleryItem').title('Görseller').icon(ImageIcon),
        ])),
      S.listItem()
        .title('İletişim')
        .icon(EnvelopeIcon)
        .child(S.list().title('İletişim Yönetimi').items([
          S.listItem().title('Sayfa Ayarları').icon(CogIcon).child(S.document().schemaType('contactPage').documentId('contactPage').title('İletişim Sayfa Ayarları')),
        ])),
    ])
