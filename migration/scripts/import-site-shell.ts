import {getCliClient} from 'sanity/cli'

const commit = process.argv.includes('--commit')
const client = getCliClient({apiVersion: '2026-07-21'})

const navigationSettings = {
  _id: 'navigationSettings',
  _type: 'navigationSettings',
  items: [
    {_key: 'about', _type: 'navigationItem', label: 'Hakkımızda', linkType: 'internal', internalPage: 'about', placements: ['header', 'footerPrimary'], status: 'active'},
    {_key: 'services', _type: 'navigationItem', label: 'Hizmetler', linkType: 'internal', internalPage: 'services', placements: ['header', 'footerPrimary'], status: 'active'},
    {_key: 'team', _type: 'navigationItem', label: 'Kadromuz', linkType: 'internal', internalPage: 'team', placements: ['header', 'footerPrimary'], status: 'active'},
    {_key: 'blog', _type: 'navigationItem', label: 'Blog', linkType: 'internal', internalPage: 'blog', placements: ['header', 'footerPrimary'], status: 'active'},
    {_key: 'gallery', _type: 'navigationItem', label: 'Galeri', linkType: 'internal', internalPage: 'gallery', placements: ['header', 'footerPrimary'], status: 'active'},
    {_key: 'contact', _type: 'navigationItem', label: 'İletişim', linkType: 'internal', internalPage: 'contact', placements: ['header', 'footerPrimary'], status: 'active'},
    {_key: 'privacy', _type: 'navigationItem', label: 'KVKK Aydınlatma Metni', linkType: 'internal', internalPage: 'privacy', placements: ['footerLegal'], status: 'active'},
    {_key: 'cookies', _type: 'navigationItem', label: 'Çerez Politikası', linkType: 'internal', internalPage: 'cookies', placements: ['footerLegal'], status: 'active'},
  ],
  headerShortcuts: [
    {_key: 'whatsapp', _type: 'headerShortcut', type: 'whatsapp', label: 'WhatsApp üzerinden iletişim', status: 'active'},
    {_key: 'instagram', _type: 'headerShortcut', type: 'instagram', label: 'Instagram', status: 'active'},
    {_key: 'contact', _type: 'headerShortcut', type: 'contact', label: 'İletişim sayfası', status: 'active'},
  ],
  mobileQuickActions: [
    {_key: 'phone', _type: 'mobileQuickAction', type: 'phone', label: 'Ara', status: 'active'},
    {_key: 'whatsapp', _type: 'mobileQuickAction', type: 'whatsapp', label: 'WhatsApp', status: 'active'},
    {_key: 'directions', _type: 'mobileQuickAction', type: 'directions', label: 'Yol Tarifi', status: 'active'},
  ],
}

const footerSettings = {
  _id: 'footerSettings',
  _type: 'footerSettings',
  description: 'Her bireyin gelişim yolculuğunda ailelerle birlikte; sevgi, sabır ve uzmanlıkla ilerliyoruz.',
  quickLinksHeading: 'Hızlı erişim',
  socialHeading: 'Sosyal medya hesaplarımız',
  contactHeading: 'İletişim',
  contactItems: ['phone', 'email', 'instagram', 'address'],
  copyrightSuffix: 'Tüm hakları saklıdır.',
  cookiePreferencesLabel: 'Çerez Tercihleri',
  backToTopLabel: 'Sayfanın başına dön',
}

async function upsertSingleton(document: Record<string, unknown> & {_id: string; _type: string}) {
  if (!commit) {
    const existing = await client.fetch<{_id: string; _type: string} | null>('*[_id == $id][0]{_id, _type}', {id: document._id})
    console.log(`${document._id}: ${existing ? 'mevcut belge eksik alanları korunarak tamamlanacak' : 'yeni singleton oluşturulacak'}`)
    return
  }
  await client.createIfNotExists({_id: document._id, _type: document._type})
  const values = Object.fromEntries(Object.entries(document).filter(([key]) => !['_id', '_type'].includes(key)))
  await client.patch(document._id).setIfMissing(values).commit()
}

async function main() {
  console.log(commit ? 'COMMIT: Site kabuğu ayarları production veri kümesine yazılacak.' : 'DRY RUN: Site kabuğu ayarları yalnızca karşılaştırılacak.')
  await upsertSingleton(navigationSettings)
  await upsertSingleton(footerSettings)
  if (commit) await client.patch('siteSettings').setIfMissing({themePreset: 'ocean'}).commit()
  else {
    const themePreset = await client.fetch<string | null>('*[_id == "siteSettings"][0].themePreset')
    console.log(`siteSettings.themePreset: ${themePreset || 'ocean olarak eklenecek'}`)
  }
  console.log(JSON.stringify({theme: 'ocean', navigationItems: navigationSettings.items.length, headerShortcuts: navigationSettings.headerShortcuts.length, mobileQuickActions: navigationSettings.mobileQuickActions.length, footerContactItems: footerSettings.contactItems.length}, null, 2))
  console.log(commit ? 'Site kabuğu aktarımı tamamlandı.' : 'Dry-run tamamlandı; hiçbir belge değiştirilmedi.')
}

main().catch((error) => {console.error(error); process.exitCode = 1})
