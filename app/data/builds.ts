import type { Build, BuildItem, BuildReview } from '~/types'

// В seed.sql created_at = datetime('now') по умолчанию; здесь фиксированная заглушка.
const DEMO_CREATED_AT = '2026-11-01 00:00:00'

export const builds: Build[] = [
	{
		id: 1,
		hero_id: 1,
		game_version_id: 3,
		author_id: 3,
		title: 'Прочный Эбрамс для новичков',
		description: 'Демо: простая сборка на выживаемость.',
		ability_order: '1,2,1,2,1,4',
		status: 'published',
		verified_at: '2026-11-01',
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 2,
		hero_id: 3,
		game_version_id: 3,
		author_id: 3,
		title: 'Хейз: быстрый старт',
		description: 'Демо: агрессивная сборка на урон.',
		ability_order: '2,1,2,1,2,4',
		status: 'published',
		verified_at: '2026-11-01',
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 3,
		hero_id: 8,
		game_version_id: 2,
		author_id: 4,
		title: 'Врэйф на духе',
		description: 'Демо: сборка под предыдущую версию.',
		ability_order: '1,3,1,3,1,4',
		status: 'outdated',
		verified_at: '2026-10-20',
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 4,
		hero_id: 6,
		game_version_id: 3,
		author_id: 4,
		title: 'Вандикта: черновик',
		description: 'Демо: незавершённая сборка.',
		ability_order: '1,2,1,2,1,4',
		status: 'draft',
		verified_at: '2026-11-05',
		created_at: DEMO_CREATED_AT,
	},
]

export const buildItems: BuildItem[] = [
	{ build_id: 1, item_id: 7, stage: 'early', position: 1 },
	{ build_id: 1, item_id: 3, stage: 'early', position: 2 },
	{ build_id: 1, item_id: 9, stage: 'mid', position: 3 },
	{ build_id: 1, item_id: 10, stage: 'mid', position: 4 },
	{ build_id: 1, item_id: 11, stage: 'late', position: 5 },
	{ build_id: 2, item_id: 1, stage: 'early', position: 1 },
	{ build_id: 2, item_id: 2, stage: 'early', position: 2 },
	{ build_id: 2, item_id: 4, stage: 'mid', position: 3 },
	{ build_id: 2, item_id: 5, stage: 'late', position: 4 },
	{ build_id: 2, item_id: 6, stage: 'late', position: 5 },
	{ build_id: 3, item_id: 12, stage: 'early', position: 1 },
	{ build_id: 3, item_id: 8, stage: 'early', position: 2 },
	{ build_id: 3, item_id: 13, stage: 'mid', position: 3 },
	{ build_id: 3, item_id: 14, stage: 'late', position: 4 },
	{ build_id: 4, item_id: 2, stage: 'early', position: 1 },
	{ build_id: 4, item_id: 1, stage: 'early', position: 2 },
	{ build_id: 4, item_id: 5, stage: 'mid', position: 3 },
	{ build_id: 4, item_id: 6, stage: 'late', position: 4 },
]

export const buildReviews: BuildReview[] = [
	{
		id: 1,
		build_id: 1,
		user_id: 4,
		rating: 5,
		body: 'Демо: понятная сборка для старта.',
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 2,
		build_id: 1,
		user_id: 2,
		rating: 4,
		body: 'Демо: хорошо, но не хватает вариантов.',
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 3,
		build_id: 2,
		user_id: 4,
		rating: 4,
		body: 'Демо: быстро играется.',
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 4,
		build_id: 2,
		user_id: 2,
		rating: 3,
		body: 'Демо: рискованно в поздней игре.',
		created_at: DEMO_CREATED_AT,
	},
]

/** Предметы сборки в порядке покупки. */
export function buildItemsOf(buildId: number): BuildItem[] {
	return buildItems
		.filter(bi => bi.build_id === buildId)
		.sort((a, b) => a.position - b.position)
}

/** Средняя оценка сборки (округление до 2 знаков, как в SQL ROUND) или null, если отзывов нет. */
export function averageRating(buildId: number): number | null {
	const reviews = buildReviews.filter(r => r.build_id === buildId)
	if (reviews.length === 0) return null
	const sum = reviews.reduce((acc, r) => acc + r.rating, 0)
	return Math.round((sum / reviews.length) * 100) / 100
}
