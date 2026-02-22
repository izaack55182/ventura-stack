// app/layouts/public-layout.tsx
import { Header } from './public-header';
import { Footer } from '@/features/marketing/home/components/footer';

export function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-16">
                {children}
            </main>
            <Footer />
        </div>
    );
}