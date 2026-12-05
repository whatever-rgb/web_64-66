import { useState } from 'react'
import { abilityImage, heroRender } from '~/assets'
import type { Route } from './+types/hero'
import { BuildCard } from '~/components/BuildCard'
import { ChangeRow } from '~/components/ChangeRow'
import { Button } from '~/components/ui/Button'
import { abilities, getHeroBySlug } from '~/data/heroes'
import { averageRating, buildReviews, builds } from '~/data/builds'
import { getVersion, updateChanges } from '~/data/updates'
import { users } from '~/data/users'

export function loader({ params }: Route.LoaderArgs) {
	const hero = getHeroBySlug(params.slug)
	if (!hero) throw new Response('Not found', { status: 404 })
	return { hero }
}

export function meta({ loaderData }: Route.MetaArgs) {
	if (!loaderData) return [{ title: 'Герой не найден — WikiLock' }]
	const { hero } = loaderData
	return [
		{ title: `${hero.name_ru} — WikiLock` },
		{
			name: 'description',
			content: `${hero.name_ru} (${hero.name_en}): способности, история и сборки.`,
		},
	]
}

type Tab = 'abilities' | 'changes' | 'builds'

const tabs: { id: Tab; label: string }[] = [
	{ id: 'abilities', label: 'Способности' },
	{ id: 'changes', label: 'История изменений' },
	{ id: 'builds', label: 'Сборки' },
]

