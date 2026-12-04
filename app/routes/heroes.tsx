// app/routes/heroes.tsx
import { useState } from 'react'
import type { Route } from './+types/heroes'
import { HeroCard } from '~/components/HeroCard'
import { useCatalogFilter } from '~/hooks/useCatalogFilter'
import { heroes } from '~/data/heroes'
import { gameVersions } from '~/data/updates'

export function meta(_: Route.MetaArgs) {
	return [
		{ title: 'Герои — WikiLock' },
		{
			name: 'description',
			content:
				'Каталог героев Deadlock с фильтром по роли и поиском. Демо-данные.',
		},
	]
}

const versionsById = new Map(gameVersions.map(v => [v.id, v]))
const latestVersion = gameVersions.reduce((a, b) =>
	b.released_at > a.released_at ? b : a,
)
const roles = [...new Set(heroes.map(h => h.role))]

function FilterChip({
	active,
	onClick,
	children,
}: {
	active: boolean
	onClick: () => void
	children: React.ReactNode
}) {
	return (
		<button
			type='button'
			aria-pressed={active}
			onClick={onClick}
			className={`rounded-chip border px-3 py-1 text-sm transition-colors ${
				active
					? 'border-ember-400 bg-ember-400/10 text-bone-100'
					: 'border-line text-bone-300 hover:border-bone-500'
			}`}
		>
			{children}
		</button>
	)
}

export default function Heroes() {
	const [query, setQuery] = useState('')
	const [role, setRole] = useState('')

	const visible = useCatalogFilter(heroes, {
		query,
		searchFields: ['name_ru', 'name_en', 'role'],
		filters: { role },
	})

	return (
		<div className='page space-y-6 py-10'>
			<header className='space-y-2'>
				<p className='text-sm text-ember-300'>Демо-данные</p>
				<h1 className='font-display text-3xl text-bone-100'>Герои</h1>
			</header>

			<div className='space-y-4'>
				<div>
					<label htmlFor='hero-search' className='sr-only'>
						Поиск героя
					</label>
					<input
						id='hero-search'
						type='search'
						value={query}
						onChange={e => setQuery(e.target.value)}
						placeholder='Поиск по имени или роли'
						className='w-full rounded-chip border border-line bg-coal-900 px-4 py-2 text-bone-100 placeholder:text-bone-500 focus:border-ember-400 focus:outline-none sm:max-w-sm'
					/>
				</div>
				<div
					className='flex flex-wrap gap-2'
					role='group'
					aria-label='Фильтр по роли'
				>
					<FilterChip active={role === ''} onClick={() => setRole('')}>
						Все роли
					</FilterChip>
					{roles.map(r => (
						<FilterChip key={r} active={role === r} onClick={() => setRole(r)}>
							{r}
						</FilterChip>
					))}
				</div>
			</div>

			<p className='text-sm text-bone-500'>
				Найдено: {visible.length} из {heroes.length}
			</p>

			{visible.length === 0 ? (
				<p className='rounded-panel border border-line bg-coal-900 p-6 text-bone-300'>
					Герои не найдены. Измените запрос или сбросьте фильтр.
				</p>
			) : (
				<ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [&>li>*]:h-full'>
					{visible.map(hero => {
						const version = versionsById.get(hero.game_version_id)
						if (!version) return null
						return (
							<li key={hero.id}>
								<HeroCard
									hero={hero}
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
