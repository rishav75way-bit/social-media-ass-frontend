import { Outlet } from 'react-router-dom';
import { Header } from './Header';

export const MainLayout = () => {
    return (
        <div className="min-h-screen bg-secondary-50 flex flex-col">
            <Header />
            <main className="flex-1 w-full relative animate-in fade-in duration-500">
                <Outlet />
            </main>

            
            <footer className="py-8 border-t border-secondary-200/50 text-center">
                <p className="text-xs font-bold text-secondary-400 uppercase tracking-widest">
                    © {new Date().getFullYear()} SocialHub Platform
                </p>
            </footer>
        </div>
    );
};
