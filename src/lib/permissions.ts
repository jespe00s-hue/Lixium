import { cache } from "react";

import { auth } from "@/auth";
import db from "@/lib/db";

type DatabaseUser = {
  id: number;
};

type PermissionRow = {
  permission_key: string;
};

export type PermissionContext = {
  authSession: NonNullable<Awaited<ReturnType<typeof auth>>>;
  databaseUserId: number;
  permissions: string[];
};

/**
 * Henter den nuværende bruger samt alle permissions,
 * som brugeren får gennem sine roller.
 *
 * React cache betyder, at databasen kun bliver spurgt én gang
 * under den samme server-rendering eller serverhandling.
 */
export const getPermissionContext = cache(
  async (): Promise<PermissionContext | null> => {
    const session = await auth();

    if (!session?.user?.discordId) {
      return null;
    }

    const [userRows] = await db.query(
      `
        SELECT id
        FROM users
        WHERE discord_id = ?
        LIMIT 1
      `,
      [session.user.discordId]
    );

    const users = userRows as DatabaseUser[];
    const databaseUser = users[0];

    if (!databaseUser) {
      return null;
    }

    const [permissionRows] = await db.query(
      `
        SELECT DISTINCT
          p.permission_key
        FROM user_roles ur
        INNER JOIN roles r
          ON r.id = ur.role_id
        INNER JOIN role_permissions rp
          ON rp.role_id = r.id
        INNER JOIN permissions p
          ON p.id = rp.permission_id
        WHERE ur.user_id = ?
        ORDER BY p.permission_key
      `,
      [databaseUser.id]
    );

    const permissions = (permissionRows as PermissionRow[]).map(
      (permission) => permission.permission_key
    );

    return {
      authSession: session as unknown as NonNullable<Awaited<ReturnType<typeof auth>>>,
      databaseUserId: databaseUser.id,
      permissions,
    };
  }
);

/**
 * Returnerer alle den nuværende brugers permissions.
 */
export async function getCurrentUserPermissions(): Promise<string[]> {
  const context = await getPermissionContext();

  return context?.permissions ?? [];
}

/**
 * Kontrollerer én permission.
 *
 * Eksempel:
 * await hasPermission("users.edit")
 */
export async function hasPermission(
  permissionKey: string
): Promise<boolean> {
  const context = await getPermissionContext();

  if (!context) {
    return false;
  }

  return context.permissions.includes(permissionKey);
}

/**
 * Returnerer true, hvis brugeren har mindst én
 * af de angivne permissions.
 *
 * Eksempel:
 * await hasAnyPermission([
 *   "roles.create",
 *   "roles.edit"
 * ])
 */
export async function hasAnyPermission(
  permissionKeys: string[]
): Promise<boolean> {
  if (permissionKeys.length === 0) {
    return false;
  }

  const context = await getPermissionContext();

  if (!context) {
    return false;
  }

  return permissionKeys.some((permissionKey) =>
    context.permissions.includes(permissionKey)
  );
}

/**
 * Returnerer true, hvis brugeren har alle
 * de angivne permissions.
 *
 * Eksempel:
 * await hasAllPermissions([
 *   "users.view",
 *   "users.edit"
 * ])
 */
export async function hasAllPermissions(
  permissionKeys: string[]
): Promise<boolean> {
  if (permissionKeys.length === 0) {
    return true;
  }

  const context = await getPermissionContext();

  if (!context) {
    return false;
  }

  return permissionKeys.every((permissionKey) =>
    context.permissions.includes(permissionKey)
  );
}

/**
 * Kræver én bestemt permission.
 *
 * Funktionen stopper handlingen med en fejl,
 * hvis brugeren mangler permissionen.
 */
export async function requirePermission(
  permissionKey: string
): Promise<PermissionContext> {
  const context = await getPermissionContext();
  if (!context) {
    throw new Error("Du er ikke logget ind.");
  }

  if (!context.permissions.includes(permissionKey)) {
    throw new Error(
      `Du har ikke adgang. Permission mangler: ${permissionKey}`
    );
  }

  return context;
}

/**
 * Kræver mindst én af de angivne permissions.
 */
export async function requireAnyPermission(
  permissionKeys: string[]
): Promise<PermissionContext> {
  const context = await getPermissionContext();

  if (!context) {
    throw new Error("Du er ikke logget ind.");
  }

  const allowed = permissionKeys.some((permissionKey) =>
    context.permissions.includes(permissionKey)
  );

  if (!allowed) {
    throw new Error(
      `Du mangler en af følgende permissions: ${permissionKeys.join(", ")}`
    );
  }

  return context;
}

/**
 * Kræver alle angivne permissions.
 */
export async function requireAllPermissions(
  permissionKeys: string[]
): Promise<PermissionContext> {
  const context = await getPermissionContext();

  if (!context) {
    throw new Error("Du er ikke logget ind.");
  }

  const missingPermissions = permissionKeys.filter(
    (permissionKey) =>
      !context.permissions.includes(permissionKey)
  );

  if (missingPermissions.length > 0) {
    throw new Error(
      `Du mangler følgende permissions: ${missingPermissions.join(", ")}`
    );
  }

  return context;
}