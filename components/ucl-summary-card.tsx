"use client"

import Image from "next/image"
import { ArrowDown, CalendarClock, Sparkles, Trophy } from "lucide-react"
import type { Match, StandingRow } from "@/lib/football-api"

function getUclZone(rank: number) {
  if (rank <= 8) {
    return {
      label: "Octavos directos (Top 8)",
      badgeClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
    }
  }
  if (rank <= 24) {
    return {
      label: "Zona de Playoffs (9–24)",
      badgeClass: "bg-sky-500/15 text-sky-700 dark:text-sky-400 border-sky-500/30",
    }
  }
  return {
    label: "Zona de eliminación (25–36)",
    badgeClass: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/30",
  }
}

export function UclSummaryCard({
  teamName,
  teamId,
  standings,
  isLoadingStandings,
  upcomingUclMatches,
  onViewStandings,
  onSelectMatch,
}: {
  teamName: string
  teamId: string
  standings?: StandingRow[]
  isLoadingStandings: boolean
  upcomingUclMatches: Match[]
  onViewStandings: () => void
  onSelectMatch: (matchId: string, league?: string) => void
}) {
  const row = standings?.find((r) => String(r.teamId) === String(teamId))
  const zone = row ? getUclZone(row.rank) : null

  return (
    <section className="mb-8 overflow-hidden rounded-2xl border border-[#004d98]/30 bg-card/80 p-5 shadow-sm backdrop-blur-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#004d98] to-[#a50044] text-white shadow-sm">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-foreground">
              UEFA Champions League · Cómo va {teamName}
            </h3>
            <p className="text-[11px] text-muted-foreground">
              Posición actual en Fase de Liga y próximos compromisos
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewStandings}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#004d98]/30 bg-[#004d98]/10 px-3 py-1.5 text-xs font-bold text-[#004d98] dark:text-sky-300 transition-colors hover:bg-[#004d98]/20"
        >
          <Trophy className="h-3.5 w-3.5" />
          <span>Ver tabla completa</span>
          <ArrowDown className="h-3 w-3" />
        </button>
      </div>

      {/* Posición actual en Champions */}
      {isLoadingStandings ? (
        <div className="mb-4 h-16 animate-pulse rounded-xl bg-muted/60" />
      ) : row && zone ? (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-background/60 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--team-accent)] text-lg font-black text-[var(--team-accent-foreground)] shadow-sm">
              #{row.rank}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-foreground">
                  {row.points} pts
                </span>
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${zone.badgeClass}`}>
                  {zone.label}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {row.played} PJ · {row.wins}G {row.draws}E {row.losses}P · DG {row.goalDiff}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <p className="mb-4 text-xs text-muted-foreground">
          Tabla de Champions League no disponible en este momento.
        </p>
      )}

      {/* Próximos partidos en Champions */}
      <div>
        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <CalendarClock className="h-3.5 w-3.5 text-[#a50044] dark:text-rose-400" />
          <span>Próximos juegos en Champions</span>
        </div>

        {upcomingUclMatches.length > 0 ? (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {upcomingUclMatches.slice(0, 4).map((m) => {
              const dt = new Date(m.date)
              const dateLabel = dt.toLocaleDateString("es-ES", {
                weekday: "short",
                day: "2-digit",
                month: "short",
              })
              const timeLabel = dt.toLocaleTimeString("es-ES", {
                hour: "2-digit",
                minute: "2-digit",
              })
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onSelectMatch(m.id, m.competition?.slug || "uefa.champions")}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/60 p-3 text-left transition-all hover:border-[var(--team-accent)]/60 hover:bg-background"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                      {m.home.logo && (
                        <Image src={m.home.logo} alt="" width={18} height={18} className="h-4 w-4 object-contain" unoptimized />
                      )}
                      <span className="truncate">{m.home.name}</span>
                      <span className="font-normal text-muted-foreground">vs</span>
                      {m.away.logo && (
                        <Image src={m.away.logo} alt="" width={18} height={18} className="h-4 w-4 object-contain" unoptimized />
                      )}
                      <span className="truncate">{m.away.name}</span>
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground capitalize">
                      {dateLabel} · {m.state === "in" ? "EN VIVO" : timeLabel}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            No hay próximos partidos pendientes en Champions League.
          </p>
        )}
      </div>
    </section>
  )
}
