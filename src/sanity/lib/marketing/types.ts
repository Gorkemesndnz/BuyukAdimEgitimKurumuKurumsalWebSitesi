import type {IconName} from '@/data/services'

export type SectionContent = {eyebrow: string; title: string; description: string}
export type ActionContent = {label: string; href: string; style?: 'primary' | 'secondary'}
export type SeoContent = {title?: string; description?: string; imageUrl?: string}
export type FeatureContent = {key: string; title: string; description: string; icon: IconName}
export type HeroSlideContent = {
  key: string
  eyebrow?: string
  title: string
  description: string
  tone: 'aqua' | 'mint' | 'sky'
  image?: string
  imageAlt?: string
  blurDataUrl?: string
}
export type FirstStepContent = {key: string; title: string; description: string; icon: IconName; stepNumber: number}

export type ServiceSummary = {
  id: string
  slug: string
  title: string
  shortTitle: string
  summary: string
  description: string
  details: string[]
  focusAreas: string[]
  focusAreasTitle: string
  contactButtonLabel: string
  icon: IconName
  color: 'aqua' | 'sky' | 'mint' | 'navy'
  order: number
  image?: string
  imageAlt?: string
  blurDataUrl?: string
  updatedAt?: string
  seo?: SeoContent
}

export type TeamGroupSummary = {
  id: string
  slug: string
  title: string
  description?: string
  layout: 'standard' | 'featured'
  order: number
}

export type TeamMemberSummary = {
  id: string
  name: string
  initials: string
  title: string
  specialties: string[]
  bio: string
  groupId: string
  groupTitle: string
  groupSlug: string
  order: number
  image?: string
  imageAlt?: string
  homeFeatured: boolean
}

export type HomePageContent = {
  updatedAt?: string
  heroSlides: HeroSlideContent[]
  heroPhoneLabel: string
  heroWhatsappLabel: string
  highlights: FeatureContent[]
  supportSection: SectionContent
  supportPrimaryAction: ActionContent
  supportSecondaryAction: ActionContent
  supportSignals: FeatureContent[]
  servicesSection: SectionContent
  servicesButtonLabel: string
  services: ServiceSummary[]
  firstStepsSection: SectionContent
  firstSteps: FirstStepContent[]
  whyUsSection: SectionContent
  founderEyebrow: string
  reasons: FeatureContent[]
  teamSection: SectionContent
  teamButtonLabel: string
  team: TeamMemberSummary[]
  gallerySection: SectionContent
  galleryButtonLabel: string
  blogSection: SectionContent
  blogButtonLabel: string
  faqSection: SectionContent
  faqs: Array<{key: string; question: string; answer: string}>
  seo?: SeoContent
}

export type AboutPageContent = {
  updatedAt?: string
  introEyebrow?: string
  introTitle: string
  introDescription: string
  purposes: Array<{key: string; title: string; description: string}>
  approach: {
    eyebrow: string
    statement: string
    title: string
    description: string
    points: string[]
    image?: string
    imageAlt?: string
  }
  founderEyebrow: string
  founderDescription: string
  founderImageLabel: string
  valuesSection: SectionContent
  values: FeatureContent[]
  facilitySection: SectionContent
  facilityVisuals: Array<{key: string; label: string; src: string; alt: string}>
  emptyVisualsMessage: string
  seo?: SeoContent
}

export type ListingPageContent = {
  updatedAt?: string
  introEyebrow?: string
  introTitle: string
  introDescription: string
  emptyMessage: string
  seo?: SeoContent
}
