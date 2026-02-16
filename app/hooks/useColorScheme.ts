// app/hooks/useColorScheme.ts
import { useState, useEffect } from "react";
import type { Theme } from "../utils/theme.server";

const getSystemTheme = (): "light" | "dark" => {
	if (typeof window === "undefined") {
		// On the server, we can't know the system theme. Default to light.
		// This doesn't really matter as the client will correct it instantly.
		return "light";
	}
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
};

export function useColorScheme(serverTheme: Theme) {
	const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">(() => {
		if (serverTheme === "system") {
			return getSystemTheme();
		}
		return serverTheme;
	});

	useEffect(() => {
		if (serverTheme !== "system") {
			setResolvedTheme(serverTheme);
			return;
		}

		const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

		const handleChange = () => {
			setResolvedTheme(mediaQuery.matches ? "dark" : "light");
		};

		handleChange(); // Set initial value
		mediaQuery.addEventListener("change", handleChange);

		return () => mediaQuery.removeEventListener("change", handleChange);
	}, [serverTheme]);

	return resolvedTheme;
}
