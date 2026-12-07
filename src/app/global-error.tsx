'use client'

import { useEffect } from 'react'
import Link from 'next/link'

import { SITE_TITLE } from '@/CONSTANTS'
import { clientDictionaries, useLocaleFromLocation } from '@/i18n/client'
import { htmlLang, locales } from '@/i18n/config'

// global-error заменяет root layout, поэтому глобальные стили нужно подключать здесь.
import '@/styles/base.css'
import '@/styles/components.css'
import '@/styles/pages.css'
import '@/styles/_skeleton.css'

type Props = {
	error: Error & { digest?: string }
	retry: () => void
}

export default function GlobalError({ error, retry }: Props) {
	const locale = useLocaleFromLocation()
	const dict = clientDictionaries[locale]
	const t = dict.error
	const homeLabel = dict.notFound.homepage

	useEffect(() => {
		console.error(error)
	}, [error])

	return (
		<html lang={htmlLang[locale]}>
			<head>
				<title>{SITE_TITLE}</title>
			</head>
			<body>
				<header className="site-header">
					<div className="container header__inner">
						<a className="logo" href={`/${locale}`}>
							<span className="logo__text">{SITE_TITLE}</span>
						</a>

						<div className="header__actions">
							<nav className="header__language" aria-label={dict.header.languageSwitcher}>
								{locales.map((language) => (
									<Link
										key={language}
										className="header__language-link"
										href={`/${language}`}
										aria-current={locale === language ? 'page' : undefined}
									>
										{language.toUpperCase()}
									</Link>
								))}
							</nav>
						</div>
					</div>
				</header>

				<main id="main" data-page-is="global-error">
					<section className="page-hero">
						<div className="container">
							<h1 className="page-hero__title">{t.unavailable}</h1>
							<p className="page-hero__text">{t.description}</p>

							<div className="error-actions">
								<button className="btn btn--primary btn--lg" onClick={() => retry()}>
									{t.tryAgain}
								</button>
								<Link className="btn btn--ghost btn--lg" href={`/${locale}`}>
									{homeLabel}
								</Link>
							</div>
						</div>
					</section>
				</main>

				<footer className="site-footer">
					<div className="container">
						<div className="footer__bottom">
							<span>
								© {new Date().getFullYear()} {SITE_TITLE}
							</span>
						</div>
					</div>
				</footer>
			</body>
		</html>
	)
}
