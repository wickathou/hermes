import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import EventDetailRouter from './slug'
import PastEvents from './past'

export default function EventsRouter() {
    return (
        <Routes>
            <Route path="/events/:slug/*" element={<EventDetailRouter />} />
            <Route path="/events" element={<PastEvents />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}