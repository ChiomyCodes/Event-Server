import { Permissions } from "./permission.js";

export const RolePermissions = {
  user: [
    Permissions.VIEW_EVENTS,
    Permissions.VIEW_EVENT,
    Permissions.BOOK_EVENT,
  ],
  organizer: [
    Permissions.SEND_REQUEST,
    Permissions.CREATE_EVENT,
    Permissions.VIEW_OWN_EVENTS,
    Permissions.VIEW_OWN_EVENT,
    Permissions.UPDATE_OWN_EVENT,
    Permissions.DELETE_OWN_EVENT,
    Permissions.VIEW_BOOKINGS,
  ],
  admin: [
    Permissions.APPROVE_REQUEST,
    Permissions.VIEW_REQUESTS,
    Permissions.REJECT_REQUEST,
    Permissions.VIEW_ANY_EVENT,
    Permissions.VIEW_ANY_BOOKING,
    Permissions.VIEW_USERS,
    Permissions.DELETE_USER,
  ],
};
