import { useEffect } from 'react';
import { useAppDispatch } from './store/hooks';
import { initializeAuth } from '@features/auth';
import { AppRouter } from './routes';
import './styles/global.css';
import { ToastProvider } from './context/ToastContext';

function App() {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(initializeAuth());
    }, [dispatch]);

    return (
        <ToastProvider>
            <AppRouter />
        </ToastProvider>
    );
}

export default App;
