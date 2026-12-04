import { useMemo } from 'react'

export type CatalogFilters<T> = { [K in keyof T]?: T[K] | null | '' }

export interface CatalogFilterOptions<T> {

	query?: string
	searchFields?: (keyof T)[]
	filters?: CatalogFilters<T>
}
export function useCatalogFilter<T extends object>(
	list: T[],
	{ query = '', searchFields = [], filters = {} }: CatalogFilterOptions<T> = {},
): T[] {
	const q = query.trim().toLowerCase()
	const activeFilters = Object.entries(filters).filter(
		([, v]) => v !== undefined && v !== null && v !== '',
	) as [keyof T, unknown][]
	const filtersKey = JSON.stringify(activeFilters)
	const fieldsKey = searchFields.join('|')

	return useMemo(
		() =>
			list.filter(entry => {
				const matchesFilters = activeFilters.every(
					([key, value]) => entry[key] === value,
				)
				if (!matchesFilters) return false
				if (!q || searchFields.length === 0) return true
				return searchFields.some(field =>
					String(entry[field] ?? '')
						.toLowerCase()
						.includes(q),
				)
			}),
		[list, q, fieldsKey, filtersKey],
	)
}
