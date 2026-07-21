import {defineQuery} from 'next-sanity'

export const SITE_SETTINGS_QUERY = defineQuery(/* groq */ `
  *[_id == "siteSettings"][0]{
    name,
    legalName,
    description,
    siteUrl,
    themePreset,
    primaryLogo{..., asset->{_id, url, metadata{lqip, dimensions}}},
    inverseLogo{..., asset->{_id, url, metadata{lqip, dimensions}}},
    brandIcon{..., asset->{_id, url, metadata{lqip, dimensions}}},
    globalCta{title, phoneLabel, callbackLabel, whatsappLabel},
    contactChannels[]{
      _key,
      type,
      label,
      value,
      displayText,
      whatsappMessage,
      customUrl,
      isPrimary,
      status
    },
    location{name, address, mapQuery, latitude, longitude},
    workingHours,
    founderName,
    founderTitle,
    founderQuote,
    founderPhoto{..., asset->{_id, url, metadata{lqip, dimensions}}},
    seo{title, description, image{..., asset->{_id, url, metadata{lqip, dimensions}}}},
    phone,
    whatsapp,
    email,
    address,
    mapsUrl,
    mapsEmbedUrl,
    instagramUrl,
    instagramUsername
  }
`)
