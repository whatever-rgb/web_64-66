// app/components/Header.tsx
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { Button } from '~/components/ui/Button'
import type { PublicUser } from '~/types'

const NAV = [
	{ to: '/heroes', label: 'Герои' },
	{ to: '/items', label: 'Предметы' },
	{ to: '/updates', label: 'Обновления' },
	{ to: '/builds', label: 'Сборки' },
	{ to: '/reference', label: 'Справочник' },
]

export function LogoMark({ className = 'size-6' }: { className?: string }) {
	return (
		<svg
			viewBox='0 0 24 24'
			className={`${className} text-ember-400`}
			fill='none'
			stroke='currentColor'
			strokeWidth='2'
			strokeLinejoin='round'
			aria-hidden='true'
		>
			<path d='M12 2.5 21.5 12 12 21.5 2.5 12Z' />
			<circle cx='12' cy='12' r='2.5' fill='currentColor' stroke='none' />
		</svg>
	)
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
	`block rounded-chip px-3 py-2 text-sm font-medium transition-colors ${
		isActive
			? 'bg-ember-400/10 text-ember-400'
			: 'text-bone-300 hover:bg-coal-700 hover:text-bone-100'
	}`

export function Header({ user = null }: { user?: PublicUser | null }) {
	const [open, setOpen] = useState(false)
	const { pathname } = useLocation()

	useEffect(() => {
		setOpen(false)
	}, [pathname])

	useEffect(() => {
		if (!open) return
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setOpen(false)
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [open])

	return (
		<header className='sticky top-0 z-40 border-b border-line bg-coal-950/85 backdrop-blur'>
			<div className='mx-auto flex h-14 max-w-page items-center gap-2 px-4 sm:px-6'>
				<Link
					to='/'
					className='flex items-center gap-2 font-display text-base font-semibold'
				>
					<LogoMark />
					WikiLock
				</Link>

				<button
					type='button'
					className='ml-auto grid size-10 place-items-center rounded-chip text-bone-100 transition-colors hover:bg-coal-700 md:hidden'
					aria-expanded={open}
					aria-controls='site-menu'
					aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
					onClick={() => setOpen(v => !v)}
				>
					<svg
						viewBox='0 0 24 24'
						className='size-6'
						fill='none'
						stroke='currentColor'
						strokeWidth='2'
						strokeLinecap='round'
						aria-hidden='true'
					>
						{open ? (
							<path d='M6 6l12 12M18 6 6 18' />
						) : (
							<path d='M4 7h16M4 12h16M4 17h16' />
						)}
					</svg>
				</button>

				<div
					id='site-menu'
					className={`${
						open ? 'flex' : 'hidden'
					} absolute inset-x-0 top-full flex-col gap-4 border-b border-line bg-coal-900 p-4 md:static md:flex md:flex-1 md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
				>
					<nav aria-label='Основная навигация' className='md:ml-4'>
						<ul className='flex flex-col gap-1 md:flex-row'>
							{NAV.map(n => (
								<li key={n.to}>
									<NavLink to={n.to} className={linkClass}>
										{n.label}
									</NavLink>
								</li>
							))}
						</ul>
					</nav>

					<div className='flex items-center gap-2 md:ml-auto'>
						{user ? (
							<NavLink to='/cabinet' className={linkClass}>
								<span className='flex items-center gap-2'>
									<span
										aria-hidden='true'
										className='grid size-6 place-items-center rounded-full text-xs font-semibold text-coal-950'
										style={{ backgroundColor: user.avatar_color }}
									>
										{user.nickname.charAt(0).toUpperCase()}
									</span>
									Кабинет
								</span>
							</NavLink>
						) : (
							<>
								<Button to='/login' variant='secondary'>
									Войти
								</Button>
								<Button to='/signup'>Регистрация</Button>
							</>
						)}
					</div>
				</div>
			</div>
		</header>
	)
}
