import { Outlet } from 'react-router'
import Sidebar from './components/sidebar';


export default function LayoutApp() {
    return (
        <div className="flex h-screen w-full bg-background overflow-hidden relative">
            <Sidebar />
            <main className="flex-1 h-full overflow-y-auto relative">
                <Outlet />
            </main>
        </div>
    );
}