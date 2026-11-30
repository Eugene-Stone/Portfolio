export function normalizeHref(url: string | null | undefined, locale: string): string {
	if (!url) return `/${locale}`

	const trimmed = url.trim()
	if (/^https?:\/\//i.test(trimmed)) {
		return trimmed
	}

	const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
	return `/${locale}${normalizedPath}`
}
