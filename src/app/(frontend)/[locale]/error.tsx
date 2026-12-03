'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { SITE_TITLE } from '@/CONSTANTS'
import { clientDictionaries, getLocaleFromPathname } from '@/i18n/client'

type Props = {
	error: Error & { digest?: string }
	retry: () => void
}

export default function Error({ error, retry }: Props) {
	const locale = getLocaleFromPathname(usePathname())
	const dict = clientDictionaries[locale]
	const t = dict.error
	const homeLabel = dict.notFound.homepage

	useEffect(() => {
		console.error(error)
	}, [error])

	return (
		<main id="main" data-page-is="error">
			<section className="page-hero">
				<div className="container">
					<h1 className="page-hero__title reveal">{t.title}</h1>
					<p className="page-hero__text reveal">{t.description}</p>

					<div className="error-actions reveal">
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
	)
}
