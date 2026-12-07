import { SITE_TITLE } from '@/CONSTANTS'
import { createMetadata, getGlobalData } from '@/api/api-server'

import { Metadata } from 'next'
import NextTopLoader from 'nextjs-toploader'

import Header from '@/components/_layout/Header/Header'
import Footer from '@/components/_layout/Footer/Footer'
import RevealObserver from '@/components/_layout/RevealObserver'

import { MetaProps } from '@/TYPES'
import { Locale, getDictionary, htmlLang } from '@/i18n/config'

import '@/styles/base.css'
import '@/styles/components.css'
import '@/styles/pages.css'
import '@/styles/_skeleton.css'

export async function generateMetadata({ params }: MetaProps): Promise<Metadata> {
	const { locale, slug } = await params
	// const { meta } = await getGlobalData('generalData', locale)
	const [dataPage, dict] = await Promise.all([
		getGlobalData('generalData', locale),
		getDictionary(locale),
	])
	const meta = dataPage?.meta

	const pageTitle = meta?.title || meta?.ogTitle || dict.metadata.siteTitle || SITE_TITLE
	const seo = meta || {}

	return createMetadata(pageTitle, seo, locale, slug)
}

export type RootProps = {
	children: React.ReactNode
	params: Promise<{ locale: string; slug?: string }>
}
// export default async function RootLayout({ children }: LayoutProps<'/'>) {
export default async function RootLayout({ children, params }: RootProps) {
	const { locale, slug } = await params
	const generalData = await getGlobalData('generalData', locale as Locale)
	const dict = await getDictionary(locale as Locale)

	return (
		<html lang={htmlLang[locale as Locale] ?? locale}>
			<body>
				<RevealObserver />
				<NextTopLoader
					color="#2563eb"
					initialPosition={0.08}
					crawlSpeed={200}
					height={5}
					crawl={true}
					showSpinner={false}
					easing="ease"
					speed={200}
					shadow="0 0 10px #2563eb,0 0 5px #2563eb"
					zIndex={1600}
					showAtBottom={false}
				/>

				<a className="skip-link" href="#main">
					{dict['skip-links'].skipToContent}
				</a>

				<Header generalData={generalData} locale={locale as Locale} dict={dict} />
				{children}
				<Footer generalData={generalData} locale={locale as Locale} dict={dict} />
			</body>
		</html>
	)
}
