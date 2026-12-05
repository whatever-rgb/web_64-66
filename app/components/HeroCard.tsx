import { Link } from 'react-router'
import { heroImage } from '~/assets'

import type { GameVersion, Hero } from '~/types'

type Props = {
	hero: Hero
	version: GameVersion
	isOutdated?: boolean
}

export function HeroCard({ hero }: Props) {
	return (
		<Link
			to={`/heroes/${hero.slug}`}
			className='flex gap-3 rounded-card border border-line bg-coal-800 p-4 transition-colors hover:border-ember-400/60 hover:bg-coal-700'
		>
			<img
				src={heroImage(hero.slug)}
				alt={`Портрет героя: ${hero.name_ru}`}
				width={104}
				height={136}
				loading='lazy'
				decoding='async'
				className='h-[136px] w-[104px] shrink-0 rounded-card bg-coal-950 object-cover object-top'
			/>

			<div className='flex min-w-0 flex-1 flex-col gap-2'>
				<div>
					<h2 className='break-words text-base leading-snug'>{hero.name_ru}</h2>
					<p className='break-words text-sm text-bone-500'>{hero.name_en}</p>
				</div>
				<p>
					<span className='rounded-chip border border-line px-2 py-0.5 text-xs text-bone-300'>
						{hero.role}
					</span>
				</p>
			</div>
		</Link>
	)
}
