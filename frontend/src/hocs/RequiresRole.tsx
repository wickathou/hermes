import React, { type ComponentType } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/auth'

/** Redirects users who lack the required role */
export default function RequiresRole<P extends object>(
    WrappedComponent: ComponentType<P>,
    requiredRoles: string[],
): ComponentType<P> {
    return function RoleGuard(props: P) {
        const session = useAuthStore((s) => s.session)

        const hasRole = session?.roles?.some((r) => requiredRoles.includes(r))

        if (!hasRole) {
            return <Navigate to="/" replace />
        }

        return <WrappedComponent {...props} />
    }
}