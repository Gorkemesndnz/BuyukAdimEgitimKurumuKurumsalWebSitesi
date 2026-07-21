import type {SchemaTypeDefinition} from 'sanity'

import {galleryItemType} from './documents/gallery-item'
import {galleryAlbumType} from './documents/gallery-album'
import {galleryPageType} from './documents/gallery-page'
import {blogPageType} from './documents/blog-page'
import {contactPageType} from './documents/contact-page'
import {aboutPageType} from './documents/about-page'
import {homePageType} from './documents/home-page'
import {postType} from './documents/post'
import {postCategoryType} from './documents/post-category'
import {serviceType} from './documents/service'
import {servicesPageType} from './documents/services-page'
import {siteSettingsType} from './documents/site-settings'
import {navigationSettingsType} from './documents/navigation-settings'
import {footerSettingsType} from './documents/footer-settings'
import {teamMemberType} from './documents/team-member'
import {teamGroupType} from './documents/team-group'
import {teamPageType} from './documents/team-page'
import {blockContentType} from './objects/block-content'
import {articleButtonType} from './objects/article-button'
import {articleCalloutType} from './objects/article-callout'
import {articleGalleryType} from './objects/article-gallery'
import {articleImageType} from './objects/article-image'
import {articleQuoteType} from './objects/article-quote'
import {articleStepsType} from './objects/article-steps'
import {articleVideoType} from './objects/article-video'
import {callToActionType} from './objects/call-to-action'
import {faqItemType} from './objects/faq-item'
import {featureItemType} from './objects/feature-item'
import {heroSlideType} from './objects/hero-slide'
import {sectionCopyType} from './objects/section-copy'
import {seoType} from './objects/seo'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    articleImageType,
    articleStepsType,
    articleCalloutType,
    articleQuoteType,
    articleVideoType,
    articleButtonType,
    articleGalleryType,
    callToActionType,
    seoType,
    blockContentType,
    heroSlideType,
    featureItemType,
    faqItemType,
    sectionCopyType,
    siteSettingsType,
    navigationSettingsType,
    footerSettingsType,
    blogPageType,
    galleryPageType,
    contactPageType,
    homePageType,
    aboutPageType,
    servicesPageType,
    teamPageType,
    serviceType,
    teamGroupType,
    teamMemberType,
    postType,
    postCategoryType,
    galleryAlbumType,
    galleryItemType,
  ],
}
