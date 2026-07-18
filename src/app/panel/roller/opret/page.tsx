import Link from "next/link";
import db from "@/lib/db";

import { createRole } from "../actions";

type PermissionRow = {
  id: number;
  permission_key: string;
  display_name: string;
  description: string | null;
  category: string | null;
};

async function getPermissions(): Promise<PermissionRow[]> {
  const [rows] = await db.query(
    `
    SELECT
      id,
      permission_key,
      display_name,
      description,
      category
    FROM permissions
    ORDER BY
      COALESCE(category, 'Andet'),
      display_name
    `
  );

  return rows as PermissionRow[];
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

export default async function OpretRollePage() {
  const permissions = await getPermissions();
  const permissionGroups = groupPermissions(permissions);

  return (
    <section>
      <Link
        href="/panel/roller"
        className="mb-6 inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400"
      >
        <span>←</span>
        Tilbage til roller
      </Link>

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-green-500">
          Rolleadministration
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight">
          Opret rolle
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
          Opret en ny rolle, og vælg hvilke permissions rollen skal have.
        </p>
      </div>

      <form action={createRole} className="space-y-6">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h3 className="font-bold">Rolleoplysninger</h3>

            <p className="mt-1 text-sm text-zinc-500">
              Vælg rollens interne navn, visningsnavn og beskrivelse.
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
                required
                placeholder="f.eks. builder"
                className="w-full rounded-xl border border-white/[0.09] bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-green-500/50"
              />

              <p className="mt-2 text-xs text-zinc-600">
                Bruges internt i systemet. Mellemrum bliver automatisk lavet
                om til bindestreger.
              </p>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-zinc-300">
                Visningsnavn
              </span>

              <input
                type="text"
                name="displayName"
                required
                placeholder="f.eks. Builder"
                className="w-full rounded-xl border border-white/[0.09] bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-green-500/50"
              />
            </label>

            <label className="block lg:col-span-2">
              <span className="mb-2 block text-sm font-semibold text-zinc-300">
                Beskrivelse
              </span>

              <textarea
                name="description"
                rows={4}
                placeholder="Beskriv hvad rollen bruges til..."
                className="w-full resize-y rounded-xl border border-white/[0.09] bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-green-500/50"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h3 className="font-bold">Permissions</h3>

            <p className="mt-1 text-sm text-zinc-500">
              Vælg hvilke rettigheder alle brugere med rollen skal have.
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
                      <h4 className="font-bold text-white">{category}</h4>

                      <p className="mt-1 text-xs text-zinc-600">
                        {categoryPermissions.length} rettighed
                        {categoryPermissions.length === 1 ? "" : "er"}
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

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/panel/roller"
            className="inline-flex items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
          >
            Annuller
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-xl border border-green-500/30 bg-green-500/10 px-6 py-3 text-sm font-bold text-green-400 transition hover:bg-green-500 hover:text-black"
          >
            Opret rolle
          </button>
        </div>
      </form>
    </section>
  );
}