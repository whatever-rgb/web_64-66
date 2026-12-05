import { itemImage } from '~/assets'
import type { GameVersion, Item, ItemCategory } from '~/types'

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

export function ItemCard({ item }: Props) {
	const c = CATEGORY[item.category]

	return (
		<article className='flex flex-col gap-3 rounded-card border border-line bg-coal-800 p-4'>
			<div className='flex items-start gap-3'>
				<img
					src={itemImage(item.slug)}
					alt={`Иконка предмета: ${item.name_ru}`}
					width={48}
					height={48}
					loading='lazy'
					decoding='async'
					className={`size-12 shrink-0 rounded-chip border object-contain p-1 ${c.tone}`}
				/>
				<div className='min-w-0 flex-1'>
					<h2 className='text-base leading-snug'>{item.name_ru}</h2>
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
					{item.cost === 9999 ? 'Легендарный · Street Brawl' : `Ярус ${item.tier}, ${item.cost.toLocaleString('ru-RU')} душ`}
				</span>
			</div>

			<p className='whitespace-pre-line text-sm text-bone-300'>{item.description}</p>
			{item.stats.length > 0 && <ul className='space-y-1 text-xs text-bone-500'>{item.stats.map(stat => <li key={stat}>{stat}</li>)}</ul>}

		</article>
	)
}
