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

	console.log('[TOGGLER RENDER] isDark:', isDark, '| html class:', typeof document !== 'undefined' ? document.documentElement.className : 'SSR')

	useEffect(() => {
		if (typeof document !== 'undefined' && 'startViewTransition' in document) {
			document.documentElement.style.viewTransitionName = 'root'
		}
	}, [])

	const toggleTheme = useCallback(async () => {
		console.log('[TOGGLER CLICK] isDark:', isDark, '| isTransitioning:', isTransitioning.current, '| html class:', document.documentElement.className)

		if (isTransitioning.current) {
			console.log('[TOGGLER CLICK] BLOCKED — already transitioning')
			return
		}

		const newIsDark = !isDark
		const newTheme = newIsDark ? 'dark' : 'light'
		console.log('[TOGGLER CLICK] newIsDark:', newIsDark, '| newTheme:', newTheme)

		// Si no hay soporte para View Transitions o reduced motion, toggle simple
		if (
			!buttonRef.current ||
			!document.startViewTransition ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			console.log('[TOGGLER] No View Transitions — doing simple toggle')
			document.documentElement.classList.remove('dark', 'light')
			document.documentElement.classList.add(newTheme)
			onToggle(newIsDark)
			return
		}

		isTransitioning.current = true
		console.log('[TOGGLER] Starting View Transition...')

		try {
			document.documentElement.classList.add('no-transitions')

			const transition = document.startViewTransition(() => {
				console.log('[TOGGLER VT] Inside startViewTransition callback — updating DOM')
				document.documentElement.classList.remove('dark', 'light')
				document.documentElement.classList.add(newTheme)

				flushSync(() => {
					console.log('[TOGGLER VT] flushSync — calling onToggle(' + newIsDark + ')')
					onToggle(newIsDark)
				})
				console.log('[TOGGLER VT] After flushSync — html class:', document.documentElement.className)
			})

			await transition.ready
			console.log('[TOGGLER VT] transition.ready')

			const { top, left, width, height } = buttonRef.current.getBoundingClientRect()
			const x = left + width / 2
			const y = top + height / 2
			const right = window.innerWidth - left
			const bottom = window.innerHeight - top
			const maxRadius = Math.hypot(Math.max(left, right), Math.max(top, bottom))

			document.documentElement.animate(
				{
					clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`],
				},
				{
					duration: 400,
					easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
					pseudoElement: '::view-transition-new(root)',
				}
			)

			await transition.finished
			console.log('[TOGGLER VT] transition.finished — html class:', document.documentElement.className)
		} catch (err) {
			console.error('[TOGGLER VT] ERROR:', err)
			document.documentElement.classList.remove('dark', 'light')
			document.documentElement.classList.add(newTheme)
			onToggle(newIsDark)
		} finally {
			document.documentElement.classList.remove('no-transitions')
			isTransitioning.current = false
			console.log('[TOGGLER] DONE — isTransitioning reset to false, html class:', document.documentElement.className)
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
