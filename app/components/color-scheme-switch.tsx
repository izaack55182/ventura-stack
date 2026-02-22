// app/components/color-scheme-switch.tsx
import { useFetcher } from "react-router";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";

type ColorSchemeSwitchProps = {
  preferredTheme: "light" | "dark";
};

export function ColorSchemeSwitch({ preferredTheme }: ColorSchemeSwitchProps) {
  const fetcher = useFetcher();

  // Optimistic UI: si el fetcher está enviando, usamos ese valor instantáneamente
  const optimisticTheme = fetcher.formData?.get("theme") as string | undefined;
  const currentTheme = optimisticTheme ?? preferredTheme;
  const isDark = currentTheme === "dark";

  const onToggle = (newIsDark: boolean) => {
    fetcher.submit(
      { theme: newIsDark ? "dark" : "light" },
      { action: "/resource/color-scheme", method: "POST" }
    );
  };

  return (
    <AnimatedThemeToggler
      isDark={isDark}
      onToggle={onToggle}
    />
  );
}