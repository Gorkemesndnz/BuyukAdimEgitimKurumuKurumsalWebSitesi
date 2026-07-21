import {createHash} from 'node:crypto'
import {createReadStream, existsSync, readFileSync} from 'node:fs'
import {basename, resolve} from 'node:path'
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2026-07-21'})
const commit = process.argv.includes('--commit')

function argument(name: string) {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : undefined
}

async function main() {
  const input = argument('--file') || process.env.BRAND_LOGO_PATH
  if (!input) throw new Error('Logo dosyası için --file <yol> veya BRAND_LOGO_PATH gerekli.')
  const filePath = resolve(input)
  if (!existsSync(filePath)) throw new Error(`Logo dosyası bulunamadı: ${filePath}`)

  console.log(JSON.stringify({mode: commit ? 'commit' : 'dry-run', file: basename(filePath), target: 'siteSettings'}, null, 2))
  if (!commit) {
    console.log('Dry-run tamamlandı; asset yüklenmedi ve siteSettings değiştirilmedi.')
    return
  }

  const sha1hash = createHash('sha1').update(readFileSync(filePath)).digest('hex')
  const existingAsset = await client.fetch<{_id: string; originalFilename?: string} | null>(
    `*[_type == "sanity.imageAsset" && sha1hash == $sha1hash][0]{_id, originalFilename}`,
    {sha1hash},
  )
  const asset = existingAsset || await client.assets.upload('image', createReadStream(filePath), {
    filename: 'buyuk-adim-kurum-logosu.jpeg',
    title: 'Özel Büyük Adım Kurum Logosu',
  })
  const image = {
    _type: 'image',
    asset: {_type: 'reference', _ref: asset._id},
    alt: 'Özel Büyük Adım Özel Eğitim ve Rehabilitasyon Merkezi logosu',
  }
  await client.patch('siteSettings').set({
    primaryLogo: image,
    inverseLogo: image,
    brandIcon: image,
  }).commit()

  console.log(JSON.stringify({assetId: asset._id, originalFilename: asset.originalFilename, reusedAsset: Boolean(existingAsset), primaryLogo: true, inverseLogo: true, brandIcon: true}, null, 2))
  console.log('Kurum logosu Sanity’ye yüklendi ve marka alanlarına bağlandı.')
}

main().catch((error) => {console.error(error); process.exitCode = 1})
