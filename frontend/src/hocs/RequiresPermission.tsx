import React, { type ComponentType } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/auth'

/** Redirects unauthenticated users to /login */
export default function RequiresPermission<P extends object>(
    WrappedComponent: ComponentType<P>,
): ComponentType<P> {
    return function ProtectedRoute(props: P) {
        const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

        if (!isAuthenticated) {
            return <Navigate to="/login" replace />
        }

        return <WrappedComponent {...props} />
    }
}