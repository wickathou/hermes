export const EventTypes = {
    IN_PERSON: 'in_person',
    ONLINE: 'online',
    HYBRID: 'hybrid',
} as const

export type EventType = (typeof EventTypes)[keyof typeof EventTypes]