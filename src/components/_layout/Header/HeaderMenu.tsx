'use client'

import { Dictionary, Locale } from '@/i18n/config'
import { GeneralDatum } from '@/payload-types'
import { detectActiveLink } from '@/utils/detectActiveLink'
import { getRelationItem, RelationItem } from '@/utils/getRelation'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
// import { Dispatch, SetStateAction } from 'react'
import React from 'react'

type Props = {
	locale: Locale
	openMenu: boolean

	// Либо так (Импортировать Dispatch и SetStateAction)
	// setOpenMenu: Dispatch<SetStateAction<boolean>>;

	// Либо так (Импортировать только React)
	setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>

	navigationGeneral?: GeneralDatum['navigationGeneral']
	contactsList?: GeneralDatum['contactsList']
	dict: Dictionary
}

export default function HeaderMenu({
	locale,
	openMenu,
	setOpenMenu,
	navigationGeneral,
	contactsList,
	dict,
}: Props) {
	const pathname = usePathname()

	return (
		<nav
			className={`nav ${openMenu ? 'is-open' : ''}`}
			id="primary-nav"
			aria-label={dict.navigation.primary}
			data-nav
		>
			{navigationGeneral && (
				<ul className="nav__list">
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
									className={`nav__link ${isActive ? 'is-active' : ''}`}
									// href={url}
									href={`/${locale}${url}`}
									onClick={() => setOpenMenu(false)}
								>
									{title}
								</Link>
							</li>
						)
					})}
				</ul>
			)}

			{contactsList && (
				<div className="nav__footer">
					{contactsList.map((item, i) => {
						const title = item.text ? item.text : ''
						const url = item.url ? item.url : ''

						return (
							<a
								key={i}
								className="nav__footer-link"
								target="_blank"
								rel="noopener"
								href={url}
								onClick={() => setOpenMenu(false)}
							>
								{title}
							</a>
						)
					})}
				</div>
			)}
		</nav>
	)
}
