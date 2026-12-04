// app/routes/builds.tsx
import { useState } from 'react'
import type { Route } from './+types/builds'
import { BuildCard } from '~/components/BuildCard'
import { averageRating, buildReviews, builds } from '~/data/builds'
import { heroes } from '~/data/heroes'
import { getVersion } from '~/data/updates'
import { users } from '~/data/users'
import { useCatalogFilter } from '~/hooks/useCatalogFilter'

export function meta(_: Route.MetaArgs) {
	return [
		{ title: 'Сборки — WikiLock' },
		{
			name: 'description',
			content:
				'Сборки сообщества для героев Deadlock: оценки, статусы, фильтры. Демо-данные.',
		},
	]
}

type CatalogStatus = 'published' | 'outdated'

// Черновики в каталоге не показываем.
const catalogBuilds = builds.filter(b => b.status !== 'draft')

const catalogHeroes = heroes.filter(h =>
	catalogBuilds.some(b => b.hero_id === h.id),
)

const statuses: { id: CatalogStatus; label: string }[] = [
	{ id: 'published', label: 'Опубликованные' },
	{ id: 'outdated', label: 'Устаревшие' },
]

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

export default function Builds() {
	const [heroId, setHeroId] = useState<number | ''>('')
	const [status, setStatus] = useState<CatalogStatus | ''>('')

	const visible = useCatalogFilter(catalogBuilds, {
		filters: { hero_id: heroId, status },
	})

	return (
		<div className='page space-y-6 py-10'>
			<header className='space-y-2'>
				<p className='text-sm text-ember-300'>Демо-данные</p>
				<h1 className='font-display text-3xl text-bone-100'>Сборки</h1>
			</header>

			<div className='space-y-4'>
				<div className='flex flex-wrap items-center gap-2'>
					<label htmlFor='build-hero' className='mr-1 text-sm text-bone-500'>
						Герой:
					</label>
					<select
						id='build-hero'
						value={heroId}
						onChange={e =>
							setHeroId(e.target.value === '' ? '' : Number(e.target.value))
						}
						className='rounded-chip border border-line bg-coal-900 px-3 py-2 text-sm text-bone-100 focus:border-ember-400 focus:outline-none'
					>
						<option value=''>Все герои</option>
						{catalogHeroes.map(h => (
							<option key={h.id} value={h.id}>
								{h.name_ru}
							</option>
						))}
					</select>
				</div>

				<div
					className='flex flex-wrap items-center gap-2'
					role='group'
					aria-label='Фильтр по статусу'
				>
					<span className='mr-1 text-sm text-bone-500'>Статус:</span>
					<FilterChip active={status === ''} onClick={() => setStatus('')}>
						Все
					</FilterChip>
					{statuses.map(s => (
						<FilterChip
							key={s.id}
							active={status === s.id}
							onClick={() => setStatus(s.id)}
						>
							{s.label}
						</FilterChip>
					))}
				</div>
			</div>

			<p className='text-sm text-bone-500'>
				Найдено: {visible.length} из {catalogBuilds.length}
			</p>

			{visible.length === 0 ? (
				<p className='rounded-panel border border-line bg-coal-900 p-6 text-bone-300'>
					Сборки не найдены. Измените или сбросьте фильтры.
				</p>
			) : (
				<ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>li>*]:h-full'>
					{visible.map(build => {
						const hero = heroes.find(h => h.id === build.hero_id)
						const author = users.find(u => u.id === build.author_id)
						const version = getVersion(build.game_version_id)
						if (!hero || !author || !version) return null
						return (
							<li key={build.id}>
								<BuildCard
									build={build}
									hero={hero}
									author={author}
									version={version}
									averageRating={averageRating(build.id)}
									reviewCount={
										buildReviews.filter(r => r.build_id === build.id).length
									}
								/>
							</li>
						)
					})}
				</ul>
			)}
		</div>
	)
}
