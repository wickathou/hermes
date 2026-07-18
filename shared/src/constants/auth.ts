export enum Roles {
    SUPER_ADMIN = 'SuperAdmin',
    ADMIN = 'Admin',
    ORGANISER = 'Organiser',
    PARTNER = 'Partner',
    PARTICIPANT = 'Participant',
    REVIEWER = 'Reviewer',
}

export enum Permissions {
    MANAGE_EVENT = 'manage:event',
    ACCESS_RECRUITMENT = 'access:recruitment',
    MANAGE_USERS = 'manage:users',
    VIEW_ANALYTICS = 'view:analytics',
}

export const DefaultPermissions: Record<string, string[]> = {
    [Roles.SUPER_ADMIN]: Object.values(Permissions),
    [Roles.ADMIN]: [Permissions.MANAGE_EVENT, Permissions.MANAGE_USERS, Permissions.VIEW_ANALYTICS],
    [Roles.ORGANISER]: [Permissions.MANAGE_EVENT],
    [Roles.PARTNER]: [Permissions.ACCESS_RECRUITMENT],
    [Roles.PARTICIPANT]: [],
    [Roles.REVIEWER]: [],
}