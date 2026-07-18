import { create } from 'zustand'
import api from '../services/api'

interface Event {
    id: string
    name: string
    slug: string
    published: boolean
    [key: string]: unknown
}

interface EventsState {
    events: Event[]
    loading: boolean
    error: string | null
    fetchEvents: () => Promise<void>
    getEventBySlug: (slug: string) => Event | undefined
}

export const useEventsStore = create<EventsState>((set, get) => ({
    events: [],
    loading: false,
    error: null,

    fetchEvents: async () => {
        set({ loading: true, error: null })
        try {
            const data = await api.get<Event[]>('/api/events/public')
            set({ events: data, loading: false })
        } catch (err) {
            set({ error: String(err), loading: false })
        }
    },

    getEventBySlug: (slug) =>
        get().events.find((e) => e.slug === slug),
}))