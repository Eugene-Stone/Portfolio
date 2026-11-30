import { PropsSection } from '@/TYPES'
import { formatHighlightedText } from '@/utils/formatHighlightedText'
import { imageObj } from '@/utils/imageNormalize'
import { normalizeHref } from '@/utils/normalizeHref'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'

export default async function Cta({ locale, dict, data }: PropsSection<'cta'>) {
	const { title, description, buttons, id_anchor } = data
	return (
		<section className="section" id={id_anchor || undefined}>
			<div className="container">
				<div className="cta reveal is-visible">
					<div className="cta__glow" aria-hidden="true" />
					<h2 className="cta__title">{title}</h2>
					<p className="cta__text">{description}</p>
					{buttons && (
						<div className="cta__actions">
							{buttons?.map((button, i) => {
								const href = normalizeHref(button.url, locale)
								const isExternal = /^https?:\/\//i.test(button.url?.trim() ?? '')

								const target = button.isExternal ? '_blank' : '_self'
								const btnClass =
									button.type === 'Primary'
										? 'btn--light'
										: button.type === 'Secondary'
											? 'btn--outline-light'
											: ''
								return (
									<Link
										key={i}
										className={`btn btn--lg ${btnClass}`}
										href={href}
										target={target}
										rel={isExternal ? 'noopener noreferrer' : undefined}
									>
										{button.text}
									</Link>
								)
							})}
						</div>
					)}
				</div>
			</div>
		</section>
	)
}
