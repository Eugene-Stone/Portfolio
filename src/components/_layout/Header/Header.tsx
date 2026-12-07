'use client'

import { Dictionary, Locale, htmlLang, locales } from '@/i18n/config'
import { GeneralDatum } from '@/payload-types'
import { imageObj } from '@/utils/imageNormalize'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import HeaderMenu from './HeaderMenu'
import Picture from '@/components/Picture'

type Props = {
	generalData: GeneralDatum
	locale: Locale
	dict: Dictionary
}
export default function Header({ generalData, locale, dict }: Props) {
	const { header, navigationGeneral, contactsList } = generalData
	const [openMenu, setOpenMenu] = useState(false)
	const pathname = usePathname()
	const headerRef = useRef<HTMLElement | null>(null)
	const progressRef = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		function onScroll() {
			const scrollY = window.scrollY
			headerRef.current?.classList.toggle('is-scrolled', scrollY > 8)

			const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
			if (progressRef.current) {
				const progress = scrollableHeight > 0 ? (scrollY / scrollableHeight) * 100 : 0
				progressRef.current.style.width = `${progress}%`
			}
		}

		window.addEventListener('scroll', onScroll, { passive: true })
		onScroll()

		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	// если header окажется undefined или null, возьмется пустой объект {}, и ошибки на деструктуризации не будет.
	const { logo, buttonsInHeader } = header ?? {}
	const logoObj = imageObj(logo)

	function toggleMenu() {
		setOpenMenu((prev) => !prev)
	}

	return (
		<header ref={headerRef} className="site-header" data-header>
			<div ref={progressRef} className="scroll-progress" data-scroll-progress />
			<div className="container header__inner">
				<a className="logo" href={`/${locale}`}>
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
						priority
					/>
				</a>

				<HeaderMenu
					locale={locale}
					openMenu={openMenu}
					setOpenMenu={setOpenMenu}
					navigationGeneral={navigationGeneral}
					contactsList={contactsList}
					dict={dict}
				/>

				<div className="header__actions">
					<nav className="header__language" aria-label={dict.header.languageSwitcher}>
						{locales.map((language) => {
							const currentLocale = locales.find(
								(candidate) =>
									pathname === `/${candidate}` || pathname.startsWith(`/${candidate}/`),
							)
							const restOfPath = currentLocale ? pathname.slice(currentLocale.length + 1) : pathname
							const href = `/${language}${restOfPath}`

							return (
								<Link
									key={language}
									className="header__language-link"
									href={href}
									lang={htmlLang[language]}
									aria-current={locale === language ? 'page' : undefined}
								>
									{language.toUpperCase()}
								</Link>
							)
						})}
					</nav>

					{buttonsInHeader?.map((button, i) => {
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
								className={`btn ${btnClass} btn--sm header__cta`}
								href={`/${locale}${button.url}`}
								target={target}
							>
								{button.text}
							</Link>
						)
					})}

					<button
						className={`burger ${openMenu && 'is-active'}`}
						type="button"
						aria-label={openMenu ? dict.header.closeMenu : dict.header.openMenu}
						aria-expanded={openMenu}
						aria-controls="primary-nav"
						data-burger
						onClick={toggleMenu}
					>
						<span />
						<span />
						<span />
					</button>
				</div>
			</div>
		</header>
	)
}
