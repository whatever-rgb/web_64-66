// app/routes/reference.tsx
import { useState } from 'react'
import type { Route } from './+types/reference'
import { glossaryTerms } from '~/data/glossary'
import { useCatalogFilter } from '~/hooks/useCatalogFilter'
import type { GlossaryTerm } from '~/types'

export function meta(_: Route.MetaArgs) {
	return [
		{ title: 'Справочник — WikiLock' },
		{
			name: 'description',
			content:
				'Глоссарий Deadlock на русском: термины, английские названия и определения. Демо-данные.',
		},
	]
}

const SEARCH_FIELDS: (keyof GlossaryTerm)[] = ['term_ru', 'term_en']

const sortedTerms = [...glossaryTerms].sort((a, b) =>
	a.term_ru.localeCompare(b.term_ru, 'ru'),
)

export default function Reference() {
	const [query, setQuery] = useState('')

	const visible = useCatalogFilter(sortedTerms, {
		query,
		searchFields: SEARCH_FIELDS,
	})

	return (
		<div className='page space-y-6 py-10'>
			<header className='space-y-2'>
				<p className='text-sm text-ember-300'>Демо-данные</p>
				<h1 className='font-display text-3xl text-bone-100'>Справочник</h1>
				<p className='max-w-2xl text-bone-300'>Глоссарий терминов Deadlock.</p>
			</header>

			<div>
				<label htmlFor='term-search' className='sr-only'>
					Поиск термина
				</label>
				<input
					id='term-search'
					type='search'
					value={query}
					onChange={e => setQuery(e.target.value)}
					placeholder='Поиск по русскому или английскому названию'
					className='w-full rounded-chip border border-line bg-coal-900 px-4 py-2 text-bone-100 placeholder:text-bone-500 focus:border-ember-400 focus:outline-none sm:max-w-sm'
				/>
			</div>

			<p className='text-sm text-bone-500'>
				Найдено: {visible.length} из {glossaryTerms.length}
			</p>

			{visible.length === 0 ? (
				<p className='rounded-panel border border-line bg-coal-900 p-6 text-bone-300'>
					Термины не найдены. Измените запрос.
				</p>
			) : (
				<ul className='grid gap-4 sm:grid-cols-2'>
					{visible.map(term => (
						<li key={term.id}>
							<article className='h-full rounded-card border border-line bg-coal-800 p-4'>
								<h2 className='text-base leading-snug'>{term.term_ru}</h2>
								<p className='text-sm text-bone-500'>{term.term_en}</p>
								<p className='mt-3 text-sm text-bone-300'>{term.definition}</p>
							</article>
						</li>
					))}
				</ul>
			)}
		</div>
	)
}
