import { PropsSection } from '@/TYPES'
import { formatHighlightedText } from '@/utils/formatHighlightedText'
import { imageObj } from '@/utils/imageNormalize'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'

export default async function About({ locale, dict, data }: PropsSection<'about'>) {
	const { aboutBadge, image, subTitle, title, description, paragraph, list, buttons, id_anchor } =
		data
	return (
		<section className="section" id={id_anchor || undefined}>
			<div className="container">
				<div className="about">
					<div className="about__media reveal is-visible">
						{image && (
							<Image src={imageObj(image).url} alt={imageObj(image).alt} width={640} height={640} />
						)}

						{aboutBadge && (
							<div className="about__badge">
								<strong>{aboutBadge.number}</strong>
								<span>{aboutBadge.text}</span>
							</div>
						)}
					</div>
					<div className="about__content">
						<p className="eyebrow reveal is-visible">{subTitle}</p>
						<h2
							className="section-title reveal is-visible"
							style={{ '--reveal-delay': '60ms' } as CSSProperties}
						>
							{title}
						</h2>
						<p className="reveal is-visible" style={{ '--reveal-delay': '120ms' } as CSSProperties}>
							{description}
						</p>
						{paragraph && (
							<p
								className="reveal is-visible"
								style={{ '--reveal-delay': '160ms' } as CSSProperties}
							>
								{paragraph}
							</p>
						)}

						{list && list.length > 0 && (
							<ul
								className="check-list reveal is-visible"
								style={{ '--reveal-delay': '200ms' } as CSSProperties}
							>
								{list.map((item, i) => {
									return <li key={i}>{item.text}</li>
								})}
							</ul>
						)}
						{buttons && (
							<div
								className="hero__actions reveal is-visible"
								style={{ '--reveal-delay': '240ms' } as CSSProperties}
							>
								{buttons?.map((button, i) => {
									const target = button.isExternal ? '_blank' : '_self'
									const btnClass =
										button.type === 'Primary'
											? 'btn--primary'
											: button.type === 'Secondary'
												? 'btn--ghost'
												: ''
									return (
										<Link
											key={i}
											className={`btn ${btnClass}`}
											href={`/${locale}${button.url}`}
											target={target}
										>
											{button.text}
										</Link>
									)
								})}
							</div>
						)}
					</div>
				</div>
			</div>
		</section>
	)
}
