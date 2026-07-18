export const EventStatuses = {
    DRAFT: 'draft',
    PUBLISHED: 'published',
    APPROVED: 'approved',
    ONGOING: 'ongoing',
    FINISHED: 'finished',
    CANCELLED: 'cancelled',
} as const

export type EventStatus = (typeof EventStatuses)[keyof typeof EventStatuses]