// app/components/ui/animated-theme-toggler.tsx
import { useCallback, useRef, useEffect } from "react"
import { Icon } from "@/components/ui/icon";
import { flushSync } from "react-dom"
import { cn } from "@/lib/utils"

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
    if (typeof document !== "undefined" && "startViewTransition" in document) {
      document.documentElement.style.viewTransitionName = "root"
    }
  }, [])

  const toggleTheme = useCallback(async () => {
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
        // --- CRITICAL FIX FOR VIEW TRANSITIONS ---
        // We manually toggle the class on the HTML element so the browser 
        // can capture the "new state" screenshot for the animation.
        if (newIsDark) {
          document.documentElement.classList.add("dark")
        } else {
          document.documentElement.classList.remove("dark")
        }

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
          duration: 800,
          easing: "cubic-bezier(0.76, 0, 0.24, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      )

      await transition.finished
    } catch {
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
    >
      <Icon name="sun" className={cn(
        "h-5 w-5 transition-all duration-500 ease-in-out",
        isDark ? "rotate-180 scale-0 opacity-0 absolute" : "rotate-0 scale-100 opacity-100"
      )} />
      <Icon name="moon" className={cn(
        "h-5 w-5 transition-all duration-500 ease-in-out",
        isDark ? "rotate-0 scale-100 opacity-100" : "rotate-180 scale-0 opacity-0 absolute"
      )} />
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}