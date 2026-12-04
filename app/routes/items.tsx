// app/routes/items.tsx
import { useState } from 'react'
import type { Route } from './+types/items'
import { ItemCard } from '~/components/ItemCard'
import { useCatalogFilter } from '~/hooks/useCatalogFilter'
import { items } from '~/data/items'
import { gameVersions } from '~/data/updates'
import type { ItemCategory, ItemCost } from '~/types'

export function meta(_: Route.MetaArgs) {
	return [
		{ title: 'Предметы — WikiLock' },
		{
			name: 'description',
			content:
				'Каталог предметов Deadlock: фильтры по категории и ярусу, поиск. Демо-данные.',
		},
	]
}

const versionsById = new Map(gameVersions.map(v => [v.id, v]))
const latestVersion = gameVersions.reduce((a, b) =>
	b.released_at > a.released_at ? b : a,
)

const categories: { id: ItemCategory; label: string; active: string }[] = [
	{
		id: 'weapon',
		label: 'Оружие',
		active: 'border-weapon bg-weapon/10 text-weapon',
	},
	{
		id: 'vitality',
		label: 'Живучесть',
		active: 'border-vitality bg-vitality/10 text-vitality',
	},
	{
		id: 'spirit',
		label: 'Дух',
		active: 'border-spirit bg-spirit/10 text-spirit',
	},
]

const costs: ItemCost[] = [800, 1600, 3200, 6400]

const activeDefault = 'border-ember-400 bg-ember-400/10 text-bone-100'

function FilterChip({
	active,
	activeClass = activeDefault,
	onClick,
	children,
}: {
	active: boolean
	activeClass?: string
	onClick: () => void
	children: React.ReactNode
}) {
	return (
		<button
			type='button'
			aria-pressed={active}
			onClick={onClick}
			className={`rounded-chip border px-3 py-1 text-sm transition-colors ${
				active ? activeClass : 'border-line text-bone-300 hover:border-bone-500'
			}`}
		>
			{children}
		</button>
	)
}

export default function Items() {
	const [query, setQuery] = useState('')
	const [category, setCategory] = useState<ItemCategory | ''>('')
	const [cost, setCost] = useState<ItemCost | ''>('')

	const visible = useCatalogFilter(items, {
		query,
		searchFields: ['name_ru', 'name_en', 'description'],
		filters: { category, cost },
	})

	return (
		<div className='page space-y-6 py-10'>
			<header className='space-y-2'>
				<p className='text-sm text-ember-300'>Демо-данные</p>
				<h1 className='font-display text-3xl text-bone-100'>Предметы</h1>
			</header>

			<div className='space-y-4'>
				<div>
					<label htmlFor='item-search' className='sr-only'>
						Поиск предмета
					</label>
					<input
						id='item-search'
						type='search'
						value={query}
						onChange={e => setQuery(e.target.value)}
						placeholder='Поиск по названию или описанию'
						className='w-full rounded-chip border border-line bg-coal-900 px-4 py-2 text-bone-100 placeholder:text-bone-500 focus:border-ember-400 focus:outline-none sm:max-w-sm'
					/>
				</div>

				<div
					className='flex flex-wrap items-center gap-2'
					role='group'
					aria-label='Фильтр по категории'
				>
					<span className='mr-1 text-sm text-bone-500'>Категория:</span>
					<FilterChip active={category === ''} onClick={() => setCategory('')}>
						Все
					</FilterChip>
					{categories.map(c => (
						<FilterChip
							key={c.id}
							active={category === c.id}
							activeClass={c.active}
							onClick={() => setCategory(c.id)}
						>
							{c.label}
						</FilterChip>
					))}
				</div>

				<div
					className='flex flex-wrap items-center gap-2'
					role='group'
					aria-label='Фильтр по ярусу'
				>
					<span className='mr-1 text-sm text-bone-500'>Ярус (стоимость):</span>
					<FilterChip active={cost === ''} onClick={() => setCost('')}>
						Все
					</FilterChip>
					{costs.map(c => (
						<FilterChip key={c} active={cost === c} onClick={() => setCost(c)}>
							{c}
						</FilterChip>
					))}
				</div>
			</div>

			<p className='text-sm text-bone-500'>
				Найдено: {visible.length} из {items.length}
			</p>

			{visible.length === 0 ? (
				<p className='rounded-panel border border-line bg-coal-900 p-6 text-bone-300'>
					Предметы не найдены. Измените запрос или сбросьте фильтры.
				</p>
			) : (
				<ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>li>*]:h-full'>
					{visible.map(item => {
						const version = versionsById.get(item.game_version_id)
						if (!version) return null
						return (
							<li key={item.id}>
								<ItemCard
									item={item}
									version={version}
									isOutdated={version.id !== latestVersion.id}
								/>
							</li>
						)
					})}
				</ul>
			)}
		</div>
	)
}
