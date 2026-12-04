import { Link } from 'react-router'

import { VersionBadge } from '~/components/VersionBadge'
import type { GameVersion, Hero } from '~/types'

type Props = {
	hero: Hero
	version: GameVersion
	isOutdated?: boolean
}

function hueFrom(text: string): number {
	let h = 0
	for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) % 360
	return h
}

export function HeroCard({ hero, version, isOutdated = false }: Props) {
	const hue = hueFrom(hero.slug)

	return (
		<Link
			to={`/heroes/${hero.slug}`}
			className='flex gap-4 rounded-card border border-line bg-coal-800 p-4 transition-colors hover:border-ember-400/60 hover:bg-coal-700'
		>
			<div
				aria-hidden='true'
				className='grid size-14 shrink-0 place-items-center rounded-card font-display text-lg font-semibold text-bone-100'
				style={{
					backgroundImage: `linear-gradient(145deg, hsl(${hue} 55% 36%), hsl(${(hue + 50) % 360} 60% 16%))`,
				}}
			>
				{hero.name_ru.slice(0, 2)}
			</div>

			<div className='flex min-w-0 flex-1 flex-col gap-2'>
				<div>
					<h3 className='text-base leading-snug'>{hero.name_ru}</h3>
					<p className='text-sm text-bone-500'>{hero.name_en}</p>
				</div>
				<p>
					<span className='rounded-chip border border-line px-2 py-0.5 text-xs text-bone-300'>
						{hero.role}
					</span>
				</p>
				<p className='line-clamp-2 text-sm text-bone-300'>{hero.description}</p>
				<VersionBadge
					version={version}
					verifiedAt={hero.verified_at}
					isOutdated={isOutdated}
				/>
			</div>
		</Link>
	)
}
