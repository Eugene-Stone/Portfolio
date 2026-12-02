'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { defaultLocale, Locale, locales } from '@/i18n/config'

type NotFoundMessages = {
	title: string
	homepage: string
}

type Props = {
	messages: Record<Locale, NotFoundMessages>
}

export default function NotFoundContent({ messages }: Props) {
	const pathname = usePathname()
	const segment = pathname?.split('/')[1]
	const locale: Locale = locales.includes(segment as Locale) ? (segment as Locale) : defaultLocale
	const dict = messages[locale]

	return (
		<main id="main" data-page-is={'not-found'}>
			<div className="page-hero sect-404">
				<div className="container">
					<h1 className="page-hero__title reveal">{dict.title}</h1>
					<br />
					<div className="btn-more-wrap center">
						<Link href={`/${locale}`} className="btn btn--primary btn--lg">
							{dict.homepage}
						</Link>
					</div>
				</div>
			</div>
		</main>
	)
}
