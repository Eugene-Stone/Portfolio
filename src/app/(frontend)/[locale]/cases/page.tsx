import { createMetadata, getCollectionData, getGlobalData, getPageData } from '@/api/api-server'
import CasesFilter from '@/components/CasesFilter'
import { SITE_TITLE } from '@/CONSTANTS'
import { getDictionary } from '@/i18n/config'
import { MetaProps, PageProps } from '@/TYPES'
import { getRelationItem, getRelationItems } from '@/utils/getRelation'
import { imageObj } from '@/utils/imageNormalize'
import { CasesCategory, TagsBackend, TagsFrontend } from '@/payload-types'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import Picture from '@/components/Picture'

// Страница с проверкой сессии должна быть динамической
export const dynamic = 'force-static' // 'force-dynamic' || 'force-static';
export const revalidate = 600 // Пересборка каждые (600 sec = 10 min), работает если выбрано 'force-static'

export async function generateMetadata({ params }: MetaProps): Promise<Metadata> {
	const { locale, slug = 'cases' } = await params
	const [pageData, generalData, dict] = await Promise.all([
		getPageData('pages', 'cases', locale),
		getGlobalData('generalData', locale),
		getDictionary(locale),
	])
	const meta = pageData?.meta || generalData?.meta

	const pageTitle =
		pageData?.title ||
		`${meta?.title || meta?.ogTitle || dict.metadata.siteTitle || SITE_TITLE} - ${dict.cases.title}`
	const seo = meta || {}

	return createMetadata(pageTitle, seo, locale, slug)
}

export default async function Page({ params }: PageProps) {
	const { locale } = await params

	const [pageData, cases, categories, dict] = await Promise.all([
		getPageData('pages', 'cases', locale),
		getCollectionData('cases', locale, { sort: '-publishedAt' }),
		getCollectionData('casesCategory', locale, { sort: 'createdAt' }),
		getDictionary(locale),
	])

	const structuredData = pageData?.meta?.structuredData

	const heroTitle = pageData?.title || dict.cases.title
	const heroText = pageData?.descriptionPage || dict.cases.description

	const allLabel = dict.cases.all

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
				<section className="page-hero page-hero--projects">
					<div className="container">
						<h1 className="page-hero__title reveal">{heroTitle}</h1>
						<p
							className="page-hero__text reveal"
							style={{ '--reveal-delay': '80ms' } as CSSProperties}
						>
							{heroText}
						</p>
						<CasesFilter
							categories={categories.map(({ id, slug, title }) => ({ id, slug, title }))}
							allLabel={allLabel}
						>
							{cases.map((caseItem, caseIndex) => {
								if (caseItem._status === 'draft') return null

								const category = getRelationItem<CasesCategory>(caseItem.typeProject)
								const tags = getRelationItems<TagsFrontend | TagsBackend>(caseItem.tags)
								const image = imageObj(caseItem.image)

								const caseUrl = caseItem.link ? caseItem.link : `/${locale}/cases/${caseItem.slug}`
								const target = caseItem.link ? '_blank' : '_self'

								return (
									<article
										key={caseItem.id}
										className="portfolio-item project-card reveal"
										data-category={category?.slug || undefined}
										style={
											caseIndex > 0
												? ({
														'--reveal-delay': `${caseIndex * 80}ms`,
													} as CSSProperties)
												: undefined
										}
									>
										<Link className="project-card__media" href={caseUrl} target={target}>
											{/* <Link
											className="project-card__media"
											href={`/${locale}/cases/${caseItem.slug}`}
											target={target}
										> */}
											<Picture
												image={image}
												sizes="
													(min-width: 1200px) 382px,
													(min-width: 992px) 33vw,
													(min-width: 768px) 50vw,
													100vw
												"
												alt={caseItem.title}
												width={382}
												height={287}
											/>
											{category?.title && (
												<span className="project-card__badge">{category.title}</span>
											)}
										</Link>
										<div className="project-card__body">
											<h3 className="project-card__title">
												<Link href={caseUrl} target={target}>
													{caseItem.title}
												</Link>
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
