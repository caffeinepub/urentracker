import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Navigate } from "@tanstack/react-router";
import {
  AlertCircle,
  Check,
  ChevronLeft,
  ChevronRight,
  Save,
  Send,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/useAuth";
import {
  useMyTimesheet,
  useSaveTimesheetEntries,
  useSubmitTimesheet,
} from "../hooks/useTimesheet";
import {
  DAG_LABELS,
  DAYS_ORDER,
  type DayOfWeek,
  TimesheetStatus,
  emptyDayEntries,
  getISOWeek,
} from "../types";
import type { DayEntry, TimesheetRow, WeekKey } from "../types";

function weekKeyFromOffset(offset: number): WeekKey {
  const now = new Date();
  now.setDate(now.getDate() + offset * 7);
  return {
    week: BigInt(getISOWeek(now)),
    year: BigInt(now.getFullYear()),
  };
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

function numVal(v: bigint): string {
  return v === 0n ? "" : (Number(v) / 10).toFixed(1);
}

function parseNum(s: string): bigint {
  const n = Number.parseFloat(s);
  if (Number.isNaN(n) || n < 0) return 0n;
  return BigInt(Math.round(n * 10));
}

function calcTotals(entries: DayEntry[]) {
  return {
    totalUren: entries.reduce((s, e) => s + e.row1.uren + e.row2.uren, 0n),
    totalZiek: entries.reduce((s, e) => s + e.row1.ziek + e.row2.ziek, 0n),
    totalOnbetaald: entries.reduce(
      (s, e) => s + e.row1.onbetaaldVerlof + e.row2.onbetaaldVerlof,
      0n,
    ),
    totalBetaald: entries.reduce(
      (s, e) => s + e.row1.betaaldVerlof + e.row2.betaaldVerlof,
      0n,
    ),
    totalKm: entries.reduce(
      (s, e) => s + e.row1.kmEigenAuto + e.row2.kmEigenAuto,
      0n,
    ),
    totalReis: entries.reduce(
      (s, e) => s + e.row1.reisuren + e.row2.reisuren,
      0n,
    ),
  };
}

export default function UrenstaatPage() {
  const { user, isAuthenticated, isInitializing } = useAuth();
  const [weekOffset, setWeekOffset] = useState(0);
  const weekKey = weekKeyFromOffset(weekOffset);
  const [showConfirm, setShowConfirm] = useState(false);

  const { data: timesheet, isLoading } = useMyTimesheet(weekKey);
  const saveEntries = useSaveTimesheetEntries();
  const submitTimesheet = useSubmitTimesheet();

  const [entries, setEntries] = useState<DayEntry[]>(emptyDayEntries());

  useEffect(() => {
    if (timesheet?.entries && timesheet.entries.length > 0) {
      setEntries(timesheet.entries);
    } else {
      setEntries(emptyDayEntries());
    }
  }, [timesheet]);

  if (isInitializing) {
    return (
      <Layout>
        <div className="p-8 space-y-4 max-w-6xl mx-auto">
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  const isSubmitted = timesheet?.status === TimesheetStatus.submitted;
  const totals = calcTotals(entries);
  const isFriday = new Date().getDay() === 5;

  function updateRow(
    dag: DayOfWeek,
    rowKey: "row1" | "row2",
    field: keyof TimesheetRow,
    value: string,
  ) {
    setEntries((prev) =>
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

  async function handleSave() {
    try {
      await saveEntries.mutateAsync({ weekKey, entries });
      toast.success("Uren opgeslagen");
    } catch {
      toast.error("Opslaan mislukt");
    }
  }

  async function handleSubmitConfirmed() {
    setShowConfirm(false);
    try {
      await saveEntries.mutateAsync({ weekKey, entries });
      await submitTimesheet.mutateAsync(weekKey);
      toast.success("Urenstaat definitief ingediend");
    } catch {
      toast.error("Indienen mislukt");
    }
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-6 space-y-5">
        {/* Friday reminder */}
        {!isSubmitted && isFriday && (
          <div
            className="flex items-center gap-3 text-sm bg-secondary/15 border border-secondary/40 text-foreground rounded-lg px-4 py-3"
            data-ocid="friday-reminder"
          >
            <AlertCircle className="h-4 w-4 text-secondary shrink-0" />
            <span>
              <strong>Herinnering:</strong> Vergeet niet uw urenstaat vandaag
              vóór 17:00 in te dienen!
            </span>
          </div>
        )}

        {/* Info header card */}
        <div
          className="bg-card border border-border rounded-xl shadow-xs overflow-hidden"
          data-ocid="timesheet-header-card"
        >
          {/* Color accent strip */}
          <div className="h-1.5 bg-primary" />
          <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            {/* Werknemer + week info */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                  Werknemer
                </span>
                <span
                  className="text-base font-display font-semibold text-foreground"
                  data-ocid="header-employee-name"
                >
                  {user?.name ?? "—"}
                </span>
              </div>
              <div className="w-px h-10 bg-border hidden sm:block" />
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                  Weeknummer
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setWeekOffset((v) => v - 1)}
                    className="p-1 rounded hover:bg-muted transition-smooth"
                    aria-label="Vorige week"
                    data-ocid="week-prev"
                  >
                    <ChevronLeft className="h-4 w-4 text-muted-foreground" />
                  </button>
                  <span
                    className="text-base font-display font-semibold text-foreground w-8 text-center"
                    data-ocid="week-number"
                  >
                    {weekKey.week.toString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => setWeekOffset((v) => v + 1)}
                    disabled={weekOffset >= 0}
                    className="p-1 rounded hover:bg-muted transition-smooth disabled:opacity-30"
                    aria-label="Volgende week"
                    data-ocid="week-next"
                  >
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </button>
                </div>
              </div>
              <div className="w-px h-10 bg-border hidden sm:block" />
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                  Jaar
                </span>
                <span
                  className="text-base font-display font-semibold text-foreground"
                  data-ocid="header-year"
                >
                  {weekKey.year.toString()}
                </span>
              </div>
            </div>

            {/* Status */}
            {isSubmitted && (
              <div
                className="flex items-center gap-2 px-3 py-1.5 bg-success/15 text-success rounded-full text-sm font-semibold border border-success/30"
                data-ocid="submitted-badge"
              >
                <Check className="h-4 w-4" />
                Ingediend
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        {isLoading ? (
          <Skeleton className="h-80 w-full rounded-xl" />
        ) : (
          <div
            className="overflow-x-auto rounded-xl border border-border shadow-xs"
            data-ocid="timesheet-table-container"
          >
            <table
              className="w-full text-sm border-collapse"
              data-ocid="timesheet-table"
            >
              <thead>
                {/* Column group header */}
                <tr className="bg-primary/90 text-primary-foreground">
                  <th
                    colSpan={3}
                    className="text-left px-4 py-2 text-xs font-semibold uppercase tracking-wider border-r border-primary-foreground/20"
                  >
                    Uren gewerkt
                  </th>
                  <th
                    colSpan={3}
                    className="text-left px-4 py-2 text-xs font-semibold uppercase tracking-wider border-r border-primary-foreground/20"
                  >
                    Uren niet gewerkt
                  </th>
                  <th
                    colSpan={2}
                    className="text-left px-4 py-2 text-xs font-semibold uppercase tracking-wider"
                  >
                    Overig
                  </th>
                </tr>
                {/* Column labels */}
                <tr className="bg-primary text-primary-foreground">
                  <th className="text-left px-4 py-2.5 font-semibold w-28">
                    Dag
                  </th>
                  <th className="text-right px-3 py-2.5 font-semibold w-16">
                    Uren
                  </th>
                  <th className="text-left px-3 py-2.5 font-semibold min-w-[180px] border-r border-primary-foreground/20">
                    Projectnaam
                  </th>
                  <th className="text-right px-3 py-2.5 font-semibold w-16">
                    Ziek
                  </th>
                  <th className="text-right px-3 py-2.5 font-semibold w-32">
                    Onbetaald verlof
                  </th>
                  <th className="text-right px-3 py-2.5 font-semibold w-28 border-r border-primary-foreground/20">
                    Betaald verlof
                  </th>
                  <th className="text-right px-3 py-2.5 font-semibold w-28">
                    KM eigen auto
                  </th>
                  <th className="text-right px-3 py-2.5 font-semibold w-20">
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
                  const rowBg = idx % 2 === 0 ? "bg-background" : "bg-muted/25";
                  return (
                    <DayRows
                      key={dag}
                      dag={dag}
                      entry={entry}
                      rowBg={rowBg}
                      disabled={isSubmitted}
                      onChange={updateRow}
                    />
                  );
                })}

                {/* Totals row */}
                <tr
                  className="bg-success text-success-foreground font-bold text-sm"
                  data-ocid="totals-row"
                >
                  <td className="px-4 py-3 font-bold">Weektotaal</td>
                  <td className="text-right px-3 py-3">
                    {(Number(totals.totalUren) / 10).toFixed(1)}
                  </td>
                  <td className="px-3 py-3 border-r border-success-foreground/20" />
                  <td className="text-right px-3 py-3">
                    {(Number(totals.totalZiek) / 10).toFixed(1)}
                  </td>
                  <td className="text-right px-3 py-3">
                    {(Number(totals.totalOnbetaald) / 10).toFixed(1)}
                  </td>
                  <td className="text-right px-3 py-3 border-r border-success-foreground/20">
                    {(Number(totals.totalBetaald) / 10).toFixed(1)}
                  </td>
                  <td className="text-right px-3 py-3">
                    {(Number(totals.totalKm) / 10).toFixed(1)}
                  </td>
                  <td className="text-right px-3 py-3">
                    {(Number(totals.totalReis) / 10).toFixed(1)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Action buttons */}
        {!isSubmitted && (
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <Button
              variant="outline"
              onClick={handleSave}
              disabled={saveEntries.isPending}
              data-ocid="btn-save"
            >
              <Save className="h-4 w-4 mr-2" />
              Opslaan
            </Button>
            <Button
              onClick={() => setShowConfirm(true)}
              disabled={saveEntries.isPending || submitTimesheet.isPending}
              data-ocid="btn-submit"
            >
              <Send className="h-4 w-4 mr-2" />
              Definitief indienen
            </Button>
          </div>
        )}

        {isSubmitted && (
          <p
            className="text-center text-sm text-muted-foreground"
            data-ocid="submitted-notice"
          >
            Deze urenstaat is definitief ingediend en kan niet meer worden
            gewijzigd.
          </p>
        )}
      </div>

      {/* Confirmation dialog */}
      {showConfirm && (
        <ConfirmDialog
          onConfirm={handleSubmitConfirmed}
          onCancel={() => setShowConfirm(false)}
          weekNum={weekKey.week.toString()}
          year={weekKey.year.toString()}
        />
      )}
    </Layout>
  );
}

// ── DayRows ──────────────────────────────────────────────────────────────────

interface DayRowsProps {
  dag: DayOfWeek;
  entry: DayEntry;
  rowBg: string;
  disabled: boolean;
  onChange: (
    dag: DayOfWeek,
    rowKey: "row1" | "row2",
    field: keyof TimesheetRow,
    value: string,
  ) => void;
}

function DayRows({ dag, entry, rowBg, disabled, onChange }: DayRowsProps) {
  const label = DAG_LABELS[dag];

  function numCell(
    rowKey: "row1" | "row2",
    field: keyof TimesheetRow,
    value: bigint,
  ) {
    return (
      <td className="px-1.5 py-1">
        <Input
          type="number"
          min={0}
          step={0.1}
          value={numVal(value)}
          onChange={(e) => onChange(dag, rowKey, field, e.target.value)}
          disabled={disabled}
          className="w-16 text-right h-8 text-sm"
          data-ocid={`input-${dag}-${rowKey}-${field}`}
        />
      </td>
    );
  }

  function adresCell(rowKey: "row1" | "row2", value: string) {
    return (
      <td className="px-1.5 py-1 border-r border-border/50">
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(dag, rowKey, "werkadres", e.target.value)}
          disabled={disabled}
          placeholder="Projectnaam"
          className="h-8 text-sm min-w-[160px] w-full"
          data-ocid={`input-${dag}-${rowKey}-werkadres`}
        />
      </td>
    );
  }

  return (
    <>
      <tr className={rowBg} data-ocid={`day-row1-${dag}`}>
        <td
          className="px-4 py-2 font-semibold text-foreground align-middle"
          rowSpan={2}
        >
          {label}
        </td>
        {numCell("row1", "uren", entry.row1.uren)}
        {adresCell("row1", entry.row1.werkadres)}
        {numCell("row1", "ziek", entry.row1.ziek)}
        {numCell("row1", "onbetaaldVerlof", entry.row1.onbetaaldVerlof)}
        <td className="px-1.5 py-1 border-r border-border/50">
          <Input
            type="number"
            min={0}
            step={0.1}
            value={numVal(entry.row1.betaaldVerlof)}
            onChange={(e) =>
              onChange(dag, "row1", "betaaldVerlof", e.target.value)
            }
            disabled={disabled}
            className="w-16 text-right h-8 text-sm"
            data-ocid={`input-${dag}-row1-betaaldVerlof`}
          />
        </td>
        {numCell("row1", "kmEigenAuto", entry.row1.kmEigenAuto)}
        {numCell("row1", "reisuren", entry.row1.reisuren)}
      </tr>
      <tr
        className={`${rowBg} border-b-2 border-border`}
        data-ocid={`day-row2-${dag}`}
      >
        {numCell("row2", "uren", entry.row2.uren)}
        {adresCell("row2", entry.row2.werkadres)}
        {numCell("row2", "ziek", entry.row2.ziek)}
        {numCell("row2", "onbetaaldVerlof", entry.row2.onbetaaldVerlof)}
        <td className="px-1.5 py-1 border-r border-border/50">
          <Input
            type="number"
            min={0}
            step={0.1}
            value={numVal(entry.row2.betaaldVerlof)}
            onChange={(e) =>
              onChange(dag, "row2", "betaaldVerlof", e.target.value)
            }
            disabled={disabled}
            className="w-16 text-right h-8 text-sm"
            data-ocid={`input-${dag}-row2-betaaldVerlof`}
          />
        </td>
        {numCell("row2", "kmEigenAuto", entry.row2.kmEigenAuto)}
        {numCell("row2", "reisuren", entry.row2.reisuren)}
      </tr>
    </>
  );
}

// ── ConfirmDialog ─────────────────────────────────────────────────────────────

interface ConfirmDialogProps {
  weekNum: string;
  year: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialog({
  weekNum,
  year,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm p-4"
      data-ocid="confirm-overlay"
    >
      <dialog
        open
        className="bg-card rounded-2xl shadow-xl border border-border w-full max-w-md p-6 space-y-5 relative"
        data-ocid="confirm-dialog"
        aria-labelledby="confirm-title"
      >
        <div className="space-y-2">
          <h2
            id="confirm-title"
            className="text-lg font-display font-bold text-foreground"
          >
            Urenstaat definitief indienen?
          </h2>
          <p className="text-sm text-muted-foreground">
            U staat op het punt de urenstaat voor{" "}
            <strong>
              week {weekNum}, {year}
            </strong>{" "}
            definitief in te dienen. Na indiening kunt u de urenstaat{" "}
            <strong>niet meer wijzigen of inzien</strong>.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <Button
            variant="outline"
            onClick={onCancel}
            data-ocid="confirm-cancel"
          >
            Annuleren
          </Button>
          <Button onClick={onConfirm} data-ocid="confirm-submit">
            <Send className="h-4 w-4 mr-2" />
            Ja, definitief indienen
          </Button>
        </div>
      </dialog>
    </div>
  );
}
