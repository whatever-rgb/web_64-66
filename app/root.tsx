// app/root.tsx
import type { ReactNode } from 'react'
import {
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from 'react-router'

import type { Route } from './+types/root'
import './app.css'
import { Button } from '~/components/ui/Button'
import { Footer } from '~/components/Footer'
import { Header } from '~/components/Header'

export const links: Route.LinksFunction = () => [
	{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
	{
		rel: 'preconnect',
		href: 'https://fonts.gstatic.com',
		crossOrigin: 'anonymous',
	},
	{
		rel: 'stylesheet',
		href: 'https://fonts.googleapis.com/css2?family=Golos+Text:wght@400..700&family=Unbounded:wght@500..700&display=swap',
	},
]

export const meta: Route.MetaFunction = () => [
	{ title: 'WikiLock — вики по Deadlock' },
	{
		name: 'description',
		content:
			'Русскоязычная вики по Deadlock: герои, предметы, обновления и сборки. Демо-данные.',
	},
]

export function Layout({ children }: { children: ReactNode }) {
	return (
		<html lang='ru'>
			<head>
				<meta charSet='utf-8' />
				<meta name='viewport' content='width=device-width, initial-scale=1' />
				<meta name='color-scheme' content='dark' />
				<meta name='theme-color' content='#0d0c0b' />
				<Meta />
				<Links />
			</head>
			<body className='flex min-h-dvh flex-col'>
				<a
					href='#main'
					className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-chip focus:bg-ember-400 focus:px-3 focus:py-2 focus:text-coal-950'
				>
					Перейти к содержимому
				</a>
				<Header />
				<main id='main' className='flex-1'>
					{children}
				</main>
				<Footer />
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	)
}

export default function App() {
	return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let heading = 'Что-то пошло не так'
	let details =
		'Произошла непредвиденная ошибка. Обновите страницу или вернитесь на главную.'
	let stack: string | undefined

	if (isRouteErrorResponse(error)) {
		if (error.status === 404) {
			heading = 'Страница не найдена'
			details = 'Такого адреса нет. Проверьте ссылку или вернитесь на главную.'
		} else {
			heading = `Ошибка ${error.status}`
			details = error.statusText || details
		}
	} else if (import.meta.env.DEV && error instanceof Error) {
		details = error.message
		stack = error.stack
	}

	return (
		<section className='mx-auto max-w-page px-4 py-16 sm:px-6'>
			<h1 className='text-2xl sm:text-3xl'>{heading}</h1>
			<p className='mt-3 max-w-prose text-bone-300'>{details}</p>
			<div className='mt-6'>
				<Button to='/'>На главную</Button>
			</div>
			{stack && (
				<pre className='mt-8 w-full overflow-x-auto rounded-card border border-line bg-coal-900 p-4 text-sm text-bone-300'>
					<code>{stack}</code>
				</pre>
			)}
		</section>
	)
}
