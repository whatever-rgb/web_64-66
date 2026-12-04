// app/components/ChangeRow.tsx
import { Link } from 'react-router'

import type { ChangeType, Hero, Item, UpdateChange } from '~/types'

type Props = {
	change: UpdateChange
	hero?: Pick<Hero, 'slug' | 'name_ru'>
	item?: Pick<Item, 'slug' | 'name_ru'>
}

const TYPE: Record<ChangeType, { label: string; cls: string }> = {
	buff: { label: 'Усиление', cls: 'bg-buff/15 text-buff' },
	nerf: { label: 'Ослабление', cls: 'bg-nerf/15 text-nerf' },
	change: { label: 'Изменение', cls: 'bg-change/15 text-change' },
	new: { label: 'Новое', cls: 'bg-new/15 text-new' },
}

export function ChangeRow({ change, hero, item }: Props) {
	const t = TYPE[change.change_type]
	const target = hero
		? { to: `/heroes/${hero.slug}`, name: hero.name_ru }
		: item
			? { to: '/items', name: item.name_ru }
			: null

	return (
		<div className='flex flex-col gap-2 border-b border-line py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-4'>
			<span
				className={`w-fit shrink-0 rounded-chip px-2 py-0.5 text-xs font-semibold sm:w-28 sm:text-center ${t.cls}`}
			>
				{t.label}
			</span>
			<p className='text-sm text-bone-300'>
				{target && (
					<Link
						to={target.to}
						className='mr-2 font-semibold text-bone-100 underline-offset-4 hover:text-ember-400 hover:underline'
					>
						{target.name}
					</Link>
				)}
				{change.description}
			</p>
		</div>
	)
}
