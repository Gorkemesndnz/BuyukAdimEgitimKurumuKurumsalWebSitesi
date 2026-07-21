import {defineQuery} from 'next-sanity'

export const SITE_SHELL_QUERY = defineQuery(/* groq */ `
  {
    "site": *[_id == "siteSettings"][0]{
      name,
      legalName,
      description,
      siteUrl,
      themePreset,
      primaryLogo{..., asset->{_id, url, metadata{lqip, dimensions}}},
      inverseLogo{..., asset->{_id, url, metadata{lqip, dimensions}}},
      brandIcon{..., asset->{_id, url, metadata{lqip, dimensions}}},
      globalCta{title, phoneLabel, callbackLabel, whatsappLabel},
      contactChannels[]{_key, type, label, value, displayText, whatsappMessage, customUrl, isPrimary, status},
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
    },
    "navigation": *[_id == "navigationSettings"][0]{
      items[]{_key, label, linkType, internalPage, externalUrl, openInNewTab, placements, status},
      headerShortcuts[]{_key, type, label, status},
      mobileQuickActions[]{_key, type, label, status}
    },
    "footer": *[_id == "footerSettings"][0]{
      description,
      quickLinksHeading,
      socialHeading,
      contactHeading,
      contactItems,
      copyrightSuffix,
      cookiePreferencesLabel,
      backToTopLabel
    }
  }
`)
