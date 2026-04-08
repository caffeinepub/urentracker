import List "mo:core/List";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import AuditTypes "../types/audit";
import TimesheetTypes "../types/timesheets";
import Common "../types/common";

module {
  public func recordSubmission(
    auditLog : List.List<AuditTypes.AuditEntry>,
    employeeId : Common.UserId,
    weekKey : Common.WeekKey,
    entries : [TimesheetTypes.DayEntry],
    now : Common.Timestamp,
  ) {
    let entry : AuditTypes.AuditEntry = {
      id = auditLog.size();
      employeeId;
      weekKey;
      action = #submitted;
      performedBy = employeeId;
      performedAt = now;
      reason = null;
      snapshotEntries = entries;
    };
    auditLog.add(entry);
  };

  public func recordCorrection(
    auditLog : List.List<AuditTypes.AuditEntry>,
    employeeId : Common.UserId,
    weekKey : Common.WeekKey,
    entries : [TimesheetTypes.DayEntry],
    performedBy : Common.UserId,
    reason : Text,
    now : Common.Timestamp,
  ) {
    let entry : AuditTypes.AuditEntry = {
      id = auditLog.size();
      employeeId;
      weekKey;
      action = #correctedByLeader;
      performedBy;
      performedAt = now;
      reason = ?reason;
      snapshotEntries = entries;
    };
    auditLog.add(entry);
  };

  public func getAuditTrail(
    auditLog : List.List<AuditTypes.AuditEntry>,
    employeeId : Common.UserId,
    weekKey : Common.WeekKey,
  ) : [AuditTypes.AuditEntry] {
    let filtered = auditLog.filter(func(e : AuditTypes.AuditEntry) : Bool {
      Principal.equal(e.employeeId, employeeId) and
      e.weekKey.year == weekKey.year and
      e.weekKey.week == weekKey.week
    });
    filtered.toArray();
  };
};
