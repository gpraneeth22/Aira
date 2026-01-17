export const Permissions = {
  WORKSPACE_READ: "workspace:read",
  WORKSPACE_WRITE: "workspace:write",
  MEMBER_INVITE: "member:invite",
  MEMBER_REMOVE: "member:remove",
  ISSUE_CREATE: "issue:create",
  ISSUE_EDIT: "issue:edit",
} as const;

export type Permission = (typeof Permissions)[keyof typeof Permissions];
