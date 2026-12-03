export type RelationItem = {
	id: number | string
	slug?: string | null
	title?: string | null
	_status?: ('draft' | 'published') | null
}

// Для одного поля типа typeProject: { relationTo, value: { id, slug, title } | number }
// export function getRelationItem<T extends RelationItem = RelationItem>(
export function getRelationItem<T extends object = RelationItem>(
	relation: { relationTo?: string; value?: number | string | T | null } | null | undefined,
): T | null {
	const val = relation?.value

	// return typeof val === 'object' && val !== null ? val : null
	return typeof val === 'object' && val !== null ? (val as T) : null
}

// Для массива связей типа tags: [{ relationTo, value: { id, slug, title } | number }]
export function getRelationItems<T extends RelationItem = RelationItem>(
	items: readonly { value?: number | string | T | null }[] | null | undefined,
): T[] {
	if (!items) return []

	return items
		.map((item) => item?.value)
		.filter((val): val is T => typeof val === 'object' && val !== null)
}
