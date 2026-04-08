import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import TimesheetLib "../lib/timesheets";
import AuditLib "../lib/audit";
import TimesheetTypes "../types/timesheets";
import AuditTypes "../types/audit";
import UserTypes "../types/users";
import UserLib "../lib/users";
import Common "../types/common";

/// Mixin exposing the project leader dashboard API
mixin (
  timesheets : Map.Map<(Common.UserId, Common.WeekKey), TimesheetTypes.Timesheet>,
  users : Map.Map<Common.UserId, UserTypes.User>,
  auditLog : List.List<AuditTypes.AuditEntry>,
) {
  /// List all employees with their timesheet status for a given week (project leader only)
  public shared query ({ caller }) func listTimesheetSummaries(weekKey : Common.WeekKey) : async [TimesheetTypes.TimesheetSummary] {
    if (not UserLib.isProjectLeader(users, caller)) {
      Runtime.trap("Niet geautoriseerd: alleen projectleider");
    };
    TimesheetLib.listTimesheetSummaries(timesheets, users, weekKey);
  };

  /// Get full timesheet detail for a specific employee/week (project leader only)
  public shared query ({ caller }) func getEmployeeTimesheet(employeeId : Common.UserId, weekKey : Common.WeekKey) : async ?TimesheetTypes.TimesheetPublic {
    if (not UserLib.isProjectLeader(users, caller)) {
      Runtime.trap("Niet geautoriseerd: alleen projectleider");
    };
    TimesheetLib.getTimesheet(timesheets, employeeId, weekKey);
  };

  /// Correct a submitted timesheet (project leader only) — creates audit log entry
  public shared ({ caller }) func correctTimesheet(req : TimesheetTypes.CorrectTimesheetRequest) : async TimesheetTypes.TimesheetPublic {
    if (not UserLib.isProjectLeader(users, caller)) {
      Runtime.trap("Niet geautoriseerd: alleen projectleider");
    };
    let now = Time.now();
    let ts = TimesheetLib.correctTimesheet(timesheets, req, now);
    AuditLib.recordCorrection(auditLog, req.employeeId, req.weekKey, ts.entries, caller, req.reason, now);
    ts;
  };

  /// View the full audit trail for a specific employee/week (project leader only)
  public shared query ({ caller }) func getAuditTrail(employeeId : Common.UserId, weekKey : Common.WeekKey) : async [AuditTypes.AuditEntry] {
    if (not UserLib.isProjectLeader(users, caller)) {
      Runtime.trap("Niet geautoriseerd: alleen projectleider");
    };
    AuditLib.getAuditTrail(auditLog, employeeId, weekKey);
  };

  /// Get list of employee IDs who have NOT submitted their timesheet for the given week
  public shared query ({ caller }) func getUnsubmittedEmployees(weekKey : Common.WeekKey) : async [Common.UserId] {
    if (not UserLib.isProjectLeader(users, caller)) {
      Runtime.trap("Niet geautoriseerd: alleen projectleider");
    };
    TimesheetLib.getUnsubmittedEmployees(timesheets, users, weekKey);
  };
};
