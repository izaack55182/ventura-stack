import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
} from "react-router";
import { z } from "zod";
import { ClientHintCheck, getHints } from "./lib/client-hints";
import { getTheme, setTheme } from "./lib/theme.server";
import type { Route } from "./+types/root";

// Assets e imports de estilos
import faviconAssetUrl from "/favicons/favicon.ico?url";
import fontStyleSheetUrl from "./styles/font.css?url";
import tailwindStyleSheetUrl from "./styles/tailwind.css?url";

export const links: Route.LinksFunction = () => {
  return [
    { rel: "preload", href: "/fonts/jakarta/PlusJakartaText-Regular.otf", as: "font", type: "font/otf", crossOrigin: "anonymous", } as const,
    { rel: "preload", as: "image", href: faviconAssetUrl },
    { rel: "icon", href: "/favicons/favicon.ico", sizes: "48x48", },
    { rel: "icon", type: "image/svg+xml", href: faviconAssetUrl },
    { rel: "stylesheet", href: tailwindStyleSheetUrl },
    { rel: "stylesheet", href: fontStyleSheetUrl },
  ].filter(Boolean);
};

export async function loader({ request }: Route.LoaderArgs) {
  const hints = getHints(request); // Lee las preferencias del sistema (dark/light)
  const userSelectedTheme = await getTheme(request); // Lee la cookie de elección manual

  // La lógica maestra: Si el usuario no eligió nada (system), usa lo que dice el navegador (hints)
  const theme = userSelectedTheme === "system" || !userSelectedTheme
    ? hints.theme ?? "light"
    : userSelectedTheme;

  return {
    requestInfo: {
      hints,
      userPrefs: { theme: userSelectedTheme },
    },
    theme,
  };
}

const ThemeSchema = z.enum(["light", "dark", "system"]);

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const result = ThemeSchema.safeParse(formData.get("theme"));

  if (!result.success) {
    return new Response(JSON.stringify({ error: "Invalid theme" }), { status: 400 });
  }

  const theme = result.data;
  const headers = new Headers();
  headers.append("Set-Cookie", await setTheme(theme));

  return new Response(null, { headers });
}

export function Layout({ children }: { children: React.ReactNode }) {
  // Obtenemos los datos del loader de manera segura
  const data = useRouteLoaderData("root") as Route.ComponentProps["loaderData"] | undefined;
  const theme = data?.theme ?? "light";

  return (
    <html lang="en" className={theme}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        {/* REEMPLAZO: El script manual desaparece y entra el de Epic Stack */}
        <ClientHintCheck />
      </head>
      <body className="bg-background text-foreground">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

// ... Mantén tu ErrorBoundary igual

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
