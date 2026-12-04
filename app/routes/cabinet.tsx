// app/routes/cabinet.tsx
import { Link } from 'react-router'
import type { Route } from './+types/cabinet'
import { BuildCard } from '~/components/BuildCard'
import { averageRating, buildReviews, builds } from '~/data/builds'
import { heroes } from '~/data/heroes'
import { items } from '~/data/items'
import { glossaryTerms } from '~/data/glossary'
import { getVersion } from '~/data/updates'
import { edits, favorites, users } from '~/data/users'
import type { Edit, EditStatus } from '~/types'

export function meta(_: Route.MetaArgs) {
	return [
		{ title: 'Личный кабинет — WikiLock' },
		{
			name: 'description',
			content: 'Избранное, мои сборки и статусы правок. Демо-данные.',
		},
	]
}

// ДЕМО: текущий пользователь — maxim_stream.
const CURRENT_USER_ID = 3

const EDIT_STATUS: Record<EditStatus, { label: string; cls: string }> = {
	pending: {
		label: 'На модерации',
		cls: 'border-change/40 bg-change/10 text-change',
	},
	approved: { label: 'Принята', cls: 'border-buff/40 bg-buff/10 text-buff' },
	rejected: { label: 'Отклонена', cls: 'border-nerf/40 bg-nerf/10 text-nerf' },
}

function formatDateTime(value: string): string {
	return new Date(value.replace(' ', 'T') + 'Z').toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	})
}

function editTarget(
	edit: Edit,
): { kind: string; name: string; to?: string } | null {
	if (edit.hero_id !== null) {
		const hero = heroes.find(h => h.id === edit.hero_id)
		return hero
			? { kind: 'Герой', name: hero.name_ru, to: `/heroes/${hero.slug}` }
			: null
	}
	if (edit.item_id !== null) {
		const item = items.find(i => i.id === edit.item_id)
		return item ? { kind: 'Предмет', name: item.name_ru } : null
	}
	if (edit.term_id !== null) {
		const term = glossaryTerms.find(t => t.id === edit.term_id)
		return term ? { kind: 'Термин', name: term.term_ru } : null
	}
	return null
}

function Placeholder({ children }: { children: string }) {
	return (
		<p className='rounded-panel border border-line bg-coal-900 p-6 text-bone-300'>
			{children}
		</p>
	)
}

export default function Cabinet() {
	const user = users.find(u => u.id === CURRENT_USER_ID)

	if (!user) {
		return (
			<div className='page space-y-6 py-10'>
				<h1 className='font-display text-3xl text-bone-100'>Личный кабинет</h1>
				<Placeholder>Пользователь не найден.</Placeholder>
			</div>
		)
	}

	const myFavorites = favorites.filter(f => f.user_id === user.id)
	const myBuilds = builds.filter(b => b.author_id === user.id)
	const myEdits = edits
		.filter(e => e.author_id === user.id)
		.sort((a, b) => b.created_at.localeCompare(a.created_at))

	return (
		<div className='page space-y-10 py-10'>
			<header className='space-y-4'>
				<p className='text-sm text-ember-300'>Демо-данные</p>
				<div className='flex items-center gap-4'>
					<span
						aria-hidden='true'
						className='grid size-14 shrink-0 place-items-center rounded-full font-display text-xl font-semibold text-coal-950'
						style={{ backgroundColor: user.avatar_color }}
					>
						{user.nickname.charAt(0).toUpperCase()}
					</span>
					<div>
						<h1 className='font-display text-3xl text-bone-100'>
							{user.nickname}
						</h1>
						<p className='text-sm text-bone-500'>Личный кабинет</p>
					</div>
				</div>
			</header>

			<section aria-labelledby='cab-favorites' className='space-y-4'>
				<h2 id='cab-favorites' className='font-display text-xl text-bone-100'>
					Избранное и подписки
				</h2>
				{myFavorites.length === 0 ? (
					<Placeholder>В избранном пока ничего нет.</Placeholder>
				) : (
					<ul className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
						{myFavorites.map(fav => {
							const hero =
								fav.hero_id !== null
									? heroes.find(h => h.id === fav.hero_id)
									: undefined
							const item =
								fav.item_id !== null
									? items.find(i => i.id === fav.item_id)
									: undefined
							if (!hero && !item) return null
							return (
								<li
									key={fav.id}
									className='flex items-center justify-between gap-3 rounded-card border border-line bg-coal-800 p-4'
								>
									<div className='min-w-0'>
										<p className='text-xs text-bone-500'>
											{hero ? 'Герой' : 'Предмет'}
										</p>
										{hero ? (
											<Link
												to={`/heroes/${hero.slug}`}
												className='font-medium text-ember-400 underline-offset-4 hover:underline'
											>
												{hero.name_ru}
											</Link>
										) : (
											<p className='font-medium text-bone-100'>
												{item?.name_ru}
											</p>
										)}
									</div>
									{fav.is_subscribed === 1 && (
										<span className='shrink-0 rounded-chip border border-ember-400/40 bg-ember-400/10 px-2 py-0.5 text-xs font-medium text-ember-300'>
											Подписка
										</span>
									)}
								</li>
							)
						})}
					</ul>
				)}
			</section>

			<section aria-labelledby='cab-builds' className='space-y-4'>
				<h2 id='cab-builds' className='font-display text-xl text-bone-100'>
					Мои сборки
				</h2>
				{myBuilds.length === 0 ? (
					<Placeholder>Вы ещё не создали ни одной сборки.</Placeholder>
				) : (
					<ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>li>*]:h-full'>
						{myBuilds.map(build => {
							const hero = heroes.find(h => h.id === build.hero_id)
							const version = getVersion(build.game_version_id)
							if (!hero || !version) return null
							return (
								<li key={build.id}>
									<BuildCard
										build={build}
										hero={hero}
										author={user}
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
			</section>

			<section aria-labelledby='cab-edits' className='space-y-4'>
				<h2 id='cab-edits' className='font-display text-xl text-bone-100'>
					Статусы моих правок
				</h2>
				{myEdits.length === 0 ? (
					<Placeholder>Вы ещё не предлагали правок.</Placeholder>
				) : (
					<ul className='space-y-3'>
						{myEdits.map(edit => {
							const target = editTarget(edit)
							const status = EDIT_STATUS[edit.status]
							return (
								<li key={edit.id}>
									<article className='space-y-2 rounded-card border border-line bg-coal-800 p-4'>
										<div className='flex flex-wrap items-center justify-between gap-2'>
											<p className='text-sm'>
												{target ? (
													<>
														<span className='text-bone-500'>
															{target.kind}:{' '}
														</span>
														{target.to ? (
															<Link
																to={target.to}
																className='font-medium text-ember-400 underline-offset-4 hover:underline'
															>
																{target.name}
															</Link>
														) : (
															<span className='font-medium text-bone-100'>
																{target.name}
															</span>
														)}
													</>
												) : (
													<span className='text-bone-500'>Цель не найдена</span>
												)}
											</p>
											<span
												className={`rounded-chip border px-2 py-0.5 text-xs font-medium ${status.cls}`}
											>
												{status.label}
											</span>
										</div>
										<p className='text-sm text-bone-300'>{edit.new_text}</p>
										<p className='text-xs text-bone-500'>
											Отправлена {formatDateTime(edit.created_at)}
											{edit.decided_at && (
												<> · решение {formatDateTime(edit.decided_at)}</>
											)}
										</p>
										{edit.status !== 'pending' && edit.decision_reason && (
											<p className='text-sm text-bone-300'>
												<span className='text-bone-500'>Причина: </span>
												{edit.decision_reason}
											</p>
										)}
									</article>
								</li>
							)
						})}
					</ul>
				)}
			</section>
		</div>
	)
}
