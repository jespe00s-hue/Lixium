import Link from "next/link";
import db from "@/lib/db";

type UserRow = {
  id: number;
  discord_id: string;
  username: string | null;
  email: string | null;
  avatar: string | null;
  role: string | null;
};

async function getUsers(): Promise<UserRow[]> {
  const [rows] = await db.query(
    `
    SELECT
      u.id,
      u.discord_id,
      u.username,
      u.email,
      u.avatar,
      r.name AS role
    FROM users u
    LEFT JOIN user_roles ur ON ur.user_id = u.id
    LEFT JOIN roles r ON r.id = ur.role_id
    ORDER BY u.id DESC
    `
  );

  return rows as UserRow[];
}

export default async function BrugerePage() {
  const users = await getUsers();

  return (
    <section>
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-green-500">
          Administration
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight">
          Brugere
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
          Her vises alle brugere, som har logget ind på Lixium med Discord.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025]">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <div>
            <h3 className="font-bold">Registrerede brugere</h3>

            <p className="mt-1 text-sm text-zinc-500">
              {users.length} bruger{users.length === 1 ? "" : "e"} registreret
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-b border-white/[0.07] bg-black/20 text-xs uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Bruger</th>
                <th className="px-5 py-4 font-semibold">Discord ID</th>
                <th className="px-5 py-4 font-semibold">Rolle</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">
                  Handlinger
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.06]">
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-14 text-center text-zinc-500"
                  >
                    Ingen brugere blev fundet i databasen.
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const displayName =
                    user.username ?? user.email ?? "Ukendt bruger";

                  const firstLetter = displayName
                    .charAt(0)
                    .toUpperCase();

                  return (
                    <tr
                      key={user.id}
                      className="transition hover:bg-white/[0.025]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {user.avatar ? (
                            <img
                              src={user.avatar}
                              alt={`${displayName}s profilbillede`}
                              className="h-10 w-10 rounded-xl border border-white/10 object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 font-bold text-green-400">
                              {firstLetter}
                            </div>
                          )}

                          <div>
                            <p className="font-semibold text-white">
                              {displayName}
                            </p>

                            <p className="text-xs text-zinc-500">
                              {user.email ?? "Ingen e-mail"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 font-mono text-xs text-zinc-400">
                        {user.discord_id}
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-bold capitalize text-green-400">
                          {user.role ?? "member"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-2 text-sm text-zinc-300">
                          <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                          Aktiv
                        </span>
                      </td>

<td className="px-5 py-4 text-right">
  <Link
    href={`/panel/brugere/${user.id}`}
    className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-zinc-300 transition hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400"
  >
    Se bruger
  </Link>
</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}