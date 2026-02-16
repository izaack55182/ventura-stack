// app/components/ColorSchemeSwitch.tsx
import { useFetcher } from "react-router"; // O @remix-run/react dependiendo de tu versión
import type { Theme } from "../utils/theme.server";
import { useColorScheme } from "../hooks/useColorScheme";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";

type ColorSchemeSwitchProps = {
  preferredTheme: Theme;
};

export function ColorSchemeSwitch({ preferredTheme }: ColorSchemeSwitchProps) {
  const fetcher = useFetcher();
  // Asumo que tu hook devuelve el tema actual resuelto
  const resolvedTheme = useColorScheme(preferredTheme);
  
  // Optimistic UI: Si el fetcher está enviando datos, usamos ese valor para que se sienta instantáneo
  const optimisticTheme = fetcher.formData?.get("theme") as Theme;
  const currentTheme = optimisticTheme || resolvedTheme;
  const isDark = currentTheme === "dark";

  const onToggle = (newIsDark: boolean) => {
    // Simplemente enviamos los datos. Remix/Router recargará los loaders automáticamente.
    fetcher.submit(
      { theme: newIsDark ? "dark" : "light" },
      { method: "POST" } // Asegúrate de que tu 'action' maneje esto
    );
  };

  return (
    <AnimatedThemeToggler 
      isDark={isDark} 
      onToggle={onToggle} 
    />
  );
}