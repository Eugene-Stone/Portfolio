import { createMetadata, getAllPageSlugs, getPageData } from '@/api/api-server'
import DynamicSections from '@/components/Sections/DynamicSections'
import { SITE_TITLE } from '@/CONSTANTS'
import { getDictionary } from '@/i18n/config'
import { MetaProps, PageProps } from '@/TYPES'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

// Если сборщик выдаст ошибку, то укажет конкретные строки и функции, из-за которой страница переводится в Dynamic
// export const dynamic = 'error';

// 1. Set background revalidation interval (3600 sec = 1 hour)
export const revalidate = 3600

// 2. Allow dynamic generation for newly created CMS pages not built during compile time
export const dynamicParams = true

// 3. Pre-render static HTML for all existing slugs during build
export async function generateStaticParams() {
	try {
		const paths = await getAllPageSlugs('pages')
		return paths
	} catch (error) {
		console.error('Failed to generate static params:', error)
		// Если БД недоступна на этапе билда — не валим сборку.
		// Благодаря dynamicParams = true страницы отрендерятся по запросу.
		return []
	}
}

export async function generateMetadata({ params }: MetaProps): Promise<Metadata> {
	const { locale, slug } = await params
	const [dataPage, dict] = await Promise.all([
		getPageData('pages', slug!, locale),
		getDictionary(locale),
	])
	const meta = dataPage?.meta

	const pageTitle = meta?.title || meta?.ogTitle || dict.metadata.siteTitle || SITE_TITLE
	const seo = meta || {}

	return createMetadata(pageTitle, seo, locale, slug)
}

export default async function Page({ params }: PageProps) {
	const { locale, slug } = await params
	const dataPage = await getPageData('pages', slug!, locale)
	if (!dataPage) notFound()

	const structuredData = dataPage.meta?.structuredData
	const { sections } = dataPage ?? {}

	// console.log('dataPage', dataPage)

	return (
		<>
			{structuredData && (
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: structuredData.replace(/</g, '\\u003c'), // Защита от XSS
					}}
				/>
			)}

			<main id="main">
				<DynamicSections locale={locale} sections={sections} />
			</main>
		</>
	)
}
