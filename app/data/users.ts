import type { Edit, Favorite, PublicUser } from '~/types'

// В seed.sql created_at = datetime('now') по умолчанию; здесь фиксированная заглушка.
const DEMO_CREATED_AT = '2026-11-01 00:00:00'

export const users: PublicUser[] = [
	{
		id: 1,
		nickname: 'admin_demo',
		email: 'admin@wikilock.local',
		steam_id: null,
		role: 'admin',
		avatar_color: '#ef4444',
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 2,
		nickname: 'olga_loc',
		email: 'olga@wikilock.local',
		steam_id: null,
		role: 'moderator',
		avatar_color: '#a855f7',
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 3,
		nickname: 'maxim_stream',
		email: 'maxim@wikilock.local',
		steam_id: '76561198000000001',
		role: 'user',
		avatar_color: '#22c55e',
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 4,
		nickname: 'dmitry_ranked',
		email: 'dmitry@wikilock.local',
		steam_id: null,
		role: 'user',
		avatar_color: '#3b82f6',
		created_at: DEMO_CREATED_AT,
	},
]

export const favorites: Favorite[] = [
	{
		id: 1,
		user_id: 3,
		hero_id: 1,
		item_id: null,
		is_subscribed: 1,
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 2,
		user_id: 4,
		hero_id: 3,
		item_id: null,
		is_subscribed: 1,
		created_at: DEMO_CREATED_AT,
	},
	{
		id: 3,
		user_id: 4,
		hero_id: null,
		item_id: 6,
		is_subscribed: 0,
		created_at: DEMO_CREATED_AT,
	},
]

export const edits: Edit[] = [
	{
		id: 1,
		author_id: 4,
		hero_id: 1,
		item_id: null,
		term_id: null,
		old_text: 'Демо: прочный боец ближнего боя.',
		new_text: 'Демо: прочный боец ближнего боя, набирает силу в затяжных боях.',
		status: 'approved',
		moderator_id: 2,
		decision_reason: 'Уточнение корректно.',
		created_at: '2026-11-01 18:30:00',
		decided_at: '2026-11-02 10:00:00',
	},
	{
		id: 2,
		author_id: 3,
		hero_id: null,
		item_id: 5,
		term_id: null,
		old_text: 'Демо: заметно увеличивает размер магазина.',
		new_text: 'Демо: заметно увеличивает размер магазина, снижает скорость.',
		status: 'pending',
		moderator_id: null,
		decision_reason: null,
		created_at: '2026-11-10 12:00:00',
		decided_at: null,
	},
]
