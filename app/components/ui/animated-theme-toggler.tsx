import { useCallback, useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { cn } from '@/lib/utils'

interface AnimatedThemeTogglerProps {
	isDark: boolean
	onToggle: (newIsDark: boolean) => void
	className?: string
}

export const AnimatedThemeToggler = ({
	className,
	isDark,
	onToggle,
}: AnimatedThemeTogglerProps) => {
	const buttonRef = useRef<HTMLButtonElement>(null)
	const isTransitioning = useRef(false)

	useEffect(() => {
		if (typeof document !== 'undefined' && 'startViewTransition' in document) {
			document.documentElement.style.viewTransitionName = 'root'
		}
	}, [])

	const toggleTheme = useCallback(async () => {
		if (isTransitioning.current) return

		const newIsDark = !isDark

		// Sin soporte para View Transitions o con reduced motion → toggle simple
		if (
			!buttonRef.current ||
			!document.startViewTransition ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			onToggle(newIsDark)
			return
		}

		isTransitioning.current = true

		try {
			const transition = document.startViewTransition(() => {
				// flushSync fuerza a React a re-renderizar sincrónicamente,
				// actualizando <html className={theme}> DENTRO del callback
				// para que la View Transition capture el cambio del DOM.
				flushSync(() => {
					onToggle(newIsDark)
				})
			})

			await transition.ready

			// Animación circular desde el botón
			const { top, left, width, height } = buttonRef.current.getBoundingClientRect()
			const x = left + width / 2
			const y = top + height / 2
			const right = window.innerWidth - left
			const bottom = window.innerHeight - top
			const maxRadius = Math.hypot(Math.max(left, right), Math.max(top, bottom))

			document.documentElement.animate(
				{
					clipPath: [
						`circle(0px at ${x}px ${y}px)`,
						`circle(${maxRadius}px at ${x}px ${y}px)`,
					],
				},
				{
					duration: 400,
					easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
					pseudoElement: '::view-transition-new(root)',
				}
			)

			await transition.finished
		} catch {
			// Fallback: si la transición falla, toggle sin animación
			onToggle(newIsDark)
		} finally {
			isTransitioning.current = false
		}
	}, [isDark, onToggle])

	return (
		<Button
			ref={buttonRef}
			onClick={toggleTheme}
			variant="ghost"
			size="icon"
			className={cn('rounded-full', className)}
		>
			<Icon
				name="sun"
				className={cn(
					'h-5 w-5 transition-all duration-500 ease-in-out',
					isDark ? 'rotate-180 scale-0 opacity-0 absolute' : 'rotate-0 scale-100 opacity-100'
				)}
			/>
			<Icon
				name="moon"
				className={cn(
					'h-5 w-5 transition-all duration-500 ease-in-out',
					isDark ? 'rotate-0 scale-100 opacity-100' : 'rotate-180 scale-0 opacity-0 absolute'
				)}
			/>
			<span className="sr-only">Toggle theme</span>
		</Button>
	)
}
