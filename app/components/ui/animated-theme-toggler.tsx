// app/components/ui/animated-theme-toggler.tsx
import { useCallback, useRef } from "react"
import { Moon, Sun } from "lucide-react"
import { flushSync } from "react-dom" // IMPORTANTE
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

  const toggleTheme = useCallback(async () => {
    const newIsDark = !isDark

    // 1. Chequeo de seguridad y preferencias del usuario
    if (
      !buttonRef.current ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      // Si no soporta animación, solo cambiamos el estado
      onToggle(newIsDark)
      return
    }

    // 2. Iniciamos la transición
    const transition = document.startViewTransition(() => {
      // 3. flushSync es LA CLAVE.
      // Fuerza a React a aplicar los cambios en el DOM síncronamente AHORA MISMO,
      // dentro del callback de la transición.
      flushSync(() => {
        onToggle(newIsDark)
      })
    })

    // 4. Esperamos a que el navegador esté listo para animar
    await transition.ready

    const { top, left, width, height } = buttonRef.current.getBoundingClientRect()
    
    // Calculamos el centro del botón
    const x = left + width / 2
    const y = top + height / 2
    
    // Calculamos la distancia a la esquina más lejana
    const right = window.innerWidth - left
    const bottom = window.innerHeight - top
    const maxRadius = Math.hypot(
      Math.max(left, right),
      Math.max(top, bottom)
    )

    // 5. Ejecutamos la animación de clip-path
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 400,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      }
    )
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
      {/* Usamos CSS para ocultar/mostrar suavemente, ayuda a la View Transition */}
      <Sun className={`h-5 w-5 transition-transform duration-500 ${isDark ? "rotate-90 scale-0 absolute" : "rotate-0 scale-100"}`} />
      <Moon className={`h-5 w-5 transition-transform duration-500 ${isDark ? "rotate-0 scale-100" : "-rotate-90 scale-0 absolute"}`} />
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}