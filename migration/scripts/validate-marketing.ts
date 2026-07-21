import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2026-07-21'})

type Result = {
  homePage: number; aboutPage: number; servicesPage: number; teamPage: number
  services: number; servicesMissingSlug: string[]; serviceSlugs: string[]
  teamGroups: number; teamMembers: number; teamMembersMissingGroup: string[]
  heroSlides: number; highlights: number; supportSignals: number; firstSteps: number; reasons: number; faqs: number
  hasGlobalCta: boolean
}

async function main() {
  const result = await client.fetch<Result>(`{
    "homePage": count(*[_id == "homePage"]),
    "aboutPage": count(*[_id == "aboutPage"]),
    "servicesPage": count(*[_id == "servicesPage"]),
    "teamPage": count(*[_id == "teamPage"]),
    "services": count(*[_type == "service" && status == "active"]),
    "servicesMissingSlug": *[_type == "service" && status == "active" && !defined(slug.current)].title,
    "serviceSlugs": *[_type == "service" && status == "active"].slug.current,
    "teamGroups": count(*[_type == "teamGroup" && status == "active"]),
    "teamMembers": count(*[_type == "teamMember" && status == "active"]),
    "teamMembersMissingGroup": *[_type == "teamMember" && status == "active" && !defined(group._ref)].name,
    "heroSlides": count(*[_id == "homePage"][0].heroSlides),
    "highlights": count(*[_id == "homePage"][0].highlights),
    "supportSignals": count(*[_id == "homePage"][0].supportSignals),
    "firstSteps": count(*[_id == "homePage"][0].firstSteps),
    "reasons": count(*[_id == "homePage"][0].reasons),
    "faqs": count(*[_id == "homePage"][0].faqs),
    "hasGlobalCta": defined(*[_id == "siteSettings"][0].globalCta.title)
  }`)
  const failures: string[] = []
  if ([result.homePage, result.aboutPage, result.servicesPage, result.teamPage].some((count) => count !== 1)) failures.push('Kurumsal singleton belgelerden biri eksik veya yinelenmiş')
  if (result.services !== 4) failures.push(`Aktif hizmet 4 yerine ${result.services}`)
  if (result.servicesMissingSlug.length) failures.push(`Slug eksik hizmet: ${result.servicesMissingSlug.join(', ')}`)
  if (new Set(result.serviceSlugs).size !== result.serviceSlugs.length) failures.push('Yinelenen hizmet slug değeri var')
  if (result.teamGroups !== 3) failures.push(`Aktif kadro grubu 3 yerine ${result.teamGroups}`)
  if (result.teamMembersMissingGroup.length) failures.push(`Grubu eksik kadro üyesi: ${result.teamMembersMissingGroup.join(', ')}`)
  if (result.heroSlides < 1 || result.highlights < 1 || result.supportSignals < 1 || result.firstSteps < 1 || result.reasons < 1 || result.faqs < 1) failures.push('Ana sayfanın zorunlu içerik dizilerinden biri boş')
  if (!result.hasGlobalCta) failures.push('Site geneli iletişim çağrısı eksik')
  console.log(JSON.stringify({...result, failures}, null, 2))
  if (failures.length) process.exitCode = 1
}

main().catch((error) => {console.error(error); process.exitCode = 1})
