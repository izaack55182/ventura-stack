// app/routes/layout/components/public-layout.tsx
import { Header } from './public-header';

export function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            {/* pt-24 asegura que el contenido empiece debajo del Dock */}
            <main className="flex-1 pt-24">
                {children}
            </main>
        </div>
    );
}