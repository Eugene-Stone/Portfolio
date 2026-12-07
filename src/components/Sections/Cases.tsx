import { PropsSection } from '@/TYPES'
import { formatHighlightedText } from '@/utils/formatHighlightedText'
import { imageObj } from '@/utils/imageNormalize'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Case, CasesCategory } from '@/payload-types'
import { getRelationItem, getRelationItems } from '@/utils/getRelation'
import Picture from '../Picture'

export default async function Cases({ locale, dict, data }: PropsSection<'cases'>) {
	const { subTitle, title, allCasesUrl, id_anchor, bestCases } = data

	const casesList = getRelationItems<Case>(bestCases)

	return (
		<section className="section section--soft" id={id_anchor || undefined}>
			<div className="container">
				<div className="section-head section-head--split">
					<div>
						<p className="eyebrow reveal">{subTitle}</p>
						<h2
							className="section-title reveal"
							style={{ '--reveal-delay': '60ms' } as CSSProperties}
						>
							{title}
						</h2>
					</div>
					<a
						className="btn btn--ghost reveal"
						style={{ '--reveal-delay': '120ms' } as CSSProperties}
						href={`/${locale}/cases`}
					>
						{allCasesUrl} →
					</a>
				</div>

				{casesList && (
					<div className="grid grid--3 grid--gap">
						{casesList.map((caseItem, i) => {
							// console.log('caseItem', caseItem)
							if (caseItem._status === 'draft') return null

							const type = getRelationItem(caseItem.typeProject)
							const tags = getRelationItems(caseItem.tags)

							const caseUrl = caseItem.link ? caseItem.link : `/${locale}/cases/${caseItem.slug}`
							const target = caseItem.link ? '_blank' : '_self'

							return (
								<article key={i} className="project-card reveal">
									<Link className="project-card__media" href={caseUrl} target={target}>
										<Picture
											image={imageObj(caseItem.image)}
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
										<span className="project-card__badge">{type && type.title}</span>
									</Link>
									<div className="project-card__body">
										<h3 className="project-card__title">
											<Link href={caseUrl} target={target}>
												{caseItem.title}
											</Link>
										</h3>
										<p className="project-card__text">{caseItem.description}</p>
										{tags && (
											<ul className="tag-list">
												{tags.map((tag, i) => {
													return (
														<li key={i} className="tag">
															{tag.title}
														</li>
													)
												})}
											</ul>
										)}
									</div>
								</article>
							)
						})}
					</div>
				)}
			</div>
		</section>
	)
}
