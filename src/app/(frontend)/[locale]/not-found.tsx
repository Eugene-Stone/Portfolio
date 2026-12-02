import { cookies, headers as getHeaders } from 'next/headers.js'
import config from '@/payload.config'
import { getPayload } from 'payload'

import { getDictionary } from '@/i18n/config'
import NotFoundContent from './NotFoundContent'

// Страница с проверкой сессии должна быть динамической
export const dynamic = 'force-dynamic' // 'force-dynamic' || 'force-static';
export const revalidate = 600 // Пересборка каждые (600 sec = 10 min), работает если выбрано 'force-static'

// Важно: not-found не должен использовать headers()/cookies()/payload.auth(),
// иначе весь маршрут [locale]/[slug] перестаёт пре-рендериться (становится dynamic).

export default async function NotFound() {
	const [uk, en] = await Promise.all([getDictionary('uk'), getDictionary('en')])

	// const headers = await getHeaders()
	// const payloadConfig = await config
	// const payload = await getPayload({ config: payloadConfig })
	// const { user } = await payload.auth({ headers })

	// const pages = await payload.find({
	// 	collection: 'pages',
	// 	depth: 2,
	// 	locale: 'uk',
	// 	draft: false,
	// })

	// const homePage = await payload.findGlobal({
	// 	slug: 'homePage',
	// 	depth: 2,
	// 	locale: 'uk',
	// 	draft: false,
	// })

	return <NotFoundContent messages={{ uk: uk.notFound, en: en.notFound }} />
}
