import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db";

type RoleRow = {
  id: number;
  name: string;
  display_name: string;
  description: string | null;
  is_system_role: number;
  created_at: Date | string;
};

type RoleUserRow = {
  id: number;
  username: string | null;
  email: string | null;
  avatar: string | null;
  assigned_at: Date | string;
  assigned_by_name: string | null;
};

type PermissionRow = {
  id: number;
  permission_key: string;
  display_name: string;
  description: string | null;
  category: string | null;
};

async function getRole(id: number): Promise<RoleRow | null> {
  const [rows] = await db.query(
    `
    SELECT
      id,
      name,
      display_name,
      description,
      is_system_role,
      created_at
    FROM roles
    WHERE id = ?
    LIMIT 1
    `,
    [id]
  );

  const roles = rows as RoleRow[];

  return roles[0] ?? null;
}

async function getRoleUsers(roleId: number): Promise<RoleUserRow[]> {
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
    INNER JOIN users u ON u.id = ur.user_id
    LEFT JOIN users assigned_by_user ON assigned_by_user.id = ur.assigned_by
    WHERE ur.role_id = ?
    ORDER BY ur.assigned_at DESC
    `,
    [roleId]
  );

  return rows as RoleUserRow[];
}

async function getRolePermissions(
  roleId: number
): Promise<PermissionRow[]> {
  const [rows] = await db.query(
    `
    SELECT
      p.id,
      p.permission_key,
      p.display_name,
      p.description,
      p.category
    FROM role_permissions rp
    INNER JOIN permissions p ON p.id = rp.permission_id
    WHERE rp.role_id = ?
    ORDER BY p.category ASC, p.display_name ASC
    `,
    [roleId]
  );

  return rows as PermissionRow[];
}

export default async function RolePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const roleId = Number(id);

  if (!Number.isInteger(roleId) || roleId <= 0) {
    notFound();
  }

  const [role, users, permissions] = await Promise.all([
    getRole(roleId),
    getRoleUsers(roleId),
    getRolePermissions(roleId),
  ]);

  if (!role) {
    notFound();
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/panel/roller"
          className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400"
        >
          <span>←</span>
          Tilbage til roller
        </Link>

        <Link
          href={`/panel/roller/${role.id}/rediger`}
          className="inline-flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-2.5 text-sm font-bold text-green-400 transition hover:bg-green-500 hover:text-black"
        >
          Rediger rolle
        </Link>
      </div>

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-green-500">
          Rolleadministration
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h2 className="text-3xl font-black tracking-tight">
            {role.display_name}
          </h2>

          {role.is_system_role === 1 && (
            <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-bold text-green-400">
              Systemrolle
            </span>
          )}
        </div>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
          {role.description ?? "Denne rolle har ingen beskrivelse endnu."}
        </p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <SummaryCard
          label="Brugere"
          value={String(users.length)}
          description="Har denne rolle"
        />

        <SummaryCard
          label="Permissions"
          value={String(permissions.length)}
          description="Er bundet til rollen"
        />

        <SummaryCard
          label="Oprettet"
          value={formatDate(role.created_at)}
          description={role.name}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h3 className="font-bold">Brugere med rollen</h3>

            <p className="mt-1 text-sm text-zinc-500">
              Hvem der har rollen, og hvornår de fik den.
            </p>
          </div>

          {users.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-zinc-500">
              Ingen brugere har denne rolle.
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {users.map((user) => {
                const displayName =
                  user.username ?? user.email ?? "Ukendt bruger";

                return (
                  <div
                    key={user.id}
                    className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={`${displayName}s profilbillede`}
                          className="h-11 w-11 rounded-xl border border-white/10 object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 font-black text-green-400">
                          {displayName.charAt(0).toUpperCase()}
                        </div>
                      )}

                      <div>
                        <p className="font-semibold text-white">
                          {displayName}
                        </p>

                        <p className="mt-1 text-xs text-zinc-500">
                          Tildelt {formatDate(user.assigned_at)}
                        </p>

                        <p className="mt-1 text-xs text-zinc-500">
                          Af {user.assigned_by_name ?? "Ukendt"}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/panel/brugere/${user.id}`}
                      className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-zinc-300 transition hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400"
                    >
                      Se bruger
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h3 className="font-bold">Permissions</h3>

            <p className="mt-1 text-sm text-zinc-500">
              Rettigheder som alle brugere med rollen får.
            </p>
          </div>

          {permissions.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-zinc-500">
              Rollen har endnu ingen permissions.
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {permissions.map((permission) => (
                <div key={permission.id} className="px-5 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">
                        {permission.display_name}
                      </p>

                      <p className="mt-1 font-mono text-xs text-green-400">
                        {permission.permission_key}
                      </p>
                    </div>

                    <span className="rounded-full border border-white/[0.08] bg-black/20 px-2.5 py-1 text-xs text-zinc-400">
                      {permission.category ?? "Andet"}
                    </span>
                  </div>

                  {permission.description && (
                    <p className="mt-2 text-sm leading-6 text-zinc-500">
                      {permission.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SummaryCard({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-600">
        {label}
      </p>

      <p className="mt-2 text-xl font-black text-white">{value}</p>

      <p className="mt-1 text-sm text-zinc-500">{description}</p>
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