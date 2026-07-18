export interface User {
    id: string
    email: string
    name: string
    picture?: string
    roles: string[]
    permissions: string[]
    created_at: string
}

export interface UserProfile {
    user_id: string
    first_name?: string
    last_name?: string
    country?: string
    university?: string
    skills: string[]
}