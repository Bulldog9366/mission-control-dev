"use client";

import Link from "next/link";

function NavButton({
  title,
  href,
}: {
  title: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between border border-[#d4c4b4] bg-[#f6f1ea] px-4 py-4 text-sm font-semibold text-[#2f241d] transition hover:bg-[#efe6db]"
    >
      <span>{title}</span>
      <span className="text-[#9b6b3d]">→</span>
    </Link>
  );
}

function MissionCard({
  title,
  phase,
  status,
  profit,
  deadline,
}: {
  title: string;
  phase: string;
  status: string;
  profit: string;
  deadline: string;
}) {
  const statusColor =
    status === "GREEN"
      ? "bg-green-500"
      : status === "YELLOW"
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div className="rounded-xl border border-[#d8c7b6] bg-[#f8f4ee] p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#2d221c]">{title}</h2>

          <p className="mt-2 text-sm text-[#6f6258]">
            Phase:
            <span className="ml-2 font-semibold text-[#2d221c]">{phase}</span>
          </p>
        </div>

        <div className={`h-4 w-4 rounded-full ${statusColor}`} />
      </div>

      <div className="mt-5 grid gap-3 text-sm md:grid-cols-2">
        <div className="rounded-lg border border-[#e2d4c6] bg-white p-3">
          <p className="text-[#7a6d62]">Projected Profit</p>
          <p className="mt-1 text-lg font-bold text-[#2d221c]">{profit}</p>
        </div>

        <div className="rounded-lg border border-[#e2d4c6] bg-white p-3">
          <p className="text-[#7a6d62]">Next Deadline</p>
          <p className="mt-1 text-lg font-bold text-[#2d221c]">{deadline}</p>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button className="rounded-lg bg-[#9b6b3d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#82562d]">
          Open Mission
        </button>

        <button className="rounded-lg border border-[#cfb9a3] bg-white px-4 py-2 text-sm font-semibold text-[#2d221c] hover:bg-[#f3ece4]">
          Mission Logs
        </button>
      </div>
    </div>
  );
}

export default function MissionControlDashboard() {
  return (
    <main className="min-h-screen bg-[#a6784f]">
      <div className="mx-auto flex max-w-[1700px] gap-6 p-7">
        {/* LEFT COMMAND PANEL */}

        <aside className="w-[360px] rounded-2xl bg-[#efe7dc] p-6 shadow-2xl">
          <h1 className="text-4xl font-black tracking-tight text-[#2d221c]">
            Mission Control
          </h1>

          <p className="mt-2 text-sm text-[#6c5f55]">
            Real Estate Development Operations
          </p>

          <div className="my-6 h-px bg-[#cfb9a3]" />

          <div className="space-y-3">
            <NavButton title="Mission Dashboard" href="/" />
            <NavButton title="Mission Intake" href="/missions/new" />
            <NavButton title="Acquisition Review" href="#" />
            <NavButton title="Due Diligence" href="#" />
            <NavButton title="Financing" href="#" />
            <NavButton title="Permit Tracker" href="#" />
            <NavButton title="Construction Board" href="#" />
            <NavButton title="Budget Control" href="#" />
            <NavButton title="Mission Logs" href="#" />
            <NavButton title="Document Vault" href="#" />
            <NavButton title="Sales & Exit" href="#" />
            <NavButton title="Operations Assistant" href="#" />
          </div>
        </aside>

        {/* MAIN WORKSPACE */}

        <section className="flex-1 space-y-6">
          {/* STATUS BAR */}

          <div className="grid gap-4 md:grid-cols-5">
            <div className="rounded-xl bg-[#f5eee5] p-5 shadow-md">
              <p className="text-sm text-[#786a5f]">Active Missions</p>
              <p className="mt-2 text-3xl font-black text-[#2d221c]">6</p>
            </div>

            <div className="rounded-xl bg-[#f5eee5] p-5 shadow-md">
              <p className="text-sm text-[#786a5f]">Due Diligence</p>
              <p className="mt-2 text-3xl font-black text-[#2d221c]">2</p>
            </div>

            <div className="rounded-xl bg-[#f5eee5] p-5 shadow-md">
              <p className="text-sm text-[#786a5f]">Construction Active</p>
              <p className="mt-2 text-3xl font-black text-[#2d221c]">3</p>
            </div>

            <div className="rounded-xl bg-[#f5eee5] p-5 shadow-md">
              <p className="text-sm text-[#786a5f]">Permit Delays</p>
              <p className="mt-2 text-3xl font-black text-[#2d221c]">1</p>
            </div>

            <div className="rounded-xl bg-[#f5eee5] p-5 shadow-md">
              <p className="text-sm text-[#786a5f]">Budget Risk</p>
              <p className="mt-2 text-3xl font-black text-[#2d221c]">1</p>
            </div>
          </div>

          {/* HEADER */}

          <div className="flex items-center justify-between rounded-2xl bg-[#efe7dc] px-6 py-5 shadow-xl">
            <div>
              <h2 className="text-3xl font-black text-[#2d221c]">
                Active Missions
              </h2>

              <p className="mt-1 text-sm text-[#72655b]">
                Operational overview of all active development projects.
              </p>
            </div>

            <Link
              href="/missions/new"
              className="rounded-xl bg-[#9b6b3d] px-5 py-3 text-sm font-bold text-white hover:bg-[#82562d]"
            >
              + New Mission
            </Link>
          </div>

          {/* MISSION GRID */}

          <div className="grid gap-5 xl:grid-cols-2">
            <MissionCard
              title="Auburn Townhome Project"
              phase="Due Diligence"
              status="YELLOW"
              profit="$182,000"
              deadline="Survey Review"
            />

            <MissionCard
              title="Tacoma Infill Development"
              phase="Permitting"
              status="GREEN"
              profit="$265,000"
              deadline="Building Permit"
            />

            <MissionCard
              title="Kent Duplex Conversion"
              phase="Construction"
              status="RED"
              profit="$94,000"
              deadline="Electrical Inspection"
            />

            <MissionCard
              title="Lakewood ADU Project"
              phase="Financing"
              status="GREEN"
              profit="$118,000"
              deadline="Final Loan Approval"
            />
          </div>
        </section>
      </div>
    </main>
  );
}