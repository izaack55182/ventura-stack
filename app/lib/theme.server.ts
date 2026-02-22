import { createCookie, type Cookie } from "react-router";
import { z } from "zod";
import { getServerEnv } from "./env.server";
// Importamos el esquema compartido
import { ThemeSchema, type Theme } from "./theme";

const env = getServerEnv();

const themeCookie = createCookie("theme-pref", {
	maxAge: 60 * 60 * 24 * 365,
	path: "/",
	sameSite: "lax",
	httpOnly: true,
	secrets: [env.COOKIE_SECRET || "secret"],
});

function createTypedCookie<T extends z.ZodType>(options: { cookie: Cookie; schema: T }) {
	return {
		...options.cookie,
		async parse(header: string | null): Promise<z.infer<T> | null> {
			const val = await options.cookie.parse(header);
			const result = options.schema.safeParse(val);
			return result.success ? result.data : null;
		},
		serialize(value: z.infer<T>) {
			return options.cookie.serialize(value);
		},
	};
}

const typedCookie = createTypedCookie({
	cookie: themeCookie,
	schema: ThemeSchema,
});

export async function getTheme(request: Request): Promise<Theme> {
	const cookieHeader = request.headers.get("Cookie");
	const theme = await typedCookie.parse(cookieHeader);
	return theme ?? "system";
}

export async function setTheme(theme: Theme) {
	return await typedCookie.serialize(theme);
}