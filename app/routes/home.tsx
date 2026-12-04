// app/routes/home.tsx
import { Link } from 'react-router'
import type { Route } from './+types/home'
import { Button } from '~/components/ui/Button'
import { ChangeRow } from '~/components/ChangeRow'
import { HeroCard } from '~/components/HeroCard'
import { heroes } from '~/data/heroes'
import { items } from '~/data/items'
import { builds } from '~/data/builds'
import { favorites } from '~/data/users'
import { gameVersions, getVersion, updateChanges } from '~/data/updates'

export function meta(_: Route.MetaArgs) {
	return [
		{ title: 'WikiLock — вики по Deadlock на русском' },
		{
			name: 'description',
			content:
				'Герои, предметы, обновления и сборки Deadlock на русском языке. Демо-данные.',
		},
	]
}

const latestVersion = gameVersions.reduce((a, b) =>
	b.released_at > a.released_at ? b : a,
)

const latestChanges = [...updateChanges]
	.sort((a, b) => {
		const da = getVersion(a.version_id)?.released_at ?? ''
		const db = getVersion(b.version_id)?.released_at ?? ''
		return db.localeCompare(da) || b.id - a.id
	})
	.slice(0, 4)

// Популярность = число добавлений в избранное + число опубликованных сборок.
const popularHeroes = heroes
	.map(hero => ({
		hero,
		score:
			favorites.filter(f => f.hero_id === hero.id).length +
			builds.filter(b => b.hero_id === hero.id && b.status === 'published')
				.length,
	}))
	.sort((a, b) => b.score - a.score || a.hero.id - b.hero.id)
	.slice(0, 4)
	.map(x => x.hero)

const quickLinks = [
	{ to: '/heroes', title: 'Герои', text: 'Каталог героев и их способности' },
	{ to: '/items', title: 'Предметы', text: 'Категории и ярусы предметов' },
	{ to: '/updates', title: 'Обновления', text: 'Лента изменений баланса' },
	{ to: '/builds', title: 'Сборки', text: 'Сборки сообщества и оценки' },
	{ to: '/reference', title: 'Справочник', text: 'Глоссарий и краткие статьи' },
]

export default function Home() {
	return (
		<div className='page space-y-12 py-10'>
			<section className='space-y-4'>
				<p className='text-sm text-ember-300'>Демо-данные</p>
				<h1 className='font-display text-3xl text-bone-100 sm:text-4xl'>
					WikiLock
				</h1>
				<p className='max-w-2xl text-bone-300'>
					Вики по Deadlock на русском: герои, предметы, обновления и сборки.
					Каждая статья помечена версией игры и датой проверки.
				</p>
				<div className='flex flex-wrap gap-3'>
					<Button to='/heroes'>Каталог героев</Button>
					<Button to='/updates' variant='secondary'>
						Последние обновления
					</Button>
				</div>
			</section>

			<section className='space-y-4'>
				<div className='flex items-baseline justify-between gap-4'>
					<h2 className='font-display text-xl text-bone-100'>
						Последние обновления
					</h2>
					<Link
						to='/updates'
						className='text-sm text-ember-400 hover:text-ember-300'
					>
						Все обновления
					</Link>
				</div>
				<p className='text-sm text-bone-500'>
					Актуальная версия: {latestVersion.title} ({latestVersion.version_code}
					)
				</p>
				<ul className='space-y-2'>
					{latestChanges.map(change => (
						<li key={change.id}>
							<ChangeRow
								change={change}
								hero={heroes.find(h => h.id === change.hero_id)}
								item={items.find(i => i.id === change.item_id)}
							/>
						</li>
					))}
				</ul>
			</section>

			<section className='space-y-4'>
				<div className='flex items-baseline justify-between gap-4'>
					<h2 className='font-display text-xl text-bone-100'>
						Популярные герои
					</h2>
					<Link
						to='/heroes'
						className='text-sm text-ember-400 hover:text-ember-300'
					>
						Все герои
					</Link>
				</div>
				<ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [&>li>*]:h-full'>
					{popularHeroes.map(hero => {
						const version = getVersion(hero.game_version_id)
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
			</section>

			<section className='space-y-4'>
				<h2 className='font-display text-xl text-bone-100'>Быстрые ссылки</h2>
				<ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
					{quickLinks.map(link => (
						<li key={link.to}>
							<Link
								to={link.to}
								className='block rounded-card border border-line bg-coal-900 p-4 transition-colors hover:border-ember-400'
							>
								<span className='font-display text-bone-100'>{link.title}</span>
								<span className='mt-1 block text-sm text-bone-500'>
									{link.text}
								</span>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</div>
	)
}
