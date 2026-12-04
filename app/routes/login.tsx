// app/routes/login.tsx
import { useState } from 'react'
import { Link } from 'react-router'
import type { Route } from './+types/login'
import { Button } from '~/components/ui/Button'

export function meta(_: Route.MetaArgs) {
	return [
		{ title: 'Вход — WikiLock' },
		{
			name: 'description',
			content: 'Вход в WikiLock по e-mail или через Steam. Демо-страница.',
		},
	]
}

const INPUT =
	'w-full rounded-chip border border-line bg-coal-900 px-4 py-2 text-bone-100 placeholder:text-bone-500 focus:border-ember-400 focus:outline-none'

export default function Login() {
	const [message, setMessage] = useState('')

	return (
		<div className='page py-10'>
			<div className='mx-auto max-w-md space-y-6'>
				<header className='space-y-2'>
					<p className='text-sm text-ember-300'>Демо-данные</p>
					<h1 className='font-display text-3xl text-bone-100'>Вход</h1>
				</header>

				<form
					onSubmit={e => {
						e.preventDefault()
						setMessage('Демо: вход не реализован')
					}}
					className='space-y-4 rounded-panel border border-line bg-coal-900 p-5'
				>
					<div className='space-y-1'>
						<label htmlFor='login-email' className='text-sm text-bone-300'>
							E-mail
						</label>
						<input
							id='login-email'
							name='email'
							type='email'
							autoComplete='email'
							className={INPUT}
						/>
					</div>
					<div className='space-y-1'>
						<label htmlFor='login-password' className='text-sm text-bone-300'>
							Пароль
						</label>
						<input
							id='login-password'
							name='password'
							type='password'
							autoComplete='current-password'
							className={INPUT}
						/>
					</div>
					<div className='flex flex-wrap gap-3'>
						<Button type='submit'>Войти</Button>
						<Button
							type='button'
							variant='secondary'
							onClick={() => setMessage('Демо: вход не реализован')}
						>
							Войти через Steam
						</Button>
					</div>
					{message && (
						<p role='status' className='text-sm text-ember-300'>
							{message}
						</p>
					)}
				</form>

				<p className='text-sm text-bone-300'>
					Нет аккаунта?{' '}
					<Link
						to='/signup'
						className='text-ember-400 underline-offset-4 hover:underline'
					>
						Зарегистрироваться
					</Link>
				</p>
			</div>
		</div>
	)
}
