// app/routes/signup.tsx
import { useState } from 'react'
import { Link } from 'react-router'
import type { Route } from './+types/signup'
import { Button } from '~/components/ui/Button'

export function meta(_: Route.MetaArgs) {
	return [
		{ title: 'Регистрация — WikiLock' },
		{
			name: 'description',
			content: 'Регистрация в WikiLock. Демо-страница.',
		},
	]
}

const MIN_PASSWORD = 8

type Values = {
	nickname: string
	email: string
	password: string
	confirm: string
}
type Errors = Partial<Record<keyof Values, string>>

const EMPTY: Values = { nickname: '', email: '', password: '', confirm: '' }

function validate(v: Values): Errors {
	const errors: Errors = {}
	if (v.nickname.trim() === '') errors.nickname = 'Введите никнейм.'
	if (v.email.trim() === '') errors.email = 'Введите e-mail.'
	if (v.password === '') errors.password = 'Введите пароль.'
	else if (v.password.length < MIN_PASSWORD)
		errors.password = `Пароль должен быть не короче ${MIN_PASSWORD} символов.`
	if (v.confirm === '') errors.confirm = 'Повторите пароль.'
	else if (v.confirm !== v.password) errors.confirm = 'Пароли не совпадают.'
	return errors
}

const INPUT =
	'w-full rounded-chip border bg-coal-900 px-4 py-2 text-bone-100 placeholder:text-bone-500 focus:border-ember-400 focus:outline-none'

function Field({
	id,
	label,
	type = 'text',
	autoComplete,
	value,
	error,
	onChange,
}: {
	id: string
	label: string
	type?: string
	autoComplete: string
	value: string
	error?: string
	onChange: (value: string) => void
}) {
	const errorId = `${id}-error`
	return (
		<div className='space-y-1'>
			<label htmlFor={id} className='text-sm text-bone-300'>
				{label}
			</label>
			<input
				id={id}
				name={id}
				type={type}
				autoComplete={autoComplete}
				value={value}
				onChange={e => onChange(e.target.value)}
				aria-invalid={error ? true : undefined}
				aria-describedby={error ? errorId : undefined}
				className={`${INPUT} ${error ? 'border-nerf' : 'border-line'}`}
			/>
			{error && (
				<p id={errorId} className='text-sm text-nerf'>
					{error}
				</p>
			)}
		</div>
	)
}

export default function Signup() {
	const [values, setValues] = useState<Values>(EMPTY)
	const [errors, setErrors] = useState<Errors>({})
	const [done, setDone] = useState(false)

	const set = (key: keyof Values) => (value: string) => {
		setValues(prev => ({ ...prev, [key]: value }))
		setDone(false)
	}

	return (
		<div className='page py-10'>
			<div className='mx-auto max-w-md space-y-6'>
				<header className='space-y-2'>
					<p className='text-sm text-ember-300'>Демо-данные</p>
					<h1 className='font-display text-3xl text-bone-100'>Регистрация</h1>
				</header>

				<form
					noValidate
					onSubmit={e => {
						e.preventDefault()
						const found = validate(values)
						setErrors(found)
						setDone(Object.keys(found).length === 0)
					}}
					className='space-y-4 rounded-panel border border-line bg-coal-900 p-5'
				>
					<Field
						id='signup-nickname'
						label='Никнейм'
						autoComplete='username'
						value={values.nickname}
						error={errors.nickname}
						onChange={set('nickname')}
					/>
					<Field
						id='signup-email'
						label='E-mail'
						type='email'
						autoComplete='email'
						value={values.email}
						error={errors.email}
						onChange={set('email')}
					/>
					<Field
						id='signup-password'
						label='Пароль'
						type='password'
						autoComplete='new-password'
						value={values.password}
						error={errors.password}
						onChange={set('password')}
					/>
					<Field
						id='signup-confirm'
						label='Подтверждение пароля'
						type='password'
						autoComplete='new-password'
						value={values.confirm}
						error={errors.confirm}
						onChange={set('confirm')}
					/>
					<div className='flex flex-wrap items-center gap-4'>
						<Button type='submit'>Зарегистрироваться</Button>
						{done && (
							<p role='status' className='text-sm text-ember-300'>
								Демо: регистрация не реализована
							</p>
						)}
					</div>
				</form>

				<p className='text-sm text-bone-300'>
					Уже есть аккаунт?{' '}
					<Link
						to='/login'
						className='text-ember-400 underline-offset-4 hover:underline'
					>
						Войти
					</Link>
				</p>
			</div>
		</div>
	)
}
