import { defineRelations } from "drizzle-orm";
import * as schema from "./schema/index";

/**
 * Drizzle v2 relations
 * Only relations backed by real foreign keys
 * and real query needs are defined.
 */
export const authRelations = defineRelations(schema, (r) => ({
  // ----------------
  // User
  // ----------------
  user: {
    sessions: r.many.session({
      from: r.user.id,
      to: r.session.userId,
    }),

    accounts: r.many.account({
      from: r.user.id,
      to: r.account.userId,
    }),

    workspaceMembers: r.many.workspaceMembers({
      from: r.user.id,
      to: r.workspaceMembers.userId,
    }),
  },

  // ----------------
  // Session
  // ----------------
  session: {
    user: r.one.user({
      from: r.session.userId,
      to: r.user.id,
    }),
  },

  // ----------------
  // Account
  // ----------------
  account: {
    user: r.one.user({
      from: r.account.userId,
      to: r.user.id,
    }),
  },
}));

export const workspaceRelations = defineRelations(schema, (r) => ({
  // ----------------
  // Workspace Members
  // ----------------
  workspaceMembers: {
    user: r.one.user({
      from: r.workspaceMembers.userId,
      to: r.user.id,
    }),

    workspace: r.one.workspaces({
      from: r.workspaceMembers.workspaceId,
      to: r.workspaces.id,
    }),

    role: r.one.roles({
      from: r.workspaceMembers.roleId,
      to: r.roles.id,
    }),
  },

  // ----------------
  // Roles
  // ----------------
  roles: {
    workspace: r.one.workspaces({
      from: r.roles.workspaceId,
      to: r.workspaces.id,
    }),

    members: r.many.workspaceMembers({
      from: r.roles.id,
      to: r.workspaceMembers.roleId,
    }),
  },

  // ----------------
  // Workspaces
  // ----------------
  workspaces: {
    members: r.many.workspaceMembers({
      from: r.workspaces.id,
      to: r.workspaceMembers.workspaceId,
    }),
  },
}));
