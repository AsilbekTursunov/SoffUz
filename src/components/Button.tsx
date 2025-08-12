import { cn } from '@/lib/utils'
import React, { type ReactNode } from 'react'

interface IButton extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	btn?: 'primary' | 'outline'
	children: ReactNode
}

const Button = ({ btn, className, children, ...props }: IButton) => {
	switch (btn) {
		case 'primary':
			return (
				<button
					{...props}
					className={cn(
						'bg-greenPrimary font-poppins font-semibold cursor-pointer text-white text-base px-6 py-2.5 rounded-sm',
						className
					)}
				>
					{children}
				</button>
			)
		case 'outline':
			return (
				<button
					{...props}
					className={cn(
						' text-[15px] p-3 font-poppins font-normal cursor-pointer text-neutral-950 border border-greenSecondary rounded-xl',
						className
					)}
				>
					{children}
				</button>
			)
		default:
			return (
				<button {...props} className={className}>
					{children}
				</button>
			)
	}
}
export default Button
