import { auth } from "@/auth";
import { redirect } from "next/navigation";

const dashboardCards = [
  {
    title: "Spillere online",
    value: "184",
    description: "Aktive spillere lige nu",
  },
  {
    title: "Nye reports",
    value: "3",
    description: "Afventer behandling",
  },
  {
    title: "Aktive bans",
    value: "27",
    description: "Spillere med aktiv straf",
  },
  {
    title: "Serverstatus",
    value: "Online",
    description: "Alle systemer kører",
  },
];

const activities = [
  {
    title: "Warn opdaterede en spiller",
    time: "2 minutter siden",
  },
  {
    title: "aVen3k_ ændrede en rolle",
    time: "14 minutter siden",
  },
  {
    title: "Et nyt report blev oprettet",
    time: "31 minutter siden",
  },
];

export default async function PanelPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }

  if (
    session.user.role !== "owner" &&
    session.user.role !== "admin"
  ) {
    redirect("/");
  }

  return (
    <section>
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-orange-500">
            Overblik
          </p>
          <h2 className="mt-1 text-3xl font-bold">Dashboard</h2>
        </div>

        <button
          type="button"
          className="rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-orange-400"
        >
          Opdater data
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardCards.map((card) => (
          <article
            key={card.title}
            className="rounded-2xl border border-white/10 bg-[#151518] p-5 shadow-xl shadow-black/20"
          >
            <p className="text-sm text-zinc-400">{card.title}</p>

            <p className="my-3 text-3xl font-bold">{card.value}</p>

            <p className="text-sm text-zinc-600">{card.description}</p>
          </article>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-white/10 bg-[#151518] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-orange-500">
                Seneste aktivitet
              </p>
              <h3 className="mt-1 text-xl font-bold">Staff-log</h3>
            </div>

            <button
              type="button"
              className="text-sm text-zinc-400 transition hover:text-white"
            >
              Se alle
            </button>
          </div>

          <div>
            {activities.map((activity) => (
              <div
                key={activity.title}
                className="flex items-center gap-3 border-t border-white/5 py-4"
              >
                <div className="h-2.5 w-2.5 rounded-full bg-orange-500 shadow-[0_0_14px_rgba(249,115,22,0.8)]" />

                <div>
                  <p className="font-medium">{activity.title}</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#151518] p-5">
          <div className="mb-4">
            <p className="text-xs uppercase tracking-[0.18em] text-orange-500">
              Systemstatus
            </p>
            <h3 className="mt-1 text-xl font-bold">Servere</h3>
          </div>

          <div>
            <StatusRow name="Minecraft-server" status="Online" />
            <StatusRow name="Database" status="Online" />
            <StatusRow name="Discord-bot" status="Ikke tilsluttet" />
          </div>
        </section>
      </div>
    </section>
  );
}

function StatusRow({
  name,
  status,
}: {
  name: string;
  status: string;
}) {
  const isOnline = status === "Online";

  return (
    <div className="flex items-center justify-between border-t border-white/5 py-4">
      <span className="text-zinc-400">{name}</span>

      <span
        className={
          isOnline
            ? "rounded-full bg-green-500/10 px-3 py-1 text-sm font-semibold text-green-400"
            : "rounded-full bg-zinc-500/10 px-3 py-1 text-sm font-semibold text-zinc-400"
        }
      >
        {status}
      </span>
    </div>
  );
}