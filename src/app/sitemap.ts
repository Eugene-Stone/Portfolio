import type { MetadataRoute } from 'next'

import { getSitemapSlugs, type SitemapSlug } from '@/api/api-server'
import { FRONTEND_URL } from '@/CONSTANTS'
import { defaultLocale, htmlLang, locales } from '@/i18n/config'

// Пересобираем sitemap вместе с контентом (раз в час).
export const revalidate = 3600

const baseUrl = FRONTEND_URL.replace(/\/$/, '')

type SitemapEntry = MetadataRoute.Sitemap[number]
type ChangeFrequency = NonNullable<SitemapEntry['changeFrequency']>

const staticRoutes: Array<{
	path: string
	changeFrequency: ChangeFrequency
	priority: number
}> = [
	{ path: '', changeFrequency: 'weekly', priority: 1 },
	{ path: '/cases', changeFrequency: 'weekly', priority: 0.8 },
]

// hreflang — ISO-код языка (uk/en), URL — с кодом локали (ua/en).
function languageAlternates(path: string): Record<string, string> {
	const languages: Record<string, string> = {}

	for (const locale of locales) {
		languages[htmlLang[locale]] = `${baseUrl}/${locale}${path}`
	}

	languages['x-default'] = `${baseUrl}/${defaultLocale}${path}`

	return languages
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	let pageSlugs: SitemapSlug[] = []
	let caseSlugs: SitemapSlug[] = []

	try {
		;[pageSlugs, caseSlugs] = await Promise.all([
			getSitemapSlugs('pages'),
			getSitemapSlugs('cases'),
		])
	} catch (error) {
		// Если БД недоступна при сборке — отдаём хотя бы статические страницы.
		console.error('Failed to build sitemap:', error)
	}

	const now = new Date()
	const entries = new Map<string, SitemapEntry>()

	const addEntries = (
		path: string,
		lastModified: Date,
		changeFrequency: ChangeFrequency,
		priority: number,
	) => {
		for (const locale of locales) {
			const url = `${baseUrl}/${locale}${path}`

			if (entries.has(url)) continue

			entries.set(url, {
				url,
				lastModified,
				changeFrequency,
				priority,
				alternates: { languages: languageAlternates(path) },
			})
		}
	}

	for (const route of staticRoutes) {
		addEntries(route.path, now, route.changeFrequency, route.priority)
	}

	for (const page of pageSlugs) {
		addEntries(`/${page.slug}`, new Date(page.updatedAt), 'monthly', 0.7)
	}

	for (const item of caseSlugs) {
		addEntries(`/cases/${item.slug}`, new Date(item.updatedAt), 'monthly', 0.6)
	}

	return [...entries.values()]
}
