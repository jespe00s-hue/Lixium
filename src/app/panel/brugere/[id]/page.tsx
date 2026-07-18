import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db";

type UserRow = {
  id: number;
  discord_id: string;
  username: string | null;
  email: string | null;
  avatar: string | null;
  role: string | null;
  created_at: Date | string | null;
  last_login_at: Date | string | null;
};

async function getUser(id: number): Promise<UserRow | null> {
  const [rows] = await db.query(
    `
    SELECT
      u.id,
      u.discord_id,
      u.username,
      u.email,
      u.avatar,
      u.created_at,
      u.last_login_at,
      r.name AS role
    FROM users u
    LEFT JOIN user_roles ur ON ur.user_id = u.id
    LEFT JOIN roles r ON r.id = ur.role_id
    WHERE u.id = ?
    LIMIT 1
    `,
    [id]
  );

  const users = rows as UserRow[];

  return users[0] ?? null;
}

export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const userId = Number(id);

  if (!Number.isInteger(userId) || userId <= 0) {
    notFound();
  }

  const user = await getUser(userId);

  if (!user) {
    notFound();
  }

  const displayName =
    user.username ?? user.email ?? "Ukendt bruger";

  const firstLetter = displayName.charAt(0).toUpperCase();

  return (
    <section>
      <Link
        href="/panel/brugere"
        className="mb-6 inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400"
      >
        <span>←</span>
        Tilbage til brugere
      </Link>

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-green-500">
          Brugeradministration
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight">
          {displayName}
        </h2>

        <p className="mt-2 text-sm text-zinc-400">
          Profil, Discord-oplysninger og brugeraktivitet.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
          <div className="flex flex-col items-center text-center">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={`${displayName}s profilbillede`}
                className="h-28 w-28 rounded-2xl border border-green-500/20 object-cover"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-green-500/20 bg-green-500/10 text-4xl font-black text-green-400">
                {firstLetter}
              </div>
            )}

            <h3 className="mt-4 text-2xl font-black">
              {displayName}
            </h3>

            <span className="mt-3 inline-flex rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-bold capitalize text-green-400">
              {user.role ?? "member"}
            </span>

            <div className="mt-4 flex items-center gap-2 text-sm text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Aktiv konto
            </div>
          </div>

          <div className="mt-6 space-y-5 border-t border-white/[0.07] pt-6">
            <InfoRow label="Bruger-ID" value={String(user.id)} />
            <InfoRow label="Discord-ID" value={user.discord_id} />
            <InfoRow label="E-mail" value={user.email ?? "Ikke oplyst"} />
            <InfoRow label="Rolle" value={user.role ?? "member"} />
          </div>
        </aside>

        <div className="space-y-6">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
            <div className="border-b border-white/[0.07] px-5 py-4">
              <h3 className="font-bold">Minecraft-oplysninger</h3>
              <p className="mt-1 text-sm text-zinc-500">
                Minecraft-data bliver tilknyttet senere.
              </p>
            </div>

            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <InfoCard label="Minecraft-navn" value="Ikke tilknyttet" />
              <InfoCard label="Minecraft UUID" value="Ikke tilknyttet" />
              <InfoCard label="In-game rank" value="Ingen rank" />
              <InfoCard label="Senest set in-game" value="Ingen data" />
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
            <div className="border-b border-white/[0.07] px-5 py-4">
              <h3 className="font-bold">Aktivitet på hjemmesiden</h3>
              <p className="mt-1 text-sm text-zinc-500">
                Seneste login og registreringsdato.
              </p>
            </div>

            <div className="divide-y divide-white/[0.06]">
              <ActivityRow
                title="Registreret på hjemmesiden"
                description={formatDate(user.created_at)}
              />

              <ActivityRow
                title="Seneste login"
                description={formatDate(user.last_login_at)}
              />

              <ActivityRow
                title="Seneste handling"
                description="Ingen handlinger er registreret endnu."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
        {label}
      </p>

      <p className="mt-1 break-all text-sm text-zinc-300">
        {value}
      </p>
    </div>
  );
}

function InfoCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-black/20 p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
        {label}
      </p>

      <p className="mt-2 text-sm font-semibold text-zinc-300">
        {value}
      </p>
    </div>
  );
}

function ActivityRow({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-3 px-5 py-4">
      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-green-500" />

      <div>
        <p className="text-sm font-semibold text-white">
          {title}
        </p>

        <p className="mt-1 text-sm text-zinc-500">
          {description}
        </p>
      </div>
    </div>
  );
}

function formatDate(value: Date | string | null) {
  if (!value) {
    return "Ingen data";
  }

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Ingen data";
  }

  return new Intl.DateTimeFormat("da-DK", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(date);
}