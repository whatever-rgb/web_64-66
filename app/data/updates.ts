import type { GameVersion, UpdateChange } from '~/types'

export const gameVersions: GameVersion[] = [
	{
		id: 1,
		version_code: '2026-09-29',
		title: 'City Never Sleeps',
		released_at: '2026-09-29',
		summary: 'Демо: переработка карты, новые герои.',
		source_url: null,
	},
	{
		id: 2,
		version_code: '2026-10-14',
		title: 'Демо-обновление',
		released_at: '2026-10-14',
		summary: 'Демо: правки баланса героев и предметов.',
		source_url: null,
	},
	{
		id: 3,
		version_code: '2026-10-30',
		title: 'Праздничное обновление',
		released_at: '2026-10-30',
		summary: 'Демо: изменены параметры героев и предметов.',
		source_url: null,
	},
]

export const updateChanges: UpdateChange[] = [
	{
		id: 1,
		version_id: 1,
		hero_id: 3,
		item_id: null,
		change_type: 'change',
		description: 'Демо: изменён урон первой способности.',
	},
	{
		id: 2,
		version_id: 1,
		hero_id: null,
		item_id: 12,
		change_type: 'change',
		description: 'Демо: пересмотрен бонус предмета.',
	},
	{
		id: 3,
		version_id: 2,
		hero_id: 1,
		item_id: null,
		change_type: 'nerf',
		description: 'Демо: снижено здоровье.',
	},
	{
		id: 4,
		version_id: 2,
		hero_id: null,
		item_id: 4,
		change_type: 'buff',
		description: 'Демо: увеличен бонус урона.',
	},
	{
		id: 5,
		version_id: 3,
		hero_id: 8,
		item_id: null,
		change_type: 'buff',
		description: 'Демо: повышен урон оружия.',
	},
	{
		id: 6,
		version_id: 3,
		hero_id: null,
		item_id: 6,
		change_type: 'nerf',
		description: 'Демо: снижен бонус урона.',
	},
]

export function getVersion(id: number): GameVersion | undefined {
	return gameVersions.find(v => v.id === id)
}
