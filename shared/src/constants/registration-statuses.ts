export const RegistrationStatuses = {
    PENDING: 'pending',
    APPROVED: 'approved',
    REJECTED: 'rejected',
    CONFIRMED: 'confirmed',
    CHECKED_IN: 'checked_in',
    CANCELLED: 'cancelled',
} as const

export type RegistrationStatus = (typeof RegistrationStatuses)[keyof typeof RegistrationStatuses]