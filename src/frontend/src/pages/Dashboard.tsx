import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Navigate } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Edit3,
  History,
  Save,
  X,
} from "lucide-react";
import { Fragment, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/useAuth";
import {
  useAuditTrail,
  useCorrectTimesheet,
  useEmployeeTimesheet,
  useTimesheetSummaries,
} from "../hooks/useEmployees";
import {
  AuditAction,
  DAG_LABELS,
  DAYS_ORDER,
  type DayEntry,
  type DayOfWeek,
  type TimesheetRow,
  TimesheetStatus,
  type UserId,
  type WeekKey,
  emptyDayEntries,
  getISOWeek,
} from "../types";

// ── helpers ──────────────────────────────────────────────────────────────────

function weekKeyFromOffset(offset: number): WeekKey {
  const now = new Date();
  now.setDate(now.getDate() + offset * 7);
  return {
    week: BigInt(getISOWeek(now)),
    year: BigInt(now.getFullYear()),
  };
}

function numVal(v: bigint): string {
  return v === 0n ? "" : (Number(v) / 10).toFixed(1);
}

function parseNum(s: string): bigint {
  const n = Number.parseFloat(s);
  if (Number.isNaN(n) || n < 0) return 0n;
  return BigInt(Math.round(n * 10));
}

function formatTs(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleString("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const EMPTY_ROW: TimesheetRow = {
  werkadres: "",
  uren: 0n,
  ziek: 0n,
  onbetaaldVerlof: 0n,
  betaaldVerlof: 0n,
  kmEigenAuto: 0n,
  reisuren: 0n,
};

// ── sub-components ────────────────────────────────────────────────────────────

interface TimesheetTableProps {
  entries: DayEntry[];
  editable: boolean;
  onChange?: (
    dag: DayOfWeek,
    rowKey: "row1" | "row2",
    field: keyof TimesheetRow,
    value: string,
  ) => void;
}

function TimesheetTable({ entries, editable, onChange }: TimesheetTableProps) {
  const totalUren = entries.reduce((s, e) => s + e.row1.uren + e.row2.uren, 0n);
  const totalZiek = entries.reduce((s, e) => s + e.row1.ziek + e.row2.ziek, 0n);
  const totalOnbetaald = entries.reduce(
    (s, e) => s + e.row1.onbetaaldVerlof + e.row2.onbetaaldVerlof,
    0n,
  );
  const totalBetaald = entries.reduce(
    (s, e) => s + e.row1.betaaldVerlof + e.row2.betaaldVerlof,
    0n,
  );
  const totalKm = entries.reduce(
    (s, e) => s + e.row1.kmEigenAuto + e.row2.kmEigenAuto,
    0n,
  );
  const totalReis = entries.reduce(
    (s, e) => s + e.row1.reisuren + e.row2.reisuren,
    0n,
  );

  return (
    <div className="overflow-x-auto rounded-md border border-border">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-primary text-primary-foreground">
            <th className="text-left px-3 py-2 font-semibold w-24">Dag</th>
            <th className="text-right px-3 py-2 font-semibold w-16">Uren</th>
            <th className="text-left px-3 py-2 font-semibold min-w-[160px]">
              Projectnaam
            </th>
            <th className="text-right px-3 py-2 font-semibold w-14">Ziek</th>
            <th className="text-right px-3 py-2 font-semibold w-28">
              Onbet. verlof
            </th>
            <th className="text-right px-3 py-2 font-semibold w-24">
              Bet. verlof
            </th>
            <th className="text-right px-3 py-2 font-semibold w-28">
              KM eigen auto
            </th>
            <th className="text-right px-3 py-2 font-semibold w-20">
              Reisuren
            </th>
          </tr>
        </thead>
        <tbody>
          {DAYS_ORDER.map((dag, idx) => {
            const entry = entries.find((e) => e.dag === dag) ?? {
              dag,
              row1: { ...EMPTY_ROW },
              row2: { ...EMPTY_ROW },
            };
            const rowBg = idx % 2 === 0 ? "bg-background" : "bg-muted/30";

            function cell(
              rowKey: "row1" | "row2",
              field: keyof TimesheetRow,
              value: bigint | string,
            ) {
              const isText = field === "werkadres";
              if (editable && onChange) {
                return (
                  <td className={isText ? "px-1 py-1" : "text-right px-1 py-1"}>
                    <Input
                      type={isText ? "text" : "number"}
                      min={isText ? undefined : 0}
                      step={isText ? undefined : 0.1}
                      value={isText ? String(value) : numVal(value as bigint)}
                      onChange={(e) =>
                        onChange(dag, rowKey, field, e.target.value)
                      }
                      placeholder={isText ? "Projectnaam" : ""}
                      className={`h-7 text-sm ${isText ? "min-w-[140px]" : "w-14 text-right"}`}
                      data-ocid={`edit-${dag}-${rowKey}-${field}`}
                    />
                  </td>
                );
              }
              return (
                <td
                  className={`px-3 py-2 ${isText ? "" : "text-right"} text-foreground`}
                >
                  {isText
                    ? String(value) || (
                        <span className="text-muted-foreground">—</span>
                      )
                    : (value as bigint) === 0n
                      ? "—"
                      : String(value)}
                </td>
              );
            }

            return (
              <Fragment key={dag}>
                <tr className={rowBg}>
                  <td
                    className="px-3 py-2 font-semibold text-foreground"
                    rowSpan={2}
                  >
                    {DAG_LABELS[dag]}
                  </td>
                  {cell("row1", "uren", entry.row1.uren)}
                  {cell("row1", "werkadres", entry.row1.werkadres)}
                  {cell("row1", "ziek", entry.row1.ziek)}
                  {cell("row1", "onbetaaldVerlof", entry.row1.onbetaaldVerlof)}
                  {cell("row1", "betaaldVerlof", entry.row1.betaaldVerlof)}
                  {cell("row1", "kmEigenAuto", entry.row1.kmEigenAuto)}
                  {cell("row1", "reisuren", entry.row1.reisuren)}
                </tr>
                <tr
                  key={`${dag}-r2`}
                  className={`${rowBg} border-b border-border`}
                >
                  {cell("row2", "uren", entry.row2.uren)}
                  {cell("row2", "werkadres", entry.row2.werkadres)}
                  {cell("row2", "ziek", entry.row2.ziek)}
                  {cell("row2", "onbetaaldVerlof", entry.row2.onbetaaldVerlof)}
                  {cell("row2", "betaaldVerlof", entry.row2.betaaldVerlof)}
                  {cell("row2", "kmEigenAuto", entry.row2.kmEigenAuto)}
                  {cell("row2", "reisuren", entry.row2.reisuren)}
                </tr>
              </Fragment>
            );
          })}
          {/* Totals */}
          <tr
            className="bg-success text-success-foreground font-semibold"
            data-ocid="detail-totals"
          >
            <td className="px-3 py-2">Totaal</td>
            <td className="text-right px-3 py-2">
              {(Number(totalUren) / 10).toFixed(1)}
            </td>
            <td className="px-3 py-2" />
            <td className="text-right px-3 py-2">
              {(Number(totalZiek) / 10).toFixed(1)}
            </td>
            <td className="text-right px-3 py-2">
              {(Number(totalOnbetaald) / 10).toFixed(1)}
            </td>
            <td className="text-right px-3 py-2">
              {(Number(totalBetaald) / 10).toFixed(1)}
            </td>
            <td className="text-right px-3 py-2">
              {(Number(totalKm) / 10).toFixed(1)}
            </td>
            <td className="text-right px-3 py-2">
              {(Number(totalReis) / 10).toFixed(1)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

// ── employee detail panel ────────────────────────────────────────────────────

interface EmployeeDetailProps {
  employeeId: UserId;
  employeeName: string;
  weekKey: WeekKey;
  onClose: () => void;
}

function EmployeeDetail({
  employeeId,
  employeeName,
  weekKey,
  onClose,
}: EmployeeDetailProps) {
  const { data: timesheet, isLoading } = useEmployeeTimesheet(
    employeeId,
    weekKey,
  );
  const { data: auditEntries, isLoading: auditLoading } = useAuditTrail(
    employeeId,
    weekKey,
  );
  const correctMutation = useCorrectTimesheet();

  const [editMode, setEditMode] = useState(false);
  const [editEntries, setEditEntries] = useState<DayEntry[]>(emptyDayEntries());
  const [reden, setReden] = useState("");
  const [showAudit, setShowAudit] = useState(false);

  function startEdit() {
    setEditEntries(
      timesheet?.entries && timesheet.entries.length > 0
        ? timesheet.entries.map((e) => ({ ...e }))
        : emptyDayEntries(),
    );
    setReden("");
    setEditMode(true);
  }

  function cancelEdit() {
    setEditMode(false);
    setReden("");
  }

  function updateRow(
    dag: DayOfWeek,
    rowKey: "row1" | "row2",
    field: keyof TimesheetRow,
    value: string,
  ) {
    setEditEntries((prev) =>
      prev.map((entry) => {
        if (entry.dag !== dag) return entry;
        const row = entry[rowKey];
        const updated: TimesheetRow =
          field === "werkadres"
            ? { ...row, werkadres: value }
            : { ...row, [field]: parseNum(value) };
        return { ...entry, [rowKey]: updated };
      }),
    );
  }

  async function handleSaveCorrection() {
    if (!reden.trim()) {
      toast.error("Vul een reden voor de correctie in");
      return;
    }
    try {
      await correctMutation.mutateAsync({
        employeeId,
        weekKey,
        entries: editEntries,
        reason: reden.trim(),
      });
      toast.success("Correctie opgeslagen");
      setEditMode(false);
      setReden("");
    } catch {
      toast.error("Opslaan mislukt");
    }
  }

  const displayEntries = editMode
    ? editEntries
    : timesheet?.entries && timesheet.entries.length > 0
      ? timesheet.entries
      : emptyDayEntries();

  return (
    <div
      className="border-t border-border bg-muted/20 px-4 pb-6 pt-4"
      data-ocid="employee-detail"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="font-display font-semibold text-foreground">
            {employeeName}
          </span>
          <span className="text-muted-foreground text-sm">
            — urenstaat detail
          </span>
        </div>
        <div className="flex items-center gap-2">
          {!editMode && (
            <Button
              variant="outline"
              size="sm"
              onClick={startEdit}
              className="gap-1.5"
              data-ocid="btn-corrigeren"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Corrigeren
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Sluiten"
            data-ocid="btn-detail-close"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Timesheet table */}
      {isLoading ? (
        <Skeleton className="h-64 w-full rounded-md" />
      ) : (
        <TimesheetTable
          entries={displayEntries}
          editable={editMode}
          onChange={editMode ? updateRow : undefined}
        />
      )}

      {/* Correction reason + save */}
      {editMode && (
        <div
          className="mt-4 p-4 bg-card border border-border rounded-md space-y-3"
          data-ocid="correction-form"
        >
          <label
            htmlFor="reden-correctie"
            className="block text-sm font-medium text-foreground"
          >
            Reden correctie{" "}
            <span className="text-destructive" aria-label="verplicht">
              *
            </span>
          </label>
          <Input
            id="reden-correctie"
            value={reden}
            onChange={(e) => setReden(e.target.value)}
            placeholder="Beschrijf de reden voor de correctie..."
            className="w-full"
            data-ocid="input-reden-correctie"
          />
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={cancelEdit}
              data-ocid="btn-cancel-correction"
            >
              Annuleren
            </Button>
            <Button
              size="sm"
              onClick={handleSaveCorrection}
              disabled={correctMutation.isPending || !reden.trim()}
              className="gap-1.5"
              data-ocid="btn-save-correction"
            >
              <Save className="h-3.5 w-3.5" />
              Opslaan correctie
            </Button>
          </div>
        </div>
      )}

      {/* Audit trail toggle */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowAudit((v) => !v)}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
          data-ocid="btn-audit-toggle"
        >
          <History className="h-4 w-4" />
          Audittrail
          {showAudit ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
          {!auditLoading && auditEntries && auditEntries.length > 0 && (
            <span className="ml-1 bg-muted text-muted-foreground text-xs px-1.5 py-0.5 rounded-full">
              {auditEntries.length}
            </span>
          )}
        </button>

        {showAudit && (
          <div className="mt-3 space-y-2" data-ocid="audit-trail-list">
            {auditLoading ? (
              <Skeleton className="h-12 w-full" />
            ) : !auditEntries || auditEntries.length === 0 ? (
              <p className="text-sm text-muted-foreground px-1">
                Geen audittrail gevonden voor deze week.
              </p>
            ) : (
              auditEntries.map((entry) => (
                <div
                  key={entry.id.toString()}
                  className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3 p-3 bg-card border border-border rounded-md text-sm"
                  data-ocid={`audit-entry-${entry.id.toString()}`}
                >
                  <Clock className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-medium text-foreground">
                        {entry.action === AuditAction.correctedByLeader
                          ? "Gecorrigeerd door projectleider"
                          : "Ingediend"}
                      </span>
                      <span className="text-muted-foreground">
                        {formatTs(entry.performedAt)}
                      </span>
                    </div>
                    {entry.reason && (
                      <p className="text-muted-foreground mt-0.5 break-words">
                        Reden: {entry.reason}
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── main dashboard ────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const { isAuthenticated, isProjectLeader, isInitializing } = useAuth();
  const [weekOffset, setWeekOffset] = useState(0);
  const weekKey = weekKeyFromOffset(weekOffset);
  const { data: summaries, isLoading } = useTimesheetSummaries(weekKey);

  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (isInitializing) {
    return (
      <Layout>
        <div className="p-8 space-y-4 max-w-6xl mx-auto">
          <Skeleton className="h-10 w-72" />
          <Skeleton className="h-64 w-full" />
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated || !isProjectLeader) {
    return <Navigate to="/" />;
  }

  function toggleExpand(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Overzicht urenstaten
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Bekijk en corrigeer de urenstaten van alle medewerkers.
            </p>
          </div>

          {/* Week selector */}
          <div
            className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 shadow-xs"
            data-ocid="week-selector"
          >
            <button
              type="button"
              onClick={() => {
                setWeekOffset((v) => v - 1);
                setExpandedId(null);
              }}
              className="p-1.5 rounded hover:bg-muted transition-smooth"
              aria-label="Vorige week"
              data-ocid="dashboard-week-prev"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div
              className="text-center min-w-[80px]"
              data-ocid="dashboard-week-display"
            >
              <div className="font-display font-bold text-base leading-tight">
                Week {weekKey.week.toString()}
              </div>
              <div className="text-xs text-muted-foreground">
                {weekKey.year.toString()}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setWeekOffset((v) => v + 1);
                setExpandedId(null);
              }}
              disabled={weekOffset >= 0}
              className="p-1.5 rounded hover:bg-muted transition-smooth disabled:opacity-40"
              aria-label="Volgende week"
              data-ocid="dashboard-week-next"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Summary stats */}
        {summaries && summaries.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {[
              {
                label: "Medewerkers",
                value: summaries.length,
                ocid: "stat-total",
              },
              {
                label: "Ingediend",
                value: summaries.filter(
                  (s) => s.status === TimesheetStatus.submitted,
                ).length,
                ocid: "stat-submitted",
                green: true,
              },
              {
                label: "Concept",
                value: summaries.filter(
                  (s) => s.status === TimesheetStatus.draft,
                ).length,
                ocid: "stat-draft",
                orange: true,
              },
              {
                label: "Totaal uren",
                value: (
                  summaries.reduce(
                    (s, e) => s + Number(e.totals.totalUren),
                    0,
                  ) / 10
                ).toFixed(1),
                ocid: "stat-hours",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-card border border-border rounded-lg px-4 py-3"
                data-ocid={stat.ocid}
              >
                <div
                  className={`font-display font-bold text-xl ${
                    stat.green
                      ? "text-success"
                      : stat.orange
                        ? "text-accent"
                        : "text-foreground"
                  }`}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Employee list */}
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : !summaries || summaries.length === 0 ? (
          <div
            className="text-center py-16 bg-card border border-border rounded-lg"
            data-ocid="dashboard-empty"
          >
            <div className="text-4xl mb-3">📋</div>
            <p className="font-medium text-foreground">
              Geen urenstaten gevonden
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Er zijn nog geen urenstaten voor week {weekKey.week.toString()}{" "}
              van {weekKey.year.toString()}.
            </p>
          </div>
        ) : (
          <div
            className="rounded-lg border border-border overflow-hidden shadow-xs"
            data-ocid="dashboard-table"
          >
            {/* Table header */}
            <div className="bg-primary text-primary-foreground grid grid-cols-[1fr_auto_auto_auto_auto_auto] items-center px-4 py-2.5 text-sm font-semibold gap-x-4">
              <div>Medewerker</div>
              <div className="text-right w-14">Uren</div>
              <div className="text-right w-10">Ziek</div>
              <div className="text-right w-14">KM</div>
              <div className="text-center w-24">Status</div>
              <div className="w-6" />
            </div>

            {/* Rows */}
            {summaries.map((s, idx) => {
              const id = s.employeeId.toString();
              const isExpanded = expandedId === id;
              const isSubmitted = s.status === TimesheetStatus.submitted;

              return (
                <div
                  key={id}
                  className="border-t border-border first:border-t-0"
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(id)}
                    className={[
                      "w-full grid grid-cols-[1fr_auto_auto_auto_auto_auto] items-center px-4 py-3 text-sm gap-x-4 transition-smooth text-left",
                      idx % 2 === 0 ? "bg-background" : "bg-muted/30",
                      "hover:bg-accent/10",
                      isExpanded ? "bg-accent/10" : "",
                    ].join(" ")}
                    aria-expanded={isExpanded}
                    data-ocid={`dashboard-row-${idx}`}
                  >
                    <div className="font-medium text-foreground truncate">
                      {s.employeeName}
                    </div>
                    <div className="text-right w-14 text-foreground">
                      {(Number(s.totals.totalUren) / 10).toFixed(1)}
                    </div>
                    <div className="text-right w-10 text-foreground">
                      {s.totals.totalZiek === 0n
                        ? "—"
                        : (Number(s.totals.totalZiek) / 10).toFixed(1)}
                    </div>
                    <div className="text-right w-14 text-foreground">
                      {s.totals.totalKmEigenAuto === 0n
                        ? "—"
                        : (Number(s.totals.totalKmEigenAuto) / 10).toFixed(1)}
                    </div>
                    <div className="text-center w-24">
                      {isSubmitted ? (
                        <Badge className="bg-success/15 text-success border-success/30 hover:bg-success/20 text-xs">
                          Ingediend
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="text-accent border-accent/40 bg-accent/10 text-xs"
                        >
                          Concept
                        </Badge>
                      )}
                    </div>
                    <div className="w-6 flex justify-end">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {/* Expanded detail */}
                  {isExpanded && (
                    <EmployeeDetail
                      employeeId={s.employeeId}
                      employeeName={s.employeeName}
                      weekKey={weekKey}
                      onClose={() => setExpandedId(null)}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
