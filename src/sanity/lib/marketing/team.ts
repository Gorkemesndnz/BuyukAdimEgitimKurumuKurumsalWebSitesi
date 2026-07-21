import {sanityFetch} from '../live'
import {TEAM_GROUPS_QUERY, TEAM_MEMBERS_QUERY, TEAM_PAGE_QUERY} from '../../queries/marketing'
import {imageUrl, listingPage, text, type RawImage, type RawRecord} from './shared'
import type {ListingPageContent, TeamGroupSummary, TeamMemberSummary} from './types'

function teamFromRaw(value: unknown, index = 0): TeamMemberSummary | null {
  const raw = value as RawRecord
  const group = (raw.group || {}) as RawRecord
  const name = text(raw.name)
  const groupId = text(group._id)
  if (!name || !groupId || text(group.status) === 'archived') return null
  const photo = raw.photo as RawImage | undefined
  return {
    id: text(raw._id) || `member-${index}`,
    name,
    initials: name.split(/\s+/).map((part) => part[0]).join('').slice(0, 3).toLocaleUpperCase('tr-TR'),
    title: text(raw.title),
    specialties: Array.isArray(raw.specialties) ? raw.specialties.map(text).filter(Boolean) : [],
    bio: text(raw.bio),
    groupId,
    groupTitle: text(group.title),
    groupSlug: text(group.slug),
    order: typeof raw.order === 'number' ? raw.order : index,
    image: imageUrl(photo, 1000, 1200),
    imageAlt: text(photo?.alt) || `${name} profil fotoğrafı`,
    homeFeatured: Boolean(raw.homeFeatured),
  }
}

export function mapTeam(value: unknown): TeamMemberSummary[] {
  return Array.isArray(value)
    ? value.map(teamFromRaw).filter((item): item is TeamMemberSummary => Boolean(item))
    : []
}

const fallbackTeamPage: ListingPageContent = {
  introTitle: 'Aynı hedef için birlikte çalışan bir ekip.',
  introDescription: 'Kurumumuzun yönetim, uzman ve destek kadrosunu inceleyebilirsiniz.',
  emptyMessage: 'Kadro bilgileri kurum yetkilileri tarafından güncellenmektedir.',
  seo: {title: 'Kadromuz', description: "Özel Büyük Adım'ın yönetim, uzman ve çalışma kadrosu."},
}

export async function getTeamContent(): Promise<{
  page: ListingPageContent
  groups: TeamGroupSummary[]
  members: TeamMemberSummary[]
}> {
  try {
    const [{data: pageData}, {data: groupData}, {data: memberData}] = await Promise.all([
      sanityFetch({query: TEAM_PAGE_QUERY}),
      sanityFetch({query: TEAM_GROUPS_QUERY}),
      sanityFetch({query: TEAM_MEMBERS_QUERY}),
    ])
    const groups = Array.isArray(groupData)
      ? groupData
          .map((item, index) => {
            const raw = item as RawRecord
            return {
              id: text(raw._id),
              slug: text(raw.slug),
              title: text(raw.title),
              description: text(raw.description) || undefined,
              layout: text(raw.layout) === 'featured' ? 'featured' as const : 'standard' as const,
              order: typeof raw.order === 'number' ? raw.order : index,
            }
          })
          .filter((item) => item.id && item.slug)
      : []
    return {page: listingPage(pageData, fallbackTeamPage), groups, members: mapTeam(memberData)}
  } catch {
    // Publishing invented staff is worse than showing the configured empty state.
    return {page: fallbackTeamPage, groups: [], members: []}
  }
}
