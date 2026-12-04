// app/components/ui/Button.tsx
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

type Common = {
	variant?: 'primary' | 'secondary'
	className?: string
	children: ReactNode
}

type AsButton = Common &
	Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
		to?: undefined
	}

type AsLink = Common &
	Omit<LinkProps, 'className' | 'children' | 'to'> & { to: string }

export type ButtonProps = AsButton | AsLink

const BASE =
	'inline-flex items-center justify-center gap-2 rounded-chip px-4 py-2 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50'

const VARIANT = {
	primary: 'bg-ember-400 text-coal-950 hover:bg-ember-300 active:bg-ember-500',
	secondary:
		'border border-line bg-coal-800 text-bone-100 hover:border-ember-400/60 hover:bg-coal-700',
}

export function Button(props: ButtonProps) {
	const cls = `${BASE} ${VARIANT[props.variant ?? 'primary']} ${props.className ?? ''}`

	if (props.to !== undefined) {
		const { variant: _v, className: _c, children, ...rest } = props
		return (
			<Link {...rest} className={cls}>
				{children}
			</Link>
		)
	}

	const {
		variant: _v,
		className: _c,
		children,
		to: _t,
		type = 'button',
		...rest
	} = props
	return (
		<button type={type} {...rest} className={cls}>
			{children}
		</button>
	)
}
