import {
  index,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";
import { user } from "../auth/users";
import { workspaces } from "./workspaces";
import { roles } from "./roles";

export const workspaceMembers = pgTable(
  "workspace_members",
  {
    id: text("id").primaryKey(),

    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),

    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    roleId: text("role_id")
      .notNull()
      .references(() => roles.id), // OWNER | ADMIN | MEMBER | VIEWER

    joinedAt: timestamp("joined_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    unique().on(t.workspaceId, t.userId),
    index("wm_user_idx").on(t.userId),
    index("wm_workspace_idx").on(t.workspaceId),
    index("wm_role_idx").on(t.roleId),
  ]
);
