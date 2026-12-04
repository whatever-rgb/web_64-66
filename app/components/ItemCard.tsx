// app/components/ItemCard.tsx
import { VersionBadge } from '~/components/VersionBadge'
import type { GameVersion, Item, ItemCategory, ItemCost } from '~/types'

type Props = {
	item: Item
	version: GameVersion
	isOutdated?: boolean
}

const CATEGORY: Record<ItemCategory, { label: string; tone: string }> = {
	weapon: {
		label: 'Оружие',
		tone: 'border-weapon/40 bg-weapon/10 text-weapon',
	},
	vitality: {
		label: 'Живучесть',
		tone: 'border-vitality/40 bg-vitality/10 text-vitality',
	},
	spirit: { label: 'Дух', tone: 'border-spirit/40 bg-spirit/10 text-spirit' },
}

const TIER: Record<ItemCost, { n: number; roman: string }> = {
	800: { n: 1, roman: 'I' },
	1600: { n: 2, roman: 'II' },
	3200: { n: 3, roman: 'III' },
	6400: { n: 4, roman: 'IV' },
}

export function ItemCard({ item, version, isOutdated = false }: Props) {
	const c = CATEGORY[item.category]
	const tier = TIER[item.cost]

	return (
		<article className='flex flex-col gap-3 rounded-card border border-line bg-coal-800 p-4'>
			<div className='flex items-start gap-3'>
				<span
					aria-hidden='true'
					className={`grid size-11 shrink-0 place-items-center rounded-chip border font-display text-base font-semibold ${c.tone}`}
				>
					{tier.roman}
				</span>
				<div className='min-w-0 flex-1'>
					<h3 className='text-base leading-snug'>{item.name_ru}</h3>
					<p className='text-sm text-bone-500'>{item.name_en}</p>
				</div>
			</div>

			<div className='flex flex-wrap items-center gap-2 text-xs'>
				<span
					className={`rounded-chip border px-2 py-0.5 font-medium ${c.tone}`}
				>
					{c.label}
				</span>
				<span className='text-bone-300'>
					Ярус {tier.n}, {item.cost.toLocaleString('ru-RU')} душ
				</span>
			</div>

			<p className='text-sm text-bone-300'>{item.description}</p>
			<VersionBadge
				version={version}
				verifiedAt={item.verified_at}
				isOutdated={isOutdated}
			/>
		</article>
	)
}
