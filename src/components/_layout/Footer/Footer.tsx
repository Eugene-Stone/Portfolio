'use client'
import { GeneralDatum } from '@/payload-types'
import ButtonScrollTop from '../ButtonScrollTop'
import { Dictionary, Locale } from '@/i18n/config'
import { imageObj } from '@/utils/imageNormalize'
import Image from 'next/image'
import { detectActiveLink } from '@/utils/detectActiveLink'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { normalizeHref } from '@/utils/normalizeHref'
import { getRelationItem, getRelationItems, RelationItem } from '@/utils/getRelation'
import Picture from '@/components/Picture'

type Props = {
	generalData: GeneralDatum
	locale: Locale
	dict: Dictionary
}

export default function Footer({ generalData, locale, dict }: Props) {
	const pathname = usePathname()
	const { navigationGeneral, contactsList, footer } = generalData

	// если footer окажется undefined или null, возьмется пустой объект {}, и ошибки на деструктуризации не будет.
	const { logo, description, copyrightLeft, copyrightRight } = footer ?? {}
	const logoObj = imageObj(logo)

	return (
		<>
			<footer className="site-footer">
				<div className="container">
					<div className="footer__top">
						<div className="footer__brand">
							<a className="logo logo--footer" href={`/${locale}`}>
								<Picture
									image={logoObj}
									sizes="
										(min-width: 1200px) 150px,
										(min-width: 992px) 150px,
										(min-width: 768px) 150px,
										150px
									"
									alt={generalData?.meta?.title || logoObj.alt}
									width={150}
									height={38}
								/>
							</a>
							{description && <p className="footer__desc">{description}</p>}
						</div>
						<nav className="footer__nav" aria-label={dict.navigation.footer}>
							<h3 className="footer__title">{dict.footer.sections}</h3>
							{navigationGeneral && (
								<ul>
									{navigationGeneral.map((link, i) => {
										let url = '/'
										let title = dict.common.link
										const relValue = getRelationItem<RelationItem>(link?.relationLink)

										if (relValue) {
											title = link.title || relValue.title || relValue.slug || dict.common.link

											if (link?.relationLink?.relationTo === 'cases') {
												url = relValue.slug ? `/cases/${relValue.slug}` : '/cases'
											} else {
												url = relValue.slug ? `/${relValue.slug}` : '/'
											}
										} else {
											url = link.url || '/'
											title = link.title || dict.common.link
										}

										const isActive = detectActiveLink(pathname, url)

										return (
											<li key={i}>
												<Link
													className={`${isActive ? 'is-active' : ''}`}
													href={normalizeHref(url, locale)}
												>
													{title}
												</Link>
											</li>
										)
									})}
								</ul>
							)}
						</nav>

						<div className="footer__contacts">
							<h3 className="footer__title">{dict.footer.contacts}</h3>

							{contactsList && (
								<ul>
									{contactsList.map((item, i) => {
										const title = item.text ? item.text : ''
										const url = item.url ? item.url : ''

										return (
											<li key={i}>
												<a target="_blank" rel="noopener" href={url}>
													{title}
												</a>
											</li>
										)
									})}
								</ul>
							)}
						</div>
					</div>
					<div className="footer__bottom">
						<p>{copyrightLeft}</p>
						<p>{copyrightRight}</p>
					</div>
				</div>
			</footer>

			<ButtonScrollTop label={dict.scrollTop} />
		</>
	)
}
