"use server";

import db from "@/lib/db";
import { requirePermission } from "@/lib/permissions";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

/* ------------------------------------------------------ */
/* OPRET ROLLE                                            */
/* ------------------------------------------------------ */

export async function createRole(formData: FormData) {
  await requirePermission("roles.create");

  const name = String(formData.get("name") ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

  const displayName = String(
    formData.get("displayName") ?? ""
  ).trim();

  const description = String(
    formData.get("description") ?? ""
  ).trim();

  const permissionIds = formData
    .getAll("permissionIds")
    .map((value) => Number(value))
    .filter(
      (value) => Number.isInteger(value) && value > 0
    );

  if (!name || !displayName) {
    throw new Error(
      "Rollen skal have et navn og visningsnavn."
    );
  }

  const connection = await db.getConnection();
  let roleId = 0;

  try {
    await connection.beginTransaction();

    const [existingRows] = await connection.query(
      `
        SELECT id
        FROM roles
        WHERE name = ?
        LIMIT 1
      `,
      [name]
    );

    const existingRoles = existingRows as {
      id: number;
    }[];

    if (existingRoles.length > 0) {
      throw new Error(
        "Der findes allerede en rolle med dette navn."
      );
    }

    const [result] = await connection.query(
      `
        INSERT INTO roles
        (
          name,
          display_name,
          description,
          is_system_role
        )
        VALUES (?, ?, ?, 0)
      `,
      [name, displayName, description || null]
    );

    roleId = (
      result as {
        insertId: number;
      }
    ).insertId;

    for (const permissionId of permissionIds) {
      await connection.query(
        `
          INSERT IGNORE INTO role_permissions
          (
            role_id,
            permission_id
          )
          VALUES (?, ?)
        `,
        [roleId, permissionId]
      );
    }

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  revalidatePath("/panel/roller");
  redirect(`/panel/roller/${roleId}`);
}

/* ------------------------------------------------------ */
/* GEM ROLLE                                              */
/* ------------------------------------------------------ */

export async function updateRole(formData: FormData) {
  await requirePermission("roles.edit");

  const roleId = Number(formData.get("roleId"));

  const name = String(formData.get("name") ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

  const displayName = String(
    formData.get("displayName") ?? ""
  ).trim();

  const description = String(
    formData.get("description") ?? ""
  ).trim();

  const permissionIds = formData
    .getAll("permissionIds")
    .map((value) => Number(value))
    .filter(
      (value) => Number.isInteger(value) && value > 0
    );

  if (!Number.isInteger(roleId) || roleId <= 0) {
    throw new Error("Ugyldigt rolle-ID.");
  }

  if (!name || !displayName) {
    throw new Error(
      "Rollen skal have et navn og visningsnavn."
    );
  }

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [roleRows] = await connection.query(
      `
        SELECT
          id,
          name,
          is_system_role
        FROM roles
        WHERE id = ?
        LIMIT 1
      `,
      [roleId]
    );

    const roles = roleRows as {
      id: number;
      name: string;
      is_system_role: number;
    }[];

    const role = roles[0];

    if (!role) {
      throw new Error("Rollen blev ikke fundet.");
    }

    const finalName =
      role.is_system_role === 1 ? role.name : name;

    await connection.query(
      `
        UPDATE roles
        SET
          name = ?,
          display_name = ?,
          description = ?
        WHERE id = ?
      `,
      [
        finalName,
        displayName,
        description || null,
        roleId,
      ]
    );

    await connection.query(
      `
        DELETE FROM role_permissions
        WHERE role_id = ?
      `,
      [roleId]
    );

    for (const permissionId of permissionIds) {
      await connection.query(
        `
          INSERT INTO role_permissions
          (
            role_id,
            permission_id
          )
          VALUES (?, ?)
        `,
        [roleId, permissionId]
      );
    }

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  revalidatePath("/panel/roller");
  revalidatePath(`/panel/roller/${roleId}`);
  revalidatePath(`/panel/roller/${roleId}/rediger`);

  redirect(`/panel/roller/${roleId}`);
}

/* ------------------------------------------------------ */
/* TILFØJ BRUGER TIL ROLLE                                */
/* ------------------------------------------------------ */

export async function addUserToRole(
  formData: FormData
) {
  const { databaseUserId } = await requirePermission(
    "roles.assign"
  );

  const roleId = Number(formData.get("roleId"));
  const userId = Number(formData.get("userId"));

  if (
    !Number.isInteger(roleId) ||
    !Number.isInteger(userId) ||
    roleId <= 0 ||
    userId <= 0
  ) {
    throw new Error("Ugyldig bruger eller rolle.");
  }

  await db.query(
    `
      INSERT INTO user_roles
      (
        user_id,
        role_id,
        assigned_at,
        assigned_by
      )
      VALUES (?, ?, NOW(), ?)
      ON DUPLICATE KEY UPDATE
        assigned_by = assigned_by
    `,
    [userId, roleId, databaseUserId]
  );

  revalidatePath("/panel/roller");
  revalidatePath(`/panel/roller/${roleId}`);
  revalidatePath(`/panel/roller/${roleId}/rediger`);
  revalidatePath("/panel/brugere");
  revalidatePath(`/panel/brugere/${userId}`);
}

/* ------------------------------------------------------ */
/* FJERN BRUGER FRA ROLLE                                 */
/* ------------------------------------------------------ */

export async function removeUserFromRole(
  formData: FormData
) {
  const { databaseUserId } = await requirePermission(
    "roles.assign"
  );

  const roleId = Number(formData.get("roleId"));
  const userId = Number(formData.get("userId"));

  if (
    !Number.isInteger(roleId) ||
    !Number.isInteger(userId) ||
    roleId <= 0 ||
    userId <= 0
  ) {
    throw new Error("Ugyldig bruger eller rolle.");
  }

  const [roleRows] = await db.query(
    `
      SELECT name
      FROM roles
      WHERE id = ?
      LIMIT 1
    `,
    [roleId]
  );

  const roles = roleRows as {
    name: string;
  }[];

  const role = roles[0];

  if (!role) {
    throw new Error("Rollen blev ikke fundet.");
  }

  if (role.name === "owner") {
    const [ownerRows] = await db.query(
      `
        SELECT COUNT(*) AS owner_count
        FROM user_roles ur
        INNER JOIN roles r
          ON r.id = ur.role_id
        WHERE r.name = 'owner'
      `
    );

    const ownerCount = Number(
      (
        ownerRows as {
          owner_count: number;
        }[]
      )[0]?.owner_count ?? 0
    );

    if (ownerCount <= 1) {
      throw new Error(
        "Den sidste owner kan ikke fjernes fra owner-rollen."
      );
    }

    if (userId === databaseUserId) {
      throw new Error(
        "Du kan ikke fjerne din egen owner-rolle."
      );
    }
  }

  await db.query(
    `
      DELETE FROM user_roles
      WHERE user_id = ?
        AND role_id = ?
    `,
    [userId, roleId]
  );

  revalidatePath("/panel/roller");
  revalidatePath(`/panel/roller/${roleId}`);
  revalidatePath(`/panel/roller/${roleId}/rediger`);
  revalidatePath("/panel/brugere");
  revalidatePath(`/panel/brugere/${userId}`);
}

/* ------------------------------------------------------ */
/* SLET ROLLE                                             */
/* ------------------------------------------------------ */

export async function deleteRole(
  formData: FormData
) {
  await requirePermission("roles.delete");

  const roleId = Number(formData.get("roleId"));

  const confirmation = String(
    formData.get("confirmation") ?? ""
  ).trim();

  if (!Number.isInteger(roleId) || roleId <= 0) {
    throw new Error("Ugyldigt rolle-ID.");
  }

  const [roleRows] = await db.query(
    `
      SELECT
        id,
        name,
        display_name,
        is_system_role
      FROM roles
      WHERE id = ?
      LIMIT 1
    `,
    [roleId]
  );

  const roles = roleRows as {
    id: number;
    name: string;
    display_name: string;
    is_system_role: number;
  }[];

  const role = roles[0];

  if (!role) {
    throw new Error("Rollen blev ikke fundet.");
  }

  if (role.is_system_role === 1) {
    throw new Error(
      "Systemroller kan ikke slettes."
    );
  }

  if (
    confirmation !== role.name &&
    confirmation !== role.display_name
  ) {
    throw new Error(
      "Skriv rollens navn korrekt for at bekræfte sletningen."
    );
  }

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    await connection.query(
      `
        DELETE FROM user_roles
        WHERE role_id = ?
      `,
      [roleId]
    );

    await connection.query(
      `
        DELETE FROM role_permissions
        WHERE role_id = ?
      `,
      [roleId]
    );

    await connection.query(
      `
        DELETE FROM roles
        WHERE id = ?
      `,
      [roleId]
    );

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }

  revalidatePath("/panel/roller");
  redirect("/panel/roller");
}