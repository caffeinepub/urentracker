import type { Principal } from "@icp-sdk/core/principal";

export type UserId = Principal;
export type Timestamp = bigint;

export interface WeekKey {
  week: bigint;
  year: bigint;
}

export enum DayOfWeek {
  monday = "monday",
  tuesday = "tuesday",
  wednesday = "wednesday",
  thursday = "thursday",
  friday = "friday",
}

export interface TimesheetRow {
  werkadres: string;
  uren: bigint;
  ziek: bigint;
  onbetaaldVerlof: bigint;
  betaaldVerlof: bigint;
  kmEigenAuto: bigint;
  reisuren: bigint;
}

export interface DayEntry {
  dag: DayOfWeek;
  row1: TimesheetRow;
  row2: TimesheetRow;
}

export enum TimesheetStatus {
  draft = "draft",
  submitted = "submitted",
}

export interface TimesheetPublic {
  employeeId: UserId;
  weekKey: WeekKey;
  entries: DayEntry[];
  status: TimesheetStatus;
  createdAt: Timestamp;
  submittedAt?: Timestamp;
}

export interface WeeklyTotals {
  totalUren: bigint;
  totalZiek: bigint;
  totalOnbetaaldVerlof: bigint;
  totalBetaaldVerlof: bigint;
  totalKmEigenAuto: bigint;
  totalReisuren: bigint;
}

export interface TimesheetSummary {
  employeeId: UserId;
  employeeName: string;
  weekKey: WeekKey;
  status: TimesheetStatus;
  totals: WeeklyTotals;
}

export enum Role {
  employee = "employee",
  project_leader = "project_leader",
}

export interface UserPublic {
  id: UserId;
  name: string;
  role: Role;
  registeredAt: Timestamp;
}

export enum AuditAction {
  submitted = "submitted",
  correctedByLeader = "correctedByLeader",
}

export interface AuditEntry {
  id: bigint;
  action: AuditAction;
  weekKey: WeekKey;
  snapshotEntries: DayEntry[];
  employeeId: UserId;
  performedAt: Timestamp;
  performedBy: UserId;
  reason?: string;
}

// Dutch day labels
export const DAG_LABELS: Record<DayOfWeek, string> = {
  [DayOfWeek.monday]: "Maandag",
  [DayOfWeek.tuesday]: "Dinsdag",
  [DayOfWeek.wednesday]: "Woensdag",
  [DayOfWeek.thursday]: "Donderdag",
  [DayOfWeek.friday]: "Vrijdag",
};

export const DAYS_ORDER: DayOfWeek[] = [
  DayOfWeek.monday,
  DayOfWeek.tuesday,
  DayOfWeek.wednesday,
  DayOfWeek.thursday,
  DayOfWeek.friday,
];

// Helper: get current ISO week number
export function getISOWeek(date: Date): number {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export function currentWeekKey(): WeekKey {
  const now = new Date();
  return {
    week: BigInt(getISOWeek(now)),
    year: BigInt(now.getFullYear()),
  };
}

export function emptyTimesheetRow(): TimesheetRow {
  return {
    werkadres: "",
    uren: 0n,
    ziek: 0n,
    onbetaaldVerlof: 0n,
    betaaldVerlof: 0n,
    kmEigenAuto: 0n,
    reisuren: 0n,
  };
}

export function emptyDayEntries(): DayEntry[] {
  return DAYS_ORDER.map((dag) => ({
    dag,
    row1: emptyTimesheetRow(),
    row2: emptyTimesheetRow(),
  }));
}
