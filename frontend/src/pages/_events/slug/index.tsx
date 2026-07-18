import React from 'react'
import { useParams } from 'react-router-dom'

export default function EventDetailRouter() {
    const { slug } = useParams<{ slug: string }>()
    return (
        <div>
            <h1 className="tw-text-2xl tw-font-bold">Event: {slug}</h1>
        </div>
    )
}