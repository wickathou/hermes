import React from 'react'
import { Helmet } from 'react-helmet-async'

export default function AdminPage() {
    return (
        <div>
            <Helmet><title>Hermes — Admin</title></Helmet>
            <h1 className="tw-text-2xl tw-font-bold">Admin</h1>
        </div>
    )
}