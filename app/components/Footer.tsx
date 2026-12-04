// app/components/Footer.tsx
import { Link } from 'react-router'

import { LogoMark } from '~/components/Header'

const LINKS = [
	{ to: '/heroes', label: 'Герои' },
	{ to: '/items', label: 'Предметы' },
	{ to: '/updates', label: 'Обновления' },
	{ to: '/builds', label: 'Сборки' },
	{ to: '/reference', label: 'Справочник' },
	{ to: '/cabinet', label: 'Личный кабинет' },
]

export function Footer() {
	return (
		<footer className='mt-16 border-t border-line bg-coal-900'>
			<div className='mx-auto grid max-w-page gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto]'>
				<div className='max-w-sm'>
					<Link
						to='/'
						className='flex items-center gap-2 font-display text-base font-semibold'
					>
						<LogoMark />
						WikiLock
					</Link>
					<p className='mt-3 text-sm text-bone-300'>
						Русскоязычная вики по Deadlock с отметкой версии игры у каждой
						статьи.
					</p>
				</div>
				<nav aria-label='Разделы сайта'>
					<ul className='grid grid-cols-2 gap-x-8 gap-y-2 text-sm sm:grid-cols-3 md:grid-cols-2'>
						{LINKS.map(l => (
							<li key={l.to}>
								<Link
									to={l.to}
									className='text-bone-300 transition-colors hover:text-ember-400'
								>
									{l.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>
			<div className='border-t border-line'>
				<p className='mx-auto max-w-page px-4 py-4 text-xs text-bone-500 sm:px-6'>
					Демо-данные; материалы Valve принадлежат Valve.
				</p>
			</div>
		</footer>
	)
}
