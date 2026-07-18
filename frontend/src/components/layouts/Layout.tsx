import React, { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../../stores/auth'

interface LayoutProps {
    children: ReactNode
}

export function Layout({ children }: LayoutProps) {
    const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

    return (
        <div className="tw-min-h-screen tw-flex tw-flex-col">
            <nav className="tw-bg-white tw-shadow tw-border-b tw-px-6 tw-py-3 tw-flex tw-items-center tw-justify-between">
                <div className="tw-flex tw-items-center tw-gap-6">
                    <Link to="/" className="tw-font-bold tw-text-lg">
                        Hermes
                    </Link>
                    <Link to="/events" className="tw-text-sm tw-text-gray-600 hover:tw-text-gray-900">
                        Events
                    </Link>
                    <Link to="/projects" className="tw-text-sm tw-text-gray-600 hover:tw-text-gray-900">
                        Projects
                    </Link>
                </div>
                <div className="tw-flex tw-items-center tw-gap-4">
                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" className="tw-text-sm">
                                Dashboard
                            </Link>
                            <Link to="/account" className="tw-text-sm">
                                Account
                            </Link>
                            <Link to="/logout" className="tw-text-sm tw-text-red-600">
                                Logout
                            </Link>
                        </>
                    ) : (
                        <Link to="/login" className="tw-text-sm">
                            Login
                        </Link>
                    )}
                </div>
            </nav>
            <main className="tw-flex-1 tw-p-6">{children}</main>
        </div>
    )
}