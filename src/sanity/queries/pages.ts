import {defineQuery} from 'next-sanity'

export const BLOG_PAGE_QUERY = defineQuery(/* groq */ `
  *[_id == "blogPage"][0]{
    introEyebrow,
    introTitle,
    introDescription,
    allPostsLabel,
    emptyMessage,
    relatedEyebrow,
    relatedTitle,
    sidebarTipLabel,
    sidebarTip,
    seo{title, description, image{..., asset->{_id, url, metadata{lqip, dimensions}}}}
  }
`)

export const GALLERY_PAGE_QUERY = defineQuery(/* groq */ `
  *[_id == "galleryPage"][0]{
    introEyebrow,
    introTitle,
    introDescription,
    emptyMessage,
    seo{title, description, image{..., asset->{_id, url, metadata{lqip, dimensions}}}}
  }
`)

export const CONTACT_PAGE_QUERY = defineQuery(/* groq */ `
  *[_id == "contactPage"][0]{
    introEyebrow,
    introTitle,
    introDescription,
    channelsHeading,
    locationHeading,
    formEyebrow,
    formTitle,
    formDescription,
    callTimeOptions[],
    topicOptions[],
    successMessage,
    errorMessage,
    disabledMessage,
    emailSubject,
    seo{title, description, image{..., asset->{_id, url, metadata{lqip, dimensions}}}}
  }
`)
