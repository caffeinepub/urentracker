import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface RegisterUserRequest {
    name: string;
    role: Role;
}
export type Timestamp = bigint;
export interface WeekKey {
    week: bigint;
    year: bigint;
}
export interface UserPublic {
    id: UserId;
    name: string;
    role: Role;
    registeredAt: Timestamp;
}
export interface WeeklyTotals {
    totalOnbetaaldVerlof: bigint;
    totalBetaaldVerlof: bigint;
    totalUren: bigint;
    totalZiek: bigint;
    totalReisuren: bigint;
    totalKmEigenAuto: bigint;
}
export interface AuditEntry {
    id: bigint;
    action: AuditAction;
    weekKey: WeekKey;
    snapshotEntries: Array<DayEntry>;
    employeeId: UserId;
    performedAt: Timestamp;
    performedBy: UserId;
    reason?: string;
}
export interface UpdateTimesheetRequest {
    weekKey: WeekKey;
    entries: Array<DayEntry>;
}
export type UserId = Principal;
export interface CorrectTimesheetRequest {
    weekKey: WeekKey;
    entries: Array<DayEntry>;
    employeeId: UserId;
    reason: string;
}
export interface TimesheetPublic {
    status: TimesheetStatus;
    weekKey: WeekKey;
    createdAt: Timestamp;
    submittedAt?: Timestamp;
    entries: Array<DayEntry>;
    employeeId: UserId;
}
export interface DayEntry {
    dag: DayOfWeek;
    row1: TimesheetRow;
    row2: TimesheetRow;
}
export interface TimesheetRow {
    werkadres: string;
    betaaldVerlof: bigint;
    onbetaaldVerlof: bigint;
    uren: bigint;
    ziek: bigint;
    reisuren: bigint;
    kmEigenAuto: bigint;
}
export interface TimesheetSummary {
    status: TimesheetStatus;
    employeeName: string;
    weekKey: WeekKey;
    employeeId: UserId;
    totals: WeeklyTotals;
}
export enum AuditAction {
    submitted = "submitted",
    correctedByLeader = "correctedByLeader"
}
export enum DayOfWeek {
    tuesday = "tuesday",
    wednesday = "wednesday",
    thursday = "thursday",
    friday = "friday",
    monday = "monday"
}
export enum Role {
    project_leader = "project_leader",
    employee = "employee"
}
export enum TimesheetStatus {
    submitted = "submitted",
    draft = "draft"
}
export interface backendInterface {
    correctTimesheet(req: CorrectTimesheetRequest): Promise<TimesheetPublic>;
    getAuditTrail(employeeId: UserId, weekKey: WeekKey): Promise<Array<AuditEntry>>;
    getEmployeeTimesheet(employeeId: UserId, weekKey: WeekKey): Promise<TimesheetPublic | null>;
    getMyProfile(): Promise<UserPublic | null>;
    getMyTimesheet(weekKey: WeekKey): Promise<TimesheetPublic>;
    getMyWeeklyTotals(weekKey: WeekKey): Promise<WeeklyTotals | null>;
    getUnsubmittedEmployees(weekKey: WeekKey): Promise<Array<UserId>>;
    getUser(id: UserId): Promise<UserPublic | null>;
    listTimesheetSummaries(weekKey: WeekKey): Promise<Array<TimesheetSummary>>;
    listUsers(): Promise<Array<UserPublic>>;
    registerUser(req: RegisterUserRequest): Promise<UserPublic>;
    saveTimesheetEntries(req: UpdateTimesheetRequest): Promise<TimesheetPublic>;
    submitTimesheet(weekKey: WeekKey): Promise<TimesheetPublic>;
}
