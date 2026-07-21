import {defineQuery} from 'next-sanity'

const seoProjection = /* groq */ `seo{
  title,
  description,
  image{..., asset->{_id, url, metadata{lqip, dimensions}}}
}`

const imageProjection = /* groq */ `{
  ...,
  asset->{_id, url, metadata{lqip, dimensions{width, height, aspectRatio}}}
}`

export const HOME_PAGE_QUERY = defineQuery(/* groq */ `
  *[_id == "homePage"][0]{
    _updatedAt,
    heroSlides[]{_key, eyebrow, title, description, tone, image${imageProjection}},
    heroPhoneLabel,
    heroWhatsappLabel,
    highlights[]{_key, title, description, icon},
    supportSection{eyebrow, title, description},
    supportPrimaryAction{label, href, style},
    supportSecondaryAction{label, href, style},
    supportSignals[]{_key, title, description, icon},
    servicesSection{eyebrow, title, description},
    servicesButtonLabel,
    featuredServices[]->{_id, title, shortTitle, "slug": slug.current, summary, description, details[], focusAreas[], focusAreasTitle, contactButtonLabel, icon, tone, order, image${imageProjection}},
    firstStepsSection{eyebrow, title, description},
    firstSteps[]{_key, title, description, icon},
    whyUsSection{eyebrow, title, description},
    founderEyebrow,
    reasons[]{_key, title, description, icon},
    teamSection{eyebrow, title, description},
    teamButtonLabel,
    featuredTeam[]->{_id, name, title, bio, specialties[], order, homeFeatured, photo${imageProjection}, group->{_id, title, "slug": slug.current, layout}},
    gallerySection{eyebrow, title, description},
    galleryButtonLabel,
    blogSection{eyebrow, title, description},
    blogButtonLabel,
    faqSection{eyebrow, title, description},
    faqs[]{_key, question, answer},
    ${seoProjection}
  }
`)

export const ABOUT_PAGE_QUERY = defineQuery(/* groq */ `
  *[_id == "aboutPage"][0]{
    _updatedAt,
    introEyebrow,
    introTitle,
    introDescription,
    purposes[]{_key, title, description},
    approach{eyebrow, statement, title, description, points[], image${imageProjection}},
    founderEyebrow,
    founderDescription,
    founderImageLabel,
    valuesSection{eyebrow, title, description},
    values[]{_key, title, description, icon},
    facilitySection{eyebrow, title, description},
    facilityVisuals[]{_key, label, image${imageProjection}},
    emptyVisualsMessage,
    ${seoProjection}
  }
`)

export const SERVICES_PAGE_QUERY = defineQuery(/* groq */ `
  *[_id == "servicesPage"][0]{
    _updatedAt,
    introEyebrow,
    introTitle,
    introDescription,
    emptyMessage,
    ${seoProjection}
  }
`)

export const SERVICES_QUERY = defineQuery(/* groq */ `
  *[_type == "service" && status != "archived" && isActive != false && defined(slug.current)]
  | order(order asc, title asc){
    _id,
    _updatedAt,
    title,
    shortTitle,
    "slug": slug.current,
    summary,
    description,
    details[],
    focusAreas[],
    focusAreasTitle,
    contactButtonLabel,
    icon,
    tone,
    "order": coalesce(order, 0),
    image${imageProjection},
    ${seoProjection}
  }
`)

export const SERVICE_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "service" && slug.current == $slug && status != "archived" && isActive != false][0]{
    _id,
    _updatedAt,
    title,
    shortTitle,
    "slug": slug.current,
    summary,
    description,
    details[],
    focusAreas[],
    focusAreasTitle,
    contactButtonLabel,
    icon,
    tone,
    "order": coalesce(order, 0),
    image${imageProjection},
    ${seoProjection}
  }
`)

export const TEAM_PAGE_QUERY = defineQuery(/* groq */ `
  *[_id == "teamPage"][0]{
    _updatedAt,
    introEyebrow,
    introTitle,
    introDescription,
    emptyMessage,
    ${seoProjection}
  }
`)

export const TEAM_GROUPS_QUERY = defineQuery(/* groq */ `
  *[_type == "teamGroup" && status != "archived" && defined(slug.current)]
  | order(order asc, title asc){
    _id,
    title,
    "slug": slug.current,
    description,
    layout,
    "order": coalesce(order, 0)
  }
`)

export const TEAM_MEMBERS_QUERY = defineQuery(/* groq */ `
  *[_type == "teamMember" && status != "hidden" && isActive != false && defined(group._ref)]
  | order(order asc, name asc){
    _id,
    name,
    title,
    bio,
    specialties[],
    "order": coalesce(order, 0),
    homeFeatured,
    photo${imageProjection},
    group->{_id, title, "slug": slug.current, description, layout, order, status}
  }
`)

export const FEATURED_TEAM_MEMBERS_QUERY = defineQuery(/* groq */ `
  *[_type == "teamMember" && status != "hidden" && isActive != false && homeFeatured == true && defined(group._ref)]
  | order(order asc, name asc)[0...6]{
    _id,
    name,
    title,
    bio,
    specialties[],
    "order": coalesce(order, 0),
    homeFeatured,
    photo${imageProjection},
    group->{_id, title, "slug": slug.current, layout}
  }
`)

export const MARKETING_SITEMAP_QUERY = defineQuery(/* groq */ `{
  "pages": *[_id in ["homePage", "aboutPage", "servicesPage", "teamPage"]]{_id, _updatedAt},
  "services": *[_type == "service" && status != "archived" && isActive != false && defined(slug.current)]{"slug": slug.current, _updatedAt}
}`)
