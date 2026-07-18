export interface Event {
    id: string
    name: string
    slug: string
    description?: string
    published: boolean
    approved: boolean
    start_date?: string
    end_date?: string
    location?: string
    event_type?: string
}

export interface EventCreate {
    name: string
    slug: string
    description?: string
    start_date?: string
    end_date?: string
    location?: string
    event_type?: string
}