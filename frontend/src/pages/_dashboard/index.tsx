import React from 'react'
import { Helmet } from 'react-helmet-async'

export default function DashboardPage() {
    return (
        <div>
            <Helmet><title>Hermes — Dashboard</title></Helmet>
            <h1 className="tw-text-2xl tw-font-bold">Dashboard</h1>
        </div>
    )
}