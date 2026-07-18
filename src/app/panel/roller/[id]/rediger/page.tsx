import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db";

import {
  addUserToRole,
  deleteRole,
  removeUserFromRole,
  updateRole,
} from "../../actions";

type RoleRow = {
  id: number;
  name: string;
  display_name: string;
  description: string | null;
  is_system_role: number;
};

type PermissionRow = {
  id: number;
  permission_key: string;
  display_name: string;
  description: string | null;
  category: string | null;
  selected: number;
};

type RoleUserRow = {
  id: number;
  username: string | null;
  email: string | null;
  avatar: string | null;
  assigned_at: Date | string;
  assigned_by_name: string | null;
};

type SearchUserRow = {
  id: number;
  username: string | null;
  email: string | null;
  avatar: string | null;
};

async function getRole(roleId: number): Promise<RoleRow | null> {
  const [rows] = await db.query(
    `
    SELECT
      id,
      name,
      display_name,
      description,
      is_system_role
    FROM roles
    WHERE id = ?
    LIMIT 1
    `,
    [roleId]
  );

  return (rows as RoleRow[])[0] ?? null;
}

async function getPermissions(
  roleId: number
): Promise<PermissionRow[]> {
  const [rows] = await db.query(
    `
    SELECT
      p.id,
      p.permission_key,
      p.display_name,
      p.description,
      p.category,
      CASE
        WHEN rp.role_id IS NULL THEN 0
        ELSE 1
      END AS selected
    FROM permissions p
    LEFT JOIN role_permissions rp
      ON rp.permission_id = p.id
      AND rp.role_id = ?
    ORDER BY
      COALESCE(p.category, 'Andet'),
      p.display_name
    `,
    [roleId]
  );

  return rows as PermissionRow[];
}

async function getRoleUsers(
  roleId: number
): Promise<RoleUserRow[]> {
  const [rows] = await db.query(
    `
    SELECT
      u.id,
      u.username,
      u.email,
      u.avatar,
      ur.assigned_at,
      assigned_by_user.username AS assigned_by_name
    FROM user_roles ur
    INNER JOIN users u
      ON u.id = ur.user_id
    LEFT JOIN users assigned_by_user
      ON assigned_by_user.id = ur.assigned_by
    WHERE ur.role_id = ?
    ORDER BY ur.assigned_at DESC
    `,
    [roleId]
  );

  return rows as RoleUserRow[];
}

async function searchUsers(
  roleId: number,
  search: string
): Promise<SearchUserRow[]> {
  if (search.trim().length < 2) {
    return [];
  }

  const value = `%${search.trim()}%`;

  const [rows] = await db.query(
    `
    SELECT
      u.id,
      u.username,
      u.email,
      u.avatar
    FROM users u
    WHERE
      (
        u.username LIKE ?
        OR u.email LIKE ?
        OR u.discord_id LIKE ?
      )
      AND NOT EXISTS
      (
        SELECT 1
        FROM user_roles ur
        WHERE ur.user_id = u.id
          AND ur.role_id = ?
      )
    ORDER BY u.username
    LIMIT 20
    `,
    [value, value, value, roleId]
  );

  return rows as SearchUserRow[];
}

function groupPermissions(permissions: PermissionRow[]) {
  return permissions.reduce<Record<string, PermissionRow[]>>(
    (groups, permission) => {
      const category = permission.category ?? "Andet";

      if (!groups[category]) {
        groups[category] = [];
      }

      groups[category].push(permission);

      return groups;
    },
    {}
  );
}

export default async function RedigerRollePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { id } = await params;
  const { q = "" } = await searchParams;

  const roleId = Number(id);

  if (!Number.isInteger(roleId) || roleId <= 0) {
    notFound();
  }

  const [role, permissions, roleUsers, searchResults] =
    await Promise.all([
      getRole(roleId),
      getPermissions(roleId),
      getRoleUsers(roleId),
      searchUsers(roleId, q),
    ]);

  if (!role) {
    notFound();
  }

  const permissionGroups = groupPermissions(permissions);

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/panel/roller/${role.id}`}
          className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400"
        >
          <span>←</span>
          Tilbage til rollen
        </Link>

        <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-xs font-bold text-green-400">
          {role.is_system_role === 1
            ? "Systemrolle"
            : "Brugerdefineret rolle"}
        </span>
      </div>

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-green-500">
          Rolleadministration
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight">
          Rediger {role.display_name}
        </h2>

        <p className="mt-2 text-sm text-zinc-400">
          Rediger rollen, permissions og hvilke brugere der har adgang.
        </p>
      </div>

      <form action={updateRole} className="space-y-6">
        <input type="hidden" name="roleId" value={role.id} />

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h3 className="font-bold">Rolleoplysninger</h3>

            <p className="mt-1 text-sm text-zinc-500">
              Navn og beskrivelse, som rollen vises med.
            </p>
          </div>

          <div className="grid gap-5 p-5 lg:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-zinc-300">
                Internt rollenavn
              </span>

              <input
                type="text"
                name="name"
                defaultValue={role.name}
                disabled={role.is_system_role === 1}
                required
                className="w-full rounded-xl border border-white/[0.09] bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-green-500/50 disabled:cursor-not-allowed disabled:opacity-50"
              />

              {role.is_system_role === 1 && (
                <>
                  <input
                    type="hidden"
                    name="name"
                    value={role.name}
                  />

                  <p className="mt-2 text-xs text-zinc-600">
                    Det interne navn på en systemrolle kan ikke ændres.
                  </p>
                </>
              )}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-zinc-300">
                Visningsnavn
              </span>

              <input
                type="text"
                name="displayName"
                defaultValue={role.display_name}
                required
                className="w-full rounded-xl border border-white/[0.09] bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-green-500/50"
              />
            </label>

            <label className="block lg:col-span-2">
              <span className="mb-2 block text-sm font-semibold text-zinc-300">
                Beskrivelse
              </span>

              <textarea
                name="description"
                defaultValue={role.description ?? ""}
                rows={4}
                className="w-full resize-y rounded-xl border border-white/[0.09] bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-green-500/50"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h3 className="font-bold">Permissions</h3>

            <p className="mt-1 text-sm text-zinc-500">
              Alle brugere med rollen får de valgte rettigheder.
            </p>
          </div>

          {permissions.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-zinc-500">
              Der er endnu ikke oprettet permissions.
            </div>
          ) : (
            <div className="grid gap-5 p-5 xl:grid-cols-2">
              {Object.entries(permissionGroups).map(
                ([category, categoryPermissions]) => (
                  <div
                    key={category}
                    className="rounded-xl border border-white/[0.07] bg-black/20"
                  >
                    <div className="border-b border-white/[0.06] px-4 py-3">
                      <h4 className="font-bold text-white">
                        {category}
                      </h4>

                      <p className="mt-1 text-xs text-zinc-600">
                        {categoryPermissions.length} rettighed
                        {categoryPermissions.length === 1
                          ? ""
                          : "er"}
                      </p>
                    </div>

                    <div className="divide-y divide-white/[0.05]">
                      {categoryPermissions.map((permission) => (
                        <label
                          key={permission.id}
                          className="flex cursor-pointer items-start gap-3 px-4 py-4 transition hover:bg-white/[0.025]"
                        >
                          <input
                            type="checkbox"
                            name="permissionIds"
                            value={permission.id}
                            defaultChecked={
                              Number(permission.selected) === 1
                            }
                            className="mt-1 h-4 w-4 accent-green-500"
                          />

                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-white">
                              {permission.display_name}
                            </span>

                            <span className="mt-1 block break-all font-mono text-xs text-green-400">
                              {permission.permission_key}
                            </span>

                            {permission.description && (
                              <span className="mt-1 block text-xs leading-5 text-zinc-500">
                                {permission.description}
                              </span>
                            )}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-xl border border-green-500/30 bg-green-500/10 px-6 py-3 text-sm font-bold text-green-400 transition hover:bg-green-500 hover:text-black"
          >
            Gem rolle og permissions
          </button>
        </div>
      </form>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h3 className="font-bold">Tilføj bruger</h3>

            <p className="mt-1 text-sm text-zinc-500">
              Søg efter Discord-navn, e-mail eller Discord-ID.
            </p>
          </div>

          <div className="p-5">
            <form
              method="get"
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="search"
                name="q"
                defaultValue={q}
                placeholder="Skriv mindst 2 tegn..."
                className="min-w-0 flex-1 rounded-xl border border-white/[0.09] bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-green-500/50"
              />

              <button
                type="submit"
                className="rounded-xl border border-white/[0.09] bg-white/[0.04] px-5 py-3 text-sm font-bold text-zinc-300 transition hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400"
              >
                Søg
              </button>
            </form>

            {q.trim().length > 0 &&
              q.trim().length < 2 && (
                <p className="mt-4 text-sm text-amber-400">
                  Skriv mindst 2 tegn.
                </p>
              )}

            {q.trim().length >= 2 && (
              <div className="mt-5 divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/[0.07]">
                {searchResults.length === 0 ? (
                  <div className="px-4 py-8 text-center text-sm text-zinc-500">
                    Ingen brugere blev fundet, eller brugerne har
                    allerede rollen.
                  </div>
                ) : (
                  searchResults.map((user) => {
                    const displayName =
                      user.username ??
                      user.email ??
                      "Ukendt bruger";

                    return (
                      <div
                        key={user.id}
                        className="flex flex-col gap-3 bg-black/20 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <UserIdentity
                          avatar={user.avatar}
                          displayName={displayName}
                          email={user.email}
                        />

                        <form action={addUserToRole}>
                          <input
                            type="hidden"
                            name="roleId"
                            value={role.id}
                          />

                          <input
                            type="hidden"
                            name="userId"
                            value={user.id}
                          />

                          <button
                            type="submit"
                            className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2 text-xs font-bold text-green-400 transition hover:bg-green-500 hover:text-black"
                          >
                            Tilføj til rolle
                          </button>
                        </form>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h3 className="font-bold">Brugere med rollen</h3>

            <p className="mt-1 text-sm text-zinc-500">
              {roleUsers.length} bruger
              {roleUsers.length === 1 ? "" : "e"} har rollen.
            </p>
          </div>

          {roleUsers.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-zinc-500">
              Ingen brugere har denne rolle.
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {roleUsers.map((user) => {
                const displayName =
                  user.username ??
                  user.email ??
                  "Ukendt bruger";

                return (
                  <div
                    key={user.id}
                    className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <UserIdentity
                        avatar={user.avatar}
                        displayName={displayName}
                        email={user.email}
                      />

                      <div className="ml-14 mt-2 space-y-1 text-xs text-zinc-500">
                        <p>
                          Tildelt:{" "}
                          {formatDate(user.assigned_at)}
                        </p>

                        <p>
                          Tildelt af:{" "}
                          {user.assigned_by_name ?? "Ukendt"}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href={`/panel/brugere/${user.id}`}
                        className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-2 text-xs font-semibold text-zinc-300 transition hover:text-white"
                      >
                        Se bruger
                      </Link>

                      <form action={removeUserFromRole}>
                        <input
                          type="hidden"
                          name="roleId"
                          value={role.id}
                        />

                        <input
                          type="hidden"
                          name="userId"
                          value={user.id}
                        />

                        <button
                          type="submit"
                          className="rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-2 text-xs font-bold text-red-400 transition hover:bg-red-500 hover:text-white"
                        >
                          Fjern
                        </button>
                      </form>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/[0.035]">
        <div className="border-b border-red-500/15 px-5 py-4">
          <h3 className="font-bold text-red-400">Farezone</h3>

          <p className="mt-1 text-sm text-zinc-500">
            Sletning af en rolle kan ikke fortrydes.
          </p>
        </div>

        <div className="p-5">
          {role.is_system_role === 1 ? (
            <p className="text-sm text-zinc-500">
              Denne rolle er en systemrolle og kan ikke slettes.
            </p>
          ) : (
            <form
              action={deleteRole}
              className="flex flex-col gap-3 lg:flex-row lg:items-end"
            >
              <input
                type="hidden"
                name="roleId"
                value={role.id}
              />

              <label className="min-w-0 flex-1">
                <span className="mb-2 block text-sm font-semibold text-zinc-300">
                  Skriv{" "}
                  <strong className="text-white">
                    {role.name}
                  </strong>{" "}
                  for at bekræfte
                </span>

                <input
                  type="text"
                  name="confirmation"
                  required
                  autoComplete="off"
                  className="w-full rounded-xl border border-red-500/20 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500/50"
                />
              </label>

              <button
                type="submit"
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-bold text-red-400 transition hover:bg-red-500 hover:text-white"
              >
                Slet rolle permanent
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function UserIdentity({
  avatar,
  displayName,
  email,
}: {
  avatar: string | null;
  displayName: string;
  email: string | null;
}) {
  return (
    <div className="flex items-center gap-3">
      {avatar ? (
        <img
          src={avatar}
          alt={`${displayName}s profilbillede`}
          className="h-11 w-11 rounded-xl border border-white/10 object-cover"
        />
      ) : (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 font-black text-green-400">
          {displayName.charAt(0).toUpperCase()}
        </div>
      )}

      <div className="min-w-0">
        <p className="truncate font-semibold text-white">
          {displayName}
        </p>

        <p className="truncate text-xs text-zinc-500">
          {email ?? "Ingen e-mail"}
        </p>
      </div>
    </div>
  );
}

function formatDate(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Ingen dato";
  }

  return new Intl.DateTimeFormat("da-DK", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}