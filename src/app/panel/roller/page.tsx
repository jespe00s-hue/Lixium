import Link from "next/link";
import db from "@/lib/db";

type RoleRow = {
  id: number;
  name: string;
  display_name: string | null;
  description: string | null;
  is_system_role: number;
  user_count: number;
  permission_count: number;
};

async function getRoles(): Promise<RoleRow[]> {
  const [rows] = await db.query(
    `
    SELECT
      r.id,
      r.name,
      r.display_name,
      r.description,
      r.is_system_role,
      COUNT(DISTINCT ur.user_id) AS user_count,
      COUNT(DISTINCT rp.permission_id) AS permission_count
    FROM roles r
    LEFT JOIN user_roles ur ON ur.role_id = r.id
    LEFT JOIN role_permissions rp ON rp.role_id = r.id
    GROUP BY
      r.id,
      r.name,
      r.display_name,
      r.description,
      r.is_system_role
    ORDER BY
      CASE r.name
        WHEN 'owner' THEN 1
        WHEN 'admin' THEN 2
        WHEN 'moderator' THEN 3
        WHEN 'member' THEN 4
        ELSE 5
      END,
      r.name ASC
    `
  );

  return rows as RoleRow[];
}

function getRoleLabel(role: RoleRow) {
  if (role.display_name) {
    return role.display_name;
  }

  switch (role.name.toLowerCase()) {
    case "owner":
      return "Owner";
    case "admin":
      return "Administrator";
    case "moderator":
      return "Moderator";
    case "member":
      return "Medlem";
    default:
      return role.name;
  }
}

function getRoleDescription(role: RoleRow) {
  if (role.description) {
    return role.description;
  }

  switch (role.name.toLowerCase()) {
    case "owner":
      return "Har fuld adgang til hele Lixium-systemet.";
    case "admin":
      return "Administrerer brugere, roller og hjemmesidens indhold.";
    case "moderator":
      return "Hjælper med moderation, brugere og forum.";
    case "member":
      return "Standardrollen for almindelige brugere.";
    default:
      return "Brugerdefineret rolle i Lixium.";
  }
}

function getRoleBadgeClasses(roleName: string) {
  switch (roleName.toLowerCase()) {
    case "owner":
      return "border-green-500/30 bg-green-500/10 text-green-400";
    case "admin":
      return "border-red-500/30 bg-red-500/10 text-red-400";
    case "moderator":
      return "border-blue-500/30 bg-blue-500/10 text-blue-400";
    default:
      return "border-zinc-500/30 bg-zinc-500/10 text-zinc-300";
  }
}

export default async function RollerPage() {
  const roles = await getRoles();

  const totalUsers = roles.reduce(
    (total, role) => total + Number(role.user_count),
    0
  );

  return (
    <section>
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-green-500">
            Adgangsstyring
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight">
            Roller
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
            Administrer rollerne, som bestemmer brugernes adgang til Lixium.
          </p>
        </div>

        <Link
          href="/panel/roller/opret"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm font-bold text-green-400 transition hover:bg-green-500 hover:text-black"
        >
          <span className="text-lg">+</span>
          Opret rolle
        </Link>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <SummaryCard
          label="Roller"
          value={String(roles.length)}
          description="Oprettet i systemet"
        />

        <SummaryCard
          label="Brugere med roller"
          value={String(totalUsers)}
          description="Samlede rolletilknytninger"
        />

        <SummaryCard
          label="System"
          value="Aktivt"
          description="Rollebaseret adgang"
        />
      </div>

      {roles.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] px-6 py-16 text-center">
          <h3 className="text-lg font-bold">Ingen roller fundet</h3>

          <p className="mt-2 text-sm text-zinc-500">
            Der er endnu ikke oprettet roller i databasen.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {roles.map((role) => {
            const roleLabel = getRoleLabel(role);

            return (
              <article
                key={role.id}
                className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition hover:border-green-500/20 hover:bg-green-500/[0.025]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-black/30 text-lg font-black text-green-400">
                      {roleLabel.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-black">
                          {roleLabel}
                        </h3>

                        <span
                          className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold capitalize ${getRoleBadgeClasses(
                            role.name
                          )}`}
                        >
                          {role.name}
                        </span>

                        {role.is_system_role === 1 && (
                          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-bold text-zinc-400">
                            Systemrolle
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-sm leading-6 text-zinc-500">
                        {getRoleDescription(role)}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-lg border border-white/[0.07] bg-black/20 px-2.5 py-1.5 font-mono text-xs text-zinc-500">
                    ID {role.id}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-5">
                  <RoleStat
                    label="Brugere"
                    value={String(role.user_count)}
                  />

                  <RoleStat
                    label="Permissions"
                    value={String(role.permission_count)}
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={`/panel/roller/${role.id}`}
                    className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400"
                  >
                    Se rolle
                  </Link>

                  <Link
                    href={`/panel/roller/${role.id}/rediger`}
                    className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400"
                  >
                    Rediger
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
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

      <p className="mt-2 text-2xl font-black text-white">
        {value}
      </p>

      <p className="mt-1 text-sm text-zinc-500">
        {description}
      </p>
    </div>
  );
}

function RoleStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-black/20 p-3">
      <p className="text-xs uppercase tracking-wider text-zinc-600">
        {label}
      </p>

      <p className="mt-1 text-lg font-black text-white">
        {value}
      </p>
    </div>
  );
}