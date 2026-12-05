import { Link } from 'react-router'
import { heroImage } from '~/assets'

import { VersionBadge } from '~/components/VersionBadge'
import type { Build, BuildStatus, GameVersion, Hero, PublicUser } from '~/types'

type Props = {
	build: Build 
	hero: Pick<Hero, 'slug' | 'name_ru'>
	author: Pick<PublicUser, 'nickname' | 'avatar_color'>
	version: GameVersion
	averageRating: number | null
	reviewCount: number
}

const STATUS_CHIP: Record<
	Exclude<BuildStatus, 'outdated'>,
	{ label: string; cls: string }
> = {
	draft: { label: 'Черновик', cls: 'border-line text-bone-300' },
	published: {
		label: 'Опубликована',
		cls: 'border-ember-400/40 bg-ember-400/10 text-ember-300',
	},
}

function reviewsLabel(n: number): string {
	const m10 = n % 10
	const m100 = n % 100
	if (m10 === 1 && m100 !== 11) return `${n} оценка`
	if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} оценки`
	return `${n} оценок`
}

export function BuildCard({
	build,
	hero,
	author,
	version,
	averageRating,
	reviewCount,
}: Props) {
	const chip = build.status === 'outdated' ? null : STATUS_CHIP[build.status]
	const avg =
		averageRating === null
			? null
			: averageRating.toLocaleString('ru-RU', {
					minimumFractionDigits: 1,
					maximumFractionDigits: 1,
				})

	return (
		<article className='flex flex-col gap-3 rounded-card border border-line bg-coal-800 p-4'>
			<div className='flex items-start justify-between gap-3'>
				<h2 className='text-base leading-snug'>{build.title}</h2>
				{chip && (
					<span
						className={`shrink-0 rounded-chip border px-2 py-0.5 text-xs font-medium ${chip.cls}`}
					>
						{chip.label}
					</span>
				)}
			</div>

			<div className='flex flex-wrap items-center gap-x-4 gap-y-2 text-sm'>
				<Link
					to={`/heroes/${hero.slug}`}
					className='inline-flex items-center gap-2 font-medium text-ember-400 underline-offset-4 hover:underline'
				>
					<img
						src={heroImage(hero.slug)}
						alt={`Герой сборки: ${hero.name_ru}`}
						width={36}
						height={36}
						loading='lazy'
						decoding='async'
						className='size-9 rounded-chip object-cover object-top'
					/>
					{hero.name_ru}
				</Link>
				<span className='flex items-center gap-2 text-bone-300'>
					<span
						aria-hidden='true'
						className='grid size-6 place-items-center rounded-full text-xs font-semibold text-coal-950'
						style={{ backgroundColor: author.avatar_color }}
					>
						{author.nickname.charAt(0).toUpperCase()}
					</span>
					{author.nickname}
				</span>
			</div>

			<p className='line-clamp-2 text-sm text-bone-300'>{build.description}</p>

			<p className='flex items-center gap-1.5 text-sm'>
				{avg === null ? (
					<span className='text-bone-500'>Оценок пока нет</span>
				) : (
					<>
						<span className='sr-only'>Средняя оценка</span>
						<span aria-hidden='true' className='text-ember-400'>
							★
						</span>
						<span className='font-semibold tabular-nums text-bone-100'>
							{avg}
						</span>
						<span className='sr-only'>из 5,</span>
						<span className='text-bone-500'>({reviewsLabel(reviewCount)})</span>
					</>
				)}
			</p>

			<VersionBadge
				version={version}
				verifiedAt={build.verified_at}
				isOutdated={build.status === 'outdated'}
			/>
		</article>
	)
}
