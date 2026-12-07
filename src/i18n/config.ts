// Locales
export type Locale = (typeof locales)[number]

export const locales = ['ua', 'en'] as const
export const defaultLocale: Locale = 'ua'

export const ogLocale = {
	ua: 'uk_UA',
	en: 'en_US',
}

// ISO-код языка для атрибута lang и hreflang. В URL и CMS используется 'ua',
// но валидный код украинского языка по ISO 639-1 — 'uk'.
export const htmlLang: Record<Locale, string> = {
	ua: 'uk',
	en: 'en',
}

// Dictionaries
export type Dictionary = Awaited<ReturnType<typeof getDictionary>>

const dictionaries = {
	ua: () => import('./dictionaries/ua.json').then((m) => m.default),
	en: () => import('./dictionaries/en.json').then((m) => m.default),
}

export async function getDictionary(locale: Locale) {
	const loadDictionary = dictionaries[locale as Locale] ?? dictionaries[defaultLocale]
	return loadDictionary()
}
