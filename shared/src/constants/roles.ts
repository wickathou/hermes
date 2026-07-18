export const Roles = {
    SUPER_ADMIN: 'SuperAdmin',
    ADMIN: 'Admin',
    ORGANISER: 'Organiser',
    PARTNER: 'Partner',
    PARTICIPANT: 'Participant',
    REVIEWER: 'Reviewer',
} as const

export type Role = (typeof Roles)[keyof typeof Roles]