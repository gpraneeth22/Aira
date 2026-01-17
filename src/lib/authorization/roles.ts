import { Permission, Permissions } from "./permissions";

export type Role = "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";

export const RolePermissions: Record<Role, readonly Permission[]> = {
  OWNER: [
    Permissions.WORKSPACE_READ,
    Permissions.WORKSPACE_WRITE,
    Permissions.MEMBER_INVITE,
    Permissions.MEMBER_REMOVE,
    Permissions.ISSUE_CREATE,
    Permissions.ISSUE_EDIT,
  ],
  ADMIN: [
    Permissions.WORKSPACE_READ,
    Permissions.WORKSPACE_WRITE,
    Permissions.MEMBER_INVITE,
    Permissions.ISSUE_CREATE,
    Permissions.ISSUE_EDIT,
  ],
  MEMBER: [Permissions.WORKSPACE_READ, Permissions.ISSUE_CREATE],
  VIEWER: [Permissions.WORKSPACE_READ],
};
