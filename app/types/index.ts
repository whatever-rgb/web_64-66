export type Role = 'user' | 'moderator' | 'admin'
export type ItemCategory = 'weapon' | 'vitality' | 'spirit'
export type ItemCost = 800 | 1600 | 3200 | 6400 | 9999
export type ChangeType = 'buff' | 'nerf' | 'change' | 'new'
export type BuildStatus = 'draft' | 'published' | 'outdated'
export type BuildStage = 'early' | 'mid' | 'late'
export type EditStatus = 'pending' | 'approved' | 'rejected'

export interface User {
	id: number
	nickname: string
	email: string
	password_hash: string | null
	steam_id: string | null
	role: Role
	avatar_color: string
	created_at: string
}
export type PublicUser = Omit<User, 'password_hash'>

export interface GameVersion {
	id: number
	version_code: string
	title: string
	released_at: string
	summary: string
	source_url: string | null
}

export interface Hero {
	id: number
	slug: string
	name_ru: string
	name_en: string
	role: string
	description: string
	lore: string
	image: string
	health: number
	game_version_id: number
	verified_at: string
}

export interface Ability {
	id: number
	hero_id: number
	slot: 1 | 2 | 3 | 4
	name_ru: string
	name_en: string
	description: string | null
	image: string
}

export interface Item {
	id: number
	slug: string
	name_ru: string
	name_en: string
	category: ItemCategory
	cost: ItemCost
	tier: number
	image: string
	stats: string[]
	description: string
	game_version_id: number
	verified_at: string
}

export interface GlossaryTerm {
	id: number
	slug: string
	term_ru: string
	term_en: string
	definition: string
}

export interface UpdateChange {
	id: number
	version_id: number
	hero_id: number | null
	item_id: number | null
	change_type: ChangeType
	description: string
}

export interface Build {
	id: number
	hero_id: number
	game_version_id: number
	author_id: number
	title: string
	description: string
	ability_order: string
	status: BuildStatus
	verified_at: string
	created_at: string
}

export interface BuildItem {
	build_id: number
	item_id: number
	stage: BuildStage
	position: number
}

export interface BuildReview {
	id: number
	build_id: number
	user_id: number
	rating: 1 | 2 | 3 | 4 | 5
	body: string
	created_at: string
}

export interface Edit {
	id: number
	author_id: number
	hero_id: number | null
	item_id: number | null
	term_id: number | null
	old_text: string
	new_text: string
	status: EditStatus
	moderator_id: number | null
	decision_reason: string | null
	created_at: string
	decided_at: string | null
}

export interface Revision {
	id: number
	hero_id: number | null
	item_id: number | null
	term_id: number | null
	body: string
	edit_id: number | null
	created_by: number | null
	created_at: string
}

export interface Favorite {
	id: number
	user_id: number
	hero_id: number | null
	item_id: number | null
	is_subscribed: 0 | 1
	created_at: string
}
