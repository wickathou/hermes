import React, { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import routeConfig from './routes'
import { Layout } from './components/layouts/Layout'

export default function App() {
    return (
        <Suspense fallback={<div className="tw-flex tw-items-center tw-justify-center tw-h-screen tw-text-gray-500">Loading...</div>}>
            <Layout>
                <Routes>
                    {routeConfig.routes.map((route) => (
                        <Route key={route.path} path={route.path} element={route.element} />
                    ))}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Layout>
        </Suspense>
    )
}