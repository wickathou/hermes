import { lazy, type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

/** Lazy-load pages */
const HomePage = lazy(() => import('./pages/_home'))
const EventsRouter = lazy(() => import('./pages/_events'))
const DashboardRouter = lazy(() => import('./pages/_dashboard'))
const AccountRouter = lazy(() => import('./pages/_account'))
const AdminRouter = lazy(() => import('./pages/_admin'))
const CallbackPage = lazy(() => import('./pages/_callback'))
const LoginPage = lazy(() => import('./pages/_login'))
const LogoutPage = lazy(() => import('./pages/_logout'))
const HackerpackPage = lazy(() => import('./pages/_hackerpack'))
const ProjectsPage = lazy(() => import('./pages/_projects'))
const PricingPage = lazy(() => import('./pages/_pricing'))
const ContactPage = lazy(() => import('./pages/_contact'))

interface RouteDef {
    path: string
    element: ReactNode
    /** When true, this route requires authentication */
    protected?: boolean
}

const routes: RouteDef[] = [
    { path: '/', element: <HomePage /> },
    { path: '/home', element: <Navigate to="/" replace /> },
    { path: '/events/*', element: <EventsRouter /> },
    { path: '/login', element: <LoginPage /> },
    { path: '/contact', element: <ContactPage /> },
    { path: '/callback', element: <CallbackPage /> },
    { path: '/logout', element: <LogoutPage /> },
    { path: '/dashboard', element: <DashboardRouter />, protected: true },
    { path: '/account', element: <AccountRouter />, protected: true },
    { path: '/projects', element: <ProjectsPage /> },
    { path: '/hackerpack', element: <HackerpackPage /> },
    { path: '/pricing', element: <PricingPage /> },
    { path: '/admin', element: <AdminRouter />, protected: true },
]

export default { routes }