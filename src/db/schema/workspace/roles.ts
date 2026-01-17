import {
  index,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";
import { workspaces } from "./workspaces";

/**
 * Workspace Roles
 *
 * Examples:
 * - OWNER
 * - ADMIN
 * - MEMBER
 * - VIEWER
 *
 * Permissions are resolved at the application layer.
 */
export const roles = pgTable(
  "roles",
  {
    id: text("id").primaryKey(),

    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),

    name: text("name").notNull(), // OWNER | ADMIN | MEMBER | VIEWER

    description: text("description"),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    // One role name per workspace
    unique("roles_workspace_name_unique").on(t.workspaceId, t.name),
    index("roles_workspace_idx").on(t.workspaceId),
  ]
);
