// app/routes/updates.tsx
import type { Route } from './+types/updates'
import { ChangeRow } from '~/components/ChangeRow'
import { heroes } from '~/data/heroes'
import { items } from '~/data/items'
import { gameVersions, updateChanges } from '~/data/updates'

export function meta(_: Route.MetaArgs) {
	return [
		{ title: 'Обновления — WikiLock' },
		{
			name: 'description',
			content:
				'Лента обновлений Deadlock: изменения героев и предметов по версиям. Демо-данные.',
		},
	]
}

function formatDate(iso: string): string {
	return new Date(iso).toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	})
}

const sortedVersions = [...gameVersions].sort((a, b) =>
	b.released_at.localeCompare(a.released_at),
)

export default function Updates() {
	return (
		<div className='page space-y-8 py-10'>
			<header className='space-y-2'>
				<p className='text-sm text-ember-300'>Демо-данные</p>
				<h1 className='font-display text-3xl text-bone-100'>Обновления</h1>
			</header>

			<ol className='space-y-6'>
				{sortedVersions.map((version, index) => {
					const changes = updateChanges
						.filter(c => c.version_id === version.id)
						.sort((a, b) => a.id - b.id)

					return (
						<li key={version.id}>
							<article
								aria-labelledby={`version-${version.id}`}
								className='rounded-panel border border-line bg-coal-900 p-5'
							>
								<header className='space-y-2'>
									<div className='flex flex-wrap items-center gap-x-3 gap-y-1'>
										<h2
											id={`version-${version.id}`}
											className='font-display text-xl text-bone-100'
										>
											{version.title}
										</h2>
										{index === 0 && (
											<span className='rounded-chip border border-ember-400/40 bg-ember-400/10 px-2 py-0.5 text-xs font-medium text-ember-300'>
												Актуальная
											</span>
										)}
									</div>
									<p className='flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-bone-500'>
										<span className='rounded-chip border border-line bg-coal-700 px-1.5 py-0.5 tabular-nums text-bone-100'>
											Версия {version.version_code}
										</span>
										<time dateTime={version.released_at}>
											{formatDate(version.released_at)}
										</time>
									</p>
									<p className='text-sm text-bone-300'>{version.summary}</p>
								</header>

								{changes.length === 0 ? (
									<p className='mt-4 text-sm text-bone-500'>
										Изменений в этой версии нет.
									</p>
								) : (
									<li className='mt-4'>
										{changes.map(change => (
											<ChangeRow
												key={change.id}
												change={change}
												hero={heroes.find(h => h.id === change.hero_id)}
												item={items.find(i => i.id === change.item_id)}
											/>
										))}
									</li>
								)}
							</article>
						</li>
					)
				})}
			</ol>
		</div>
	)
}
