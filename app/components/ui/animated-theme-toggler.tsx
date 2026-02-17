// app/components/ui/animated-theme-toggler.tsx
import { useCallback, useRef, useEffect } from "react"
import { Moon, Sun } from "lucide-react"
import { flushSync } from "react-dom"
import { cn } from "@/lib/utils"

interface AnimatedThemeTogglerProps extends React.ComponentPropsWithoutRef<"button"> {
  isDark: boolean
  onToggle: (newIsDark: boolean) => void
}

export const AnimatedThemeToggler = ({
  className,
  isDark,
  onToggle,
  ...props
}: AnimatedThemeTogglerProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const isTransitioning = useRef(false)

  // Precalentamos el View Transition API al montar el componente
  // Esto evita el lag en el primer click
  useEffect(() => {
    if (typeof document !== "undefined" && document.startViewTransition) {
      // Forzamos que el navegador registre que este elemento participa en transiciones
      document.documentElement.style.viewTransitionName = "root"
    }
  }, [])

  const toggleTheme = useCallback(async () => {
    // Prevenimos doble-click durante la transición
    if (isTransitioning.current) return

    const newIsDark = !isDark

    if (
      !buttonRef.current ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      onToggle(newIsDark)
      return
    }

    isTransitioning.current = true

    try {
      const transition = document.startViewTransition(() => {
        flushSync(() => {
          onToggle(newIsDark)
        })
      })

      await transition.ready

      const { top, left, width, height } = buttonRef.current.getBoundingClientRect()
      const x = left + width / 2
      const y = top + height / 2
      const right = window.innerWidth - left
      const bottom = window.innerHeight - top
      const maxRadius = Math.hypot(
        Math.max(left, right),
        Math.max(top, bottom)
      )

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      )

      await transition.finished
    } catch {
      // Si la transición falla, aplicamos el cambio sin animación
      onToggle(newIsDark)
    } finally {
      isTransitioning.current = false
    }
  }, [isDark, onToggle])

  return (
    <button
      ref={buttonRef}
      onClick={toggleTheme}
      className={cn(
        "relative flex size-10 items-center justify-center rounded-full text-foreground hover:bg-muted transition-colors",
        className
      )}
      {...props}
    >
      <Sun className={cn(
        "h-5 w-5 transition-all duration-500 ease-in-out",
        isDark ? "rotate-180 scale-0 opacity-0 absolute" : "rotate-0 scale-100 opacity-100"
      )} />
      <Moon className={cn(
        "h-5 w-5 transition-all duration-500 ease-in-out",
        isDark ? "rotate-0 scale-100 opacity-100" : "rotate-180 scale-0 opacity-0 absolute"
      )} />
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}