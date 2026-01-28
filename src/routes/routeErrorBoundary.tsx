import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { Button } from '@components/ui/Button/Button';

export const RouteErrorBoundary = () => {
    const error = useRouteError();
    const reloadPage = () => window.location.reload();
    const goHome = () => {
        window.location.href = '/';
    };

    const Actions = () => {
        return (
            <div className="mt-6 flex gap-3">
                <Button onClick={reloadPage} className="rounded-xl">
                    Reload
                </Button>
                <Button variant="outline" onClick={goHome} className="rounded-xl">
                    Go Home
                </Button>
            </div>
        );
    };

    if (isRouteErrorResponse(error)) {
        return (
            <div className="min-h-screen bg-secondary-50 flex items-center justify-center p-6">
                <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-secondary-100 shadow-xl shadow-secondary-200/20">
                    <h1 className="text-xl font-black text-secondary-900">Something went wrong</h1>
                    <p className="mt-2 text-sm text-secondary-600">
                        {error.status} {error.statusText}
                    </p>
                    <Actions />
                </div>
            </div>
        );
    }

    const message = error instanceof Error ? error.message : 'Unexpected error';

    return (
        <div className="min-h-screen bg-secondary-50 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-secondary-100 shadow-xl shadow-secondary-200/20">
                <h1 className="text-xl font-black text-secondary-900">Something went wrong</h1>
                <p className="mt-2 text-sm text-secondary-600">{message}</p>
                <Actions />
            </div>
        </div>
    );
};
