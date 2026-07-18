from enum import Enum


class Roles(str, Enum):
    SUPER_ADMIN = 'SuperAdmin'
    ADMIN = 'Admin'
    ORGANISER = 'Organiser'
    PARTNER = 'Partner'
    PARTICIPANT = 'Participant'
    REVIEWER = 'Reviewer'


class Permissions(str, Enum):
    MANAGE_EVENT = 'manage:event'
    ACCESS_RECRUITMENT = 'access:recruitment'
    MANAGE_USERS = 'manage:users'
    VIEW_ANALYTICS = 'view:analytics'


DEFAULT_PERMISSIONS: dict[Roles, list[Permissions]] = {
    Roles.SUPER_ADMIN: list(Permissions),
    Roles.ADMIN: [Permissions.MANAGE_EVENT, Permissions.MANAGE_USERS, Permissions.VIEW_ANALYTICS],
    Roles.ORGANISER: [Permissions.MANAGE_EVENT],
    Roles.PARTNER: [Permissions.ACCESS_RECRUITMENT],
    Roles.PARTICIPANT: [],
    Roles.REVIEWER: [],
}