import { Permission } from "./permissions";
import { Role, RolePermissions } from "./roles";

export function can(role: Role, permission: Permission): boolean {
  if (role === "OWNER") return true;
  return RolePermissions[role].includes(permission);
}
