import { createMetadata, getAllPageSlugs, getPageData } from '@/api/api-server'
import Picture from '@/components/Picture'
import { SITE_TITLE } from '@/CONSTANTS'
import { getDictionary } from '@/i18n/config'
import { MetaProps, PageProps } from '@/TYPES'
import { getRelationItem, getRelationItems } from '@/utils/getRelation'
import { imageObj } from '@/utils/imageNormalize'
import RichText from '@/utils/RichText'
import { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { CSSProperties } from 'react'

// Если сборщик выдаст ошибку, то укажет конкретные строки и функции, из-за которой страница переводится в Dynamic
// export const dynamic = 'error';

// 1. Set background revalidation interval (3600 sec = 1 hour)
export const revalidate = 3600

// 2. Allow dynamic generation for newly created CMS pages not built during compile time
export const dynamicParams = true

// 3. Pre-render static HTML for all existing slugs during build
export async function generateStaticParams() {
	try {
		const paths = await getAllPageSlugs('cases')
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
		getPageData('cases', slug!, locale),
		getDictionary(locale),
	])
	const meta = dataPage?.meta

	const pageTitle = meta?.title || meta?.ogTitle || dict.metadata.siteTitle || SITE_TITLE
	const seo = meta || {}

	return createMetadata(pageTitle, seo, locale, slug)
}

export default async function Case({ params }: PageProps) {
	const { locale, slug } = await params
	const dataPage = await getPageData('cases', slug!, locale)
	if (!dataPage) notFound()

	const structuredData = dataPage.meta?.structuredData
	const { title, description, image, typeProject, tags, textHtml, link } = dataPage

	const category = getRelationItem(typeProject)
	const tagItems = getRelationItems(tags)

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
				<section className="project-hero">
					<div className="container">
						<p className="eyebrow reveal">{category?.title}</p>
						<h1
							className="page-hero__title reveal"
							style={{ '--reveal-delay': '60ms' } as CSSProperties}
						>
							{title}
						</h1>

						{tagItems && (
							<div
								className="project-hero__meta reveal"
								style={{ '--reveal-delay': '120ms' } as CSSProperties}
							>
								{tagItems.map((tag, i) => {
									return (
										<span key={i} className="tag">
											{tag.title}
										</span>
									)
								})}
							</div>
						)}
						<div
							className="project-cover reveal"
							style={{ '--reveal-delay': '180ms' } as CSSProperties}
						>
							<Picture
								image={imageObj(image)}
								sizes="
									(min-width: 1200px) 1200px,
									(min-width: 992px) 100vw,
									(min-width: 768px) 100vw,
									100vw
								"
								alt={title}
								width={1200}
								height={750}
								priority
							/>
						</div>

						{link && (
							<div className="case-demo__link">
								<a href={link}>Watch the demo</a>
							</div>
						)}

						<RichText className="project-content">{textHtml}</RichText>
					</div>
				</section>
			</main>
		</>
	)
}
