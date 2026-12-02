import { createMetadata, getCollectionData, getGlobalData, getPageData } from '@/api/api-server'
import CasesFilter from '@/components/CasesFilter'
import { SITE_TITLE } from '@/CONSTANTS'
import { MetaProps, PageProps } from '@/TYPES'
import { getRelationItem, getRelationItems } from '@/utils/getRelation'
import { imageObj } from '@/utils/imageNormalize'
import { CasesCategory, TagsBackend, TagsFrontend } from '@/payload-types'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'

// Обновляем список кейсов не реже раза в час
export const revalidate = 3600

export async function generateMetadata({ params }: MetaProps): Promise<Metadata> {
	const { locale, slug = 'cases' } = await params
	const [pageData, generalData] = await Promise.all([
		getPageData('pages', 'cases', locale),
		getGlobalData('generalData', locale),
	])
	const meta = pageData?.meta || generalData?.meta

	const pageTitle =
		pageData?.title || `${meta?.title || meta?.ogTitle || SITE_TITLE || 'Site'} - Cases`
	const seo = meta || {}

	return createMetadata(pageTitle, seo, locale, slug)
}

export default async function Page({ params }: PageProps) {
	const { locale } = await params

	const [pageData, cases, categories] = await Promise.all([
		getPageData('pages', 'cases', locale),
		getCollectionData('cases', locale, { sort: '-publishedAt' }),
		getCollectionData('casesCategory', locale, { sort: 'createdAt' }),
	])

	const structuredData = pageData?.meta?.structuredData

	const heroTitle = pageData?.title || (locale === 'uk' ? 'Проєкти' : 'Projects')
	const heroText =
		pageData?.descriptionPage ||
		(locale === 'uk'
			? 'Адаптивні сайти, інтернет-магазини, headless-CMS і застосунки на Next.js.'
			: 'Responsive websites, e-commerce, headless CMS and Next.js applications.')

	const allLabel = locale === 'uk' ? 'Усі' : 'All'

	return (
		<>
			{structuredData && (
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: structuredData.replace(/</g, '\\u003c'),
					}}
				/>
			)}

			<main id="main">
				<section className="page-hero">
					<div className="container">
						<h1 className="page-hero__title reveal is-visible">{heroTitle}</h1>
						<p
							className="page-hero__text reveal is-visible"
							style={{ '--reveal-delay': '80ms' } as CSSProperties}
						>
							{heroText}
						</p>
						<CasesFilter
							categories={categories.map(({ id, slug, title }) => ({ id, slug, title }))}
							allLabel={allLabel}
						>
							{cases.map((caseItem, caseIndex) => {
								const category = getRelationItem<CasesCategory>(caseItem.typeProject)
								const tags = getRelationItems<TagsFrontend | TagsBackend>(caseItem.tags)
								const image = imageObj(caseItem.image)

								return (
									<article
										key={caseItem.id}
										className="portfolio-item project-card reveal is-visible"
										data-category={category?.slug || undefined}
										style={
											caseIndex > 0
												? ({
														'--reveal-delay': `${caseIndex * 80}ms`,
													} as CSSProperties)
												: undefined
										}
									>
										<Link
											className="project-card__media"
											href={`/${locale}/cases/${caseItem.slug}`}
										>
											<Image
												src={image.url}
												alt={image.alt}
												width={720}
												height={520}
												loading="lazy"
											/>
											{category?.title && (
												<span className="project-card__badge">{category.title}</span>
											)}
										</Link>
										<div className="project-card__body">
											<h3 className="project-card__title">
												<Link href={`/${locale}/cases/${caseItem.slug}`}>{caseItem.title}</Link>
											</h3>
											<p className="project-card__text">{caseItem.description}</p>
											{tags.length > 0 && (
												<ul className="tag-list">
													{tags.map((tag, tagIndex) => (
														<li key={`${tag.id}-${tagIndex}`} className="tag">
															{tag.title}
														</li>
													))}
												</ul>
											)}
										</div>
									</article>
								)
							})}
						</CasesFilter>
					</div>
				</section>
			</main>
		</>
	)
}