export default function HeroPage({ loaderData }: Route.ComponentProps) {
	const { hero } = loaderData
	const [tab, setTab] = useState<Tab>('abilities')
	const [newText, setNewText] = useState('')
	const [submitted, setSubmitted] = useState(false)

	const heroAbilities = abilities
		.filter(a => a.hero_id === hero.id)
		.sort((a, b) => a.slot - b.slot)

	const heroChanges = updateChanges
		.filter(c => c.hero_id === hero.id)
		.sort((a, b) => {
			const da = getVersion(a.version_id)?.released_at ?? ''
			const db = getVersion(b.version_id)?.released_at ?? ''
			return db.localeCompare(da) || b.id - a.id
		})

	const heroBuilds = builds.filter(
		b => b.hero_id === hero.id && b.status !== 'draft',
	)

	const canSubmit = newText.trim() !== '' && newText.trim() !== hero.description

	return (
		<div className='page space-y-8 py-10'>
			<header className='hero-spotlight'>
				<div className='hero-spotlight-art'>
					<img
						src={heroRender(hero.slug)}
						alt={`Игровой рендер героя ${hero.name_ru} (${hero.name_en})`}
						width={1100}
						height={889}
						decoding='async'
					/>
				</div>
				<div className='hero-spotlight-content'>
					<p className='hero-spotlight-eyebrow'>Герои Deadlock</p>
					<div>
						<h1 className='hero-spotlight-name'>{hero.name_ru}</h1>
						<p className='hero-spotlight-original'>{hero.name_en}</p>
					</div>
					<div className='hero-spotlight-meta'>
						<span className='hero-spotlight-role'>{hero.role}</span>
						<span className='hero-spotlight-health'><span aria-hidden='true'>✦</span> Здоровье <strong>{hero.health}</strong></span>
					</div>
					<p className='hero-spotlight-description'>{hero.description}</p>
				</div>
			</header>

			{hero.lore && <section className='space-y-3 rounded-panel border border-line bg-coal-900 p-5'><h2 className='font-display text-xl text-bone-100'>История</h2><p className='whitespace-pre-line text-bone-300'>{hero.lore}</p></section>}

			<section>
				<div
					role='tablist'
					aria-label='Разделы героя'
					className='flex gap-1 border-b border-line'
				>
					{tabs.map(t => (
						<button
							key={t.id}
							id={`tab-${t.id}`}
							type='button'
							role='tab'
							aria-selected={tab === t.id}
							aria-controls={`panel-${t.id}`}
							onClick={() => setTab(t.id)}
							className={`-mb-px border-b-2 px-4 py-2 text-sm transition-colors ${
								tab === t.id
									? 'border-ember-400 text-bone-100'
									: 'border-transparent text-bone-500 hover:text-bone-300'
							}`}
						>
							{t.label}
						</button>
					))}
				</div>

				<div
					id={`panel-${tab}`}
					role='tabpanel'
					aria-labelledby={`tab-${tab}`}
					className='mt-4 rounded-panel border border-line bg-coal-900 p-5'
				>
					{tab === 'abilities' &&
						(heroAbilities.length === 0 ? (
							<p className='text-bone-300'>Способности не добавлены.</p>
						) : (
							<ol className='space-y-3'>
								{heroAbilities.map(a => (
									<li key={a.id} className='flex items-center gap-4'>
										<img
											src={abilityImage(hero.slug, a.slot)}
											alt={`Способность ${a.slot}: ${a.name_ru}`}
											width={56}
											height={56}
											loading='lazy'
											decoding='async'
											className='size-14 shrink-0 rounded-card border border-line bg-coal-800 object-contain p-1'
										/>
										<span className='flex size-8 shrink-0 items-center justify-center rounded-chip border border-line font-display text-sm text-ember-300'>
											{a.slot}
										</span>
										<div>
											<p className='text-bone-100'>{a.name_ru}</p>
											<p className='text-sm text-bone-500'>{a.name_en}</p>
											<p className='whitespace-pre-line text-sm text-bone-500'>
												{a.description ?? 'Описание не добавлено.'}
											</p>
										</div>
									</li>
								))}
							</ol>
						))}

					{tab === 'changes' &&
						(heroChanges.length === 0 ? (
							<p className='text-bone-300'>
								Изменений для этого героя пока нет.
							</p>
						) : (
							<ul className='space-y-4'>
								{heroChanges.map(change => {
									const v = getVersion(change.version_id)
									return (
										<li key={change.id}>
											{v && (
												<p className='mb-1 text-xs text-bone-500'>
													{v.title} · {v.released_at}
												</p>
											)}
											<ChangeRow change={change} hero={hero} />
										</li>
									)
								})}
							</ul>
						))}

					{tab === 'builds' &&
						(heroBuilds.length === 0 ? (
							<p className='text-bone-300'>
								Опубликованных сборок для этого героя пока нет.
							</p>
						) : (
							<ul className='grid gap-4 sm:grid-cols-2 [&>li>*]:h-full'>
								{heroBuilds.map(build => {
									const author = users.find(u => u.id === build.author_id)
									const buildVersion = getVersion(build.game_version_id)
									if (!author || !buildVersion) return null
									return (
										<li key={build.id}>
											<BuildCard
												build={build}
												hero={hero}
												author={author}
												version={buildVersion}
												averageRating={averageRating(build.id)}
												reviewCount={
													buildReviews.filter(r => r.build_id === build.id)
														.length
												}
											/>
										</li>
									)
								})}
							</ul>
						))}
				</div>
			</section>

			<section className='space-y-4'>
				<div className='flex items-center gap-3'>
					<h2 className='font-display text-xl text-bone-100'>
						Предложить правку
					</h2>
					<span className='rounded-chip border border-ember-400 px-2 py-0.5 text-xs text-ember-300'>
						демо
					</span>
				</div>
				<form
					onSubmit={e => {
						e.preventDefault()
						if (canSubmit) setSubmitted(true)
					}}
					className='space-y-4 rounded-panel border border-line bg-coal-900 p-5'
				>
					<div className='space-y-1'>
						<label htmlFor='edit-old' className='text-sm text-bone-300'>
							Текущий текст (old_text)
						</label>
						<textarea
							id='edit-old'
							readOnly
							rows={3}
							value={hero.description}
							className='w-full rounded-card border border-line bg-coal-800 px-3 py-2 text-bone-500'
						/>
					</div>
					<div className='space-y-1'>
						<label htmlFor='edit-new' className='text-sm text-bone-300'>
							Новый текст (new_text)
						</label>
						<textarea
							id='edit-new'
							rows={3}
							value={newText}
							onChange={e => {
								setNewText(e.target.value)
								setSubmitted(false)
							}}
							placeholder='Введите исправленное описание'
							className='w-full rounded-card border border-line bg-coal-950 px-3 py-2 text-bone-100 placeholder:text-bone-500 focus:border-ember-400 focus:outline-none'
						/>
					</div>
					<div className='flex flex-wrap items-center gap-4'>
						<Button type='submit' disabled={!canSubmit}>
							Отправить на модерацию
						</Button>
						{submitted && (
							<p role='status' className='text-sm text-ember-300'>
								Демо: правка не отправлена на сервер.
							</p>
						)}
					</div>
				</form>
			</section>
		</div>
	)
}
