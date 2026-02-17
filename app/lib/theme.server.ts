// app/utils/theme.server.ts
import { createCookie } from "react-router";

const themeCookie = createCookie("theme-pref", {
	maxAge: 60 * 60 * 24 * 365, // 1 year
	path: "/",
});

type Theme = "light" | "dark" | "system";

const validThemes: Theme[] = ["light", "dark", "system"];

async function getTheme(request: Request): Promise<Theme> {
	const cookieHeader = request.headers.get("Cookie");
	const cookieValue = await themeCookie.parse(cookieHeader);

	if (cookieValue && validThemes.includes(cookieValue)) {
		return cookieValue as Theme;
	}

	return "light"; // Default theme
}

async function setTheme(theme: Theme): Promise<string> {
	if (!validThemes.includes(theme)) {
		throw new Error(`Invalid theme specified: ${theme}`);
	}
	return themeCookie.serialize(theme);
}

export { getTheme, setTheme, type Theme };
