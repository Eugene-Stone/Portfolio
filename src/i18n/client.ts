'use client'

import { useEffect, useState } from 'react'

import en from './dictionaries/en.json'
import uk from './dictionaries/uk.json'
import { defaultLocale, locales, type Locale } from './config'

// Синхронные словари для клиентских границ ошибок: их нельзя грузить через async getDictionary.
export const clientDictionaries = { en, uk } as const

export function getLocaleFromPathname(pathname: string | null | undefined): Locale {
	const segment = pathname?.split('/').filter(Boolean)[0]
	return segment && (locales as readonly string[]).includes(segment)
		? (segment as Locale)
		: defaultLocale
}

/**
 * Locale из URL без usePathname — безопасно для global-error,
 * который может рендериться вне обычного router-контекста.
 */
export function useLocaleFromLocation(): Locale {
	const [locale, setLocale] = useState<Locale>(defaultLocale)

	useEffect(() => {
		setLocale(getLocaleFromPathname(window.location.pathname))
	}, [])

	return locale
}
