
import React, { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import MainLayout from './components/Layout';

// Lazy load all page components for code-splitting and faster initial load.
const AuthPage = lazy(() => import('./components/AuthPage').then(m => ({ default: m.AuthPage })));
const HomePage = lazy(() => import('./components/HomePage').then(m => ({ default: m.HomePage })));
const ProfilePage = lazy(() => import('./components/ProfilePage').then(m => ({ default: m.ProfilePage })));
const NotificationsPage = lazy(() => import('./components/NotificationsPage').then(m => ({ default: m.NotificationsPage })));
const FriendsPage = lazy(() => import('./components/FriendsPage').then(m => ({ default: m.FriendsPage })));
const ChatPage = lazy(() => import('./components/ChatPage').then(m => ({ default: m.ChatPage })));
const SearchPage = lazy(() => import('./components/SearchPage').then(m => ({ default: m.SearchPage })));
const BusinessConsolePage = lazy(() => import('./components/BusinessConsolePage').then(m => ({ default: m.BusinessConsolePage })));
const SettingsPage = lazy(() => import('./components/SettingsPage').then(m => ({ default: m.SettingsPage })));


const FullPageLoader: React.FC = () => (
    <div className="flex items-center justify-center h-screen bg-dark-bg">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-brand-500"></div>
    </div>
);

const App: React.FC = () => {
    return (
        <AuthProvider>
            <HashRouter>
                <AppRoutes />
            </HashRouter>
        </AuthProvider>
    );
};

const AppRoutes: React.FC = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <FullPageLoader />;
    }

    return (
        <Suspense fallback={<FullPageLoader />}>
            <Routes>
                <Route path="/auth" element={!user ? <AuthPage /> : <Navigate to="/" />} />
                <Route
                    path="/*"
                    element={
                        user ? (
                            <MainLayout>
                                <Routes>
                                    <Route path="/" element={<HomePage />} />
                                    <Route path="/profile/:userId" element={<ProfilePage />} />
                                    <Route path="/notifications" element={<NotificationsPage />} />
                                    <Route path="/friends" element={<FriendsPage />} />
                                    <Route path="/chat" element={<ChatPage />} />
                                    <Route path="/chat/:userId" element={<ChatPage />} />
                                    <Route path="/search" element={<SearchPage />} />
                                    <Route path="/business" element={<BusinessConsolePage />} />
                                    <Route path="/settings" element={<SettingsPage />} />
                                    <Route path="*" element={<Navigate to="/" />} />
                                </Routes>
                            </MainLayout>
                        ) : (
                            <Navigate to="/auth" />
                        )
                    }
                />
            </Routes>
        </Suspense>
    );
};

export default App;