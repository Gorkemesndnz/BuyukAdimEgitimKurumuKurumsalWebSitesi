import type {Metadata} from 'next'
import {CallbackForm} from '@/components/blocks/callback-form'
import {PageIntro} from '@/components/blocks/page-intro'
import {ConsentEmbed} from '@/components/privacy/consent-embed'
import {ButtonLink} from '@/components/ui/button-link'
import {Icon} from '@/components/ui/icon'
import {createPageMetadata} from '@/lib/metadata'
import {isContactFormConfigured} from '@/lib/security/contact-security'
import {getContactPageContent} from '@/sanity/lib/page-content'
import {getSiteSettings, type ContactChannelType} from '@/sanity/lib/settings'

const channelIcons: Record<ContactChannelType, 'phone' | 'whatsapp' | 'mail' | 'instagram' | 'arrow'> = {
  phone: 'phone',
  whatsapp: 'whatsapp',
  email: 'mail',
  instagram: 'instagram',
  custom: 'arrow',
}

export async function generateMetadata(): Promise<Metadata> {
  const [page, site] = await Promise.all([getContactPageContent(), getSiteSettings()])
  return createPageMetadata({
    title: page.seo?.title || 'İletişim',
    description: page.seo?.description || page.introDescription,
    path: '/iletisim',
    site,
  })
}

export default async function ContactPage() {
  const [page, settings] = await Promise.all([getContactPageContent(), getSiteSettings()])
  const isFormEnabled = isContactFormConfigured()
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''
  const contactItems = [
    ...settings.channels.map((channel) => ({
      key: channel.key,
      icon: channelIcons[channel.type],
      title: channel.label,
      text: channel.displayText,
      href: channel.href,
    })),
    {key: 'location', icon: 'map' as const, title: 'Adres', text: settings.address, href: settings.mapsHref},
    {key: 'working-hours', icon: 'clock' as const, title: 'Çalışma saatleri', text: settings.workingHours, href: undefined},
  ]

  return (
    <>
      <PageIntro eyebrow={page.introEyebrow} title={page.introTitle} description={page.introDescription} />

      <section className="container-page section-space grid grid-cols-1 gap-10 lg:grid-cols-[minmax(18rem,.72fr)_minmax(0,1.28fr)] lg:items-start lg:gap-14">
        <aside aria-labelledby="contact-options-heading" className="min-w-0">
          <h2 id="contact-options-heading" className="eyebrow">{page.channelsHeading}</h2>

          <div className="mt-5 divide-y divide-line border-y border-line">
            {contactItems.map((item) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky text-brand">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-extrabold uppercase tracking-[.11em] text-brand">{item.title}</span>
                    <span className="mt-1 block break-words text-sm font-bold leading-6 text-ink">{item.text}</span>
                  </span>
                  {item.href ? <Icon name="arrow" className="ml-auto mt-3 h-4 w-4 shrink-0 text-brand" /> : null}
                </>
              )

              return item.href ? (
                <a
                  key={item.key}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="focus-ring flex min-w-0 gap-4 py-5 transition-colors hover:text-brand"
                >
                  {content}
                </a>
              ) : <div key={item.key} className="flex min-w-0 gap-4 py-5">{content}</div>
            })}
          </div>
        </aside>

        <CallbackForm kvkkNoticeUrl="/kvkk-aydinlatma-metni" enabled={isFormEnabled} content={page} workingHours={settings.workingHours} turnstileSiteKey={turnstileSiteKey} />

        <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-white p-2 lg:col-span-2">
          <div className="relative overflow-hidden rounded-xl">
            <ConsentEmbed kind="map" title={`${settings.locationName} kurum konumu`} src={settings.mapsEmbedHref} className="h-80 w-full sm:h-[26rem]" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-6">
            <div className="min-w-0">
              <span className="eyebrow">{page.locationHeading}</span>
              <p className="mt-2 text-lg font-extrabold text-ink">{settings.locationName}</p>
              <p className="mt-1 text-sm leading-6 text-ink-soft">{settings.address}</p>
            </div>
            <ButtonLink href={settings.mapsHref} target="_blank" variant="secondary" icon>Yol tarifi al</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
