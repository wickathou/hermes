import React from 'react'
import { Helmet } from 'react-helmet-async'

export default function HomePage() {
    return (
        <div>
            <Helmet>
                <title>Hermes — Home</title>
            </Helmet>
            <h1 className="tw-text-4xl tw-font-bold">Welcome to Hermes</h1>
            <p className="tw-mt-4 tw-text-lg tw-text-gray-600">
                Hackathon management platform.
            </p>
        </div>
    )
}