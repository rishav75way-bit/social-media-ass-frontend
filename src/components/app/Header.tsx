import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { logout } from '@features/auth';
import { Bell, Search, LogOut, User, Menu, X } from 'lucide-react';
import { Avatar } from '@components/ui/Avatar/Avatar';
import { useEffect, useState } from 'react';
import { fetchNotifications } from '@features/notifications';

type SearchInputProps = {
    placeholder: string;
    inputClassName: string;
};

const SearchInput = ({ placeholder, inputClassName }: SearchInputProps) => {
    return (
        <div className="relative group">
            <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary-400 group-focus-within:text-primary-500 transition-colors"
                size={18}
            />
            <input type="text" placeholder={placeholder} className={inputClassName} />
        </div>
    );
};

export const Header = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user } = useAppSelector((state) => state.auth);
    const { unreadCount } = useAppSelector((state) => state.notifications);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = async () => {
        await dispatch(logout());
        setIsMenuOpen(false);
        navigate('/login');
    };

    useEffect(() => {
        if (user) {
            dispatch(fetchNotifications(1));
        }
    }, [dispatch, user]);

    const profileTo = user ? `/profile/${user.id}` : '/';
    const displayName = user?.fullName?.split(' ')[0] ?? '';
    const toggleMenu = () => setIsMenuOpen((prev) => !prev);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-secondary-100 h-16 flex items-center">
            <div className="container px-4 flex items-center justify-between gap-4">
                
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-transform">
                        <span className="text-white font-black text-2xl">S</span>
                    </div>
                    <span className="text-xl font-black text-secondary-900 tracking-tight hidden sm:block">SocialHub</span>
                </Link>

                
                <div className="flex-1 max-w-md hidden md:block">
                    <SearchInput
                        placeholder="Search SocialHub..."
                        inputClassName="w-full bg-secondary-100/50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl py-2 pl-12 pr-4 text-sm font-medium transition-all outline-none"
                    />
                </div>

                
                <nav className="flex items-center gap-2 sm:gap-4">
                    <Link
                        to="/notifications"
                        className="p-2.5 rounded-xl text-secondary-600 hover:bg-secondary-50 transition-colors relative"
                        title="Notifications"
                    >
                        <Bell size={22} />
                        {unreadCount > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-5 h-5 bg-red-500 text-white text-[10px] font-black flex items-center justify-center rounded-full ring-2 ring-white">
                                {unreadCount > 9 ? '9+' : unreadCount}
                            </span>
                        )}
                    </Link>

                    <div className="h-8 w-[1px] bg-secondary-100 mx-1 hidden sm:block" />

                    <Link
                        to={profileTo}
                        className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-secondary-50 transition-colors group"
                    >
                        <Avatar src={user?.avatar} name={user?.fullName} size="sm" className="ring-2 ring-transparent group-hover:ring-primary-100 transition-all" />
                        <span className="text-sm font-bold text-secondary-700 hidden lg:block">{displayName}</span>
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="p-2.5 rounded-xl text-secondary-400 hover:text-red-600 hover:bg-red-50 transition-all"
                        title="Logout"
                    >
                        <LogOut size={22} />
                    </button>

                    
                    <button
                        onClick={toggleMenu}
                        className="md:hidden p-2.5 rounded-xl text-secondary-600 hover:bg-secondary-50"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </nav>
            </div>

            
            {isMenuOpen && (
                <div className="absolute top-16 left-0 w-full bg-white border-b border-secondary-100 p-4 md:hidden animate-in slide-in-from-top duration-200">
                    <div className="mb-4">
                        <SearchInput
                            placeholder="Search..."
                            inputClassName="w-full bg-secondary-100 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-xl py-2 pl-12 pr-4 text-sm outline-none transition-all"
                        />
                    </div>
                    <div className="space-y-1">
                        <Link
                            to="/notifications"
                            onClick={closeMenu}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary-50 font-bold text-secondary-700"
                        >
                            <Bell size={20} />
                            Notifications
                        </Link>
                        <Link
                            to={profileTo}
                            onClick={closeMenu}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary-50 font-bold text-secondary-700"
                        >
                            <User size={20} />
                            Profile
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 text-red-600 font-bold"
                        >
                            <LogOut size={20} />
                            Sign Out
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};
