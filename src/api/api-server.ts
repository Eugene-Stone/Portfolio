import config from '@payload-config'
import { getPayload } from 'payload'

import { BACKEND_URL, FRONTEND_URL } from '@/CONSTANTS'
import { defaultLocale, htmlLang, Locale, locales, ogLocale } from '@/i18n/config'
import type { GeneralDatum, Page, Case } from '@/payload-types'
import { Metadata } from 'next'
import { SeoData } from '@/TYPES'

export function createMetadata(
	pageTitle: string,
	seo: SeoData,
	locale: Locale = defaultLocale,
	pathname = '/',
): Metadata {
	const {
		canonicalUrl,
		description,
		keywords,
		title,
		metaRobots,
		ogTitle,
		ogDescription,
		ogImage,
		twitterCard,
		twitterTitle,
		twitterDescription,
		twitterImage,
	} = seo

	const isNoIndex = metaRobots?.includes('noindex')
	const isNoFollow = metaRobots?.includes('nofollow')

	// // Формирование URL для OpenGraph и Twitter изображений(Этот способ для Strapi)
	// const resolveImageUrl = (image?: Media | null) => {
	// 	if (!image?.url) return '/images/logo.png'
	// 	return image.url.startsWith('http') ? image.url : `${BACKEND_URL}${image.url}`
	// }
	// const ogImageUrl = resolveImageUrl(ogImage as Media)
	// const twitterImageUrl = resolveImageUrl((twitterImage as Media) || (ogImage as Media))

	// Этот способ для Payload
	const ogImageObj = typeof ogImage === 'object' && ogImage !== null ? ogImage : null
	const twitterImageObj =
		typeof twitterImage === 'object' && twitterImage !== null ? twitterImage : null

	const ogImageUrl = ogImageObj?.url
	const twitterImageUrl = twitterImageObj?.url

	// Формирование URL для языковых версий страницы
	const baseUrl = FRONTEND_URL.replace(/\/$/, '')
	const cleanPath = pathname ? (pathname.startsWith('/') ? pathname : `/${pathname}`) : ''

	// Ключ hreflang — ISO-код языка (uk/en), URL — с кодом локали (ua/en).
	const languages = Object.fromEntries(
		locales.map((loc) => [htmlLang[loc], `${baseUrl}/${loc}${cleanPath}`]),
	) as Record<string, string>

	return {
		metadataBase: new URL(FRONTEND_URL),
		title: pageTitle,
		description: description,
		keywords: keywords,
		// viewport: metaViewport,
		icons: {
			icon: '/images/favicon.png',
		},
		alternates: {
			canonical: canonicalUrl || `${baseUrl}/${locale}${cleanPath}`,
			languages: {
				...languages,
				'x-default': `${baseUrl}/${defaultLocale}${cleanPath}`,
			},
		},
		robots: {
			index: !isNoIndex,
			follow: !isNoFollow,
		},
		openGraph: {
			title: ogTitle || pageTitle,
			description: ogDescription || description || '',
			url: canonicalUrl || FRONTEND_URL,
			siteName: pageTitle,
			type: 'website',
			locale: ogLocale[locale],
			images: ogImageUrl
				? [
						{
							url: ogImageUrl,
							width: ogImageObj?.width || 1200,
							height: ogImageObj?.height || 630,
							alt: ogImageObj?.alt || pageTitle,
						},
					]
				: [],
		},
		twitter: {
			card: twitterCard || 'summary_large_image',
			title: twitterTitle || pageTitle,
			description: twitterDescription || ogDescription || description || '',
			images: twitterImageUrl
				? [
						{
							url: twitterImageUrl,
							width: twitterImageObj?.width || 1200,
							height: twitterImageObj?.height || 630,
							alt: twitterImageObj?.alt || pageTitle,
						},
					]
				: ogImageUrl
					? [
							{
								url: ogImageUrl,
								width: ogImageObj?.width || 1200,
								height: ogImageObj?.height || 630,
								alt: ogImageObj?.alt || pageTitle,
							},
						]
					: [],
		},
	}
}

// Функция для получения данных с Payload через Payload SDK, которая может быть использована в getStaticProps или getServerSideProps
export async function getGeneralData(
	locale: Locale = defaultLocale,
	draft = false,
): Promise<GeneralDatum> {
	const payloadConfig = await config
	const payload = await getPayload({ config: payloadConfig })

	return (await payload.findGlobal({
		slug: 'generalData',
		depth: 2,
		locale,
		draft,
	})) as GeneralDatum
}

// Функция для получения данных через fetch, которая может быть использована в getStaticProps или getServerSideProps
export async function getGeneralDataFetch(locale: Locale = defaultLocale): Promise<GeneralDatum> {
	const headers = { 'Content-Type': 'application/json' }
	const apiUrl = `${BACKEND_URL}/api/globals/generalData?depth=2&draft=false&locale=${locale}`

	try {
		const response = await fetch(apiUrl, {
			method: 'GET',
			headers: headers,
		})

		// if (response.status === 404) {
		// 	notFound();
		// }

		if (!response.ok) {
			const errorData = await response.json()
			console.error('Payload Error Detail:', JSON.stringify(errorData, null, 2))
			throw new Error(errorData.error?.message ?? 'Failed to fetch General data')
		}

		return response.json()
	} catch (error) {
		if (error instanceof Error) {
			console.error(error.message)
		} else {
			console.error(error)
		}

		throw new Error('Backend unavailable')
	}
}

// Функция для получения данных глобального объекта через Payload SDK, которая может быть использована в getStaticProps или getServerSideProps
import type { GlobalSlug, DataFromGlobalSlug } from 'payload'
export async function getGlobalData<T extends GlobalSlug>(
	slug: T,
	locale: Locale = defaultLocale,
	draft = false,
): Promise<DataFromGlobalSlug<T>> {
	const payloadConfig = await config
	const payload = await getPayload({ config: payloadConfig })

	return (await payload.findGlobal({
		slug: slug,
		depth: 2,
		locale,
		draft,
	})) as DataFromGlobalSlug<T>
}

// Функция для получения списка документов коллекции через Payload SDK
import type { CollectionSlug, DataFromCollectionSlug } from 'payload'

type CollectionQueryOptions = {
	depth?: number
	draft?: boolean
	limit?: number
	sort?: string
}

export async function getCollectionData<T extends CollectionSlug>(
	collection: T,
	locale: Locale = defaultLocale,
	options: CollectionQueryOptions = {},
): Promise<DataFromCollectionSlug<T>[]> {
	const payloadConfig = await config
	const payload = await getPayload({ config: payloadConfig })

	const result = await payload.find({
		collection,
		depth: options.depth ?? 2,
		locale,
		draft: options.draft ?? false,
		limit: options.limit ?? 0,
		pagination: false,
		sort: options.sort,
	})

	return result.docs as DataFromCollectionSlug<T>[]
}

// Функция для получения данных страницы через Payload SDK, которая может быть использована в getStaticProps или getServerSideProps
export async function getPageData<T extends CollectionSlug>(
	collection: T,
	slug: string,
	locale: Locale = defaultLocale,
	draft = false,
): Promise<DataFromCollectionSlug<T> | null> {
	const payloadConfig = await config
	const payload = await getPayload({ config: payloadConfig })

	const result = await payload.find({
		// collection: 'pages',
		collection: collection,
		depth: 2,
		locale,
		draft,
		limit: 1,
		pagination: false,
		where: {
			slug: {
				equals: slug,
			},
		},
	})

	return result.docs[0] ?? null
}

// Функция для generateStaticParams: возвращает все существующие slug'и для всех локалей
export async function getAllPageSlugs(
	collection: 'pages' | 'cases',
): Promise<Array<{ locale: Locale; slug: string }>> {
	const payloadConfig = await config
	const payload = await getPayload({ config: payloadConfig })

	// depth: 0 и select — тянем только slug, без связей и лишних полей.
	// limit: 0 + pagination: false — иначе Payload вернёт только первые 10 документов.
	const query = {
		depth: 0,
		draft: false,
		limit: 0,
		pagination: false,
		where: { slug: { exists: true } },
	}

	const response =
		collection === 'pages'
			? await payload.find({ ...query, collection: 'pages', select: { slug: true } })
			: await payload.find({ ...query, collection: 'cases', select: { slug: true } })

	const slugs = response.docs
		.map((doc) => doc.slug)
		.filter((slug): slug is string => typeof slug === 'string' && slug.length > 0)

	// slug одинаковый для всех локалей (см. InfoField в Pages),
	// поэтому для каждой локали генерируем один и тот же набор slug'ов.
	return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

export type SitemapSlug = {
	slug: string
	updatedAt: string
}

// Функция для sitemap: возвращает slug'и и даты обновления опубликованных документов.
export async function getSitemapSlugs(collection: 'pages' | 'cases'): Promise<SitemapSlug[]> {
	const payloadConfig = await config
	const payload = await getPayload({ config: payloadConfig })

	const query = {
		depth: 0,
		draft: false,
		limit: 0,
		pagination: false,
		where: { slug: { exists: true } },
	}

	const response =
		collection === 'pages'
			? await payload.find({
					...query,
					collection: 'pages',
					select: { slug: true, updatedAt: true },
				})
			: await payload.find({
					...query,
					collection: 'cases',
					select: { slug: true, updatedAt: true },
				})

	return response.docs
		.filter((doc) => typeof doc.slug === 'string' && doc.slug.length > 0)
		.map((doc) => ({
			slug: doc.slug as string,
			updatedAt: doc.updatedAt,
		}))
}
