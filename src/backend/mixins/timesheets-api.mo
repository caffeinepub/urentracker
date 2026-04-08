import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import TimesheetLib "../lib/timesheets";
import AuditLib "../lib/audit";
import TimesheetTypes "../types/timesheets";
import AuditTypes "../types/audit";
import Common "../types/common";

/// Mixin exposing the timesheet entry and submission API for employees
mixin (
  timesheets : Map.Map<(Common.UserId, Common.WeekKey), TimesheetTypes.Timesheet>,
  auditLog : List.List<AuditTypes.AuditEntry>,
) {
  /// Get or initialise the timesheet for the current week for the calling employee
  public shared ({ caller }) func getMyTimesheet(weekKey : Common.WeekKey) : async TimesheetTypes.TimesheetPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Niet geautoriseerd: aanmelden vereist");
    };
    let ts = TimesheetLib.getOrCreateTimesheet(timesheets, caller, weekKey, Time.now());
    TimesheetLib.toPublic(ts);
  };

  /// Save (draft) timesheet entries — only allowed if not yet submitted
  public shared ({ caller }) func saveTimesheetEntries(req : TimesheetTypes.UpdateTimesheetRequest) : async TimesheetTypes.TimesheetPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Niet geautoriseerd: aanmelden vereist");
    };
    TimesheetLib.updateTimesheet(timesheets, caller, req, Time.now());
  };

  /// Submit the timesheet for a given week — this is final and cannot be undone by the employee
  public shared ({ caller }) func submitTimesheet(weekKey : Common.WeekKey) : async TimesheetTypes.TimesheetPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Niet geautoriseerd: aanmelden vereist");
    };
    let now = Time.now();
    let ts = TimesheetLib.submitTimesheet(timesheets, caller, weekKey, now);
    AuditLib.recordSubmission(auditLog, caller, weekKey, ts.entries, now);
    ts;
  };

  /// Get calculated weekly totals for a given week (employee's own)
  public shared query ({ caller }) func getMyWeeklyTotals(weekKey : Common.WeekKey) : async ?TimesheetTypes.WeeklyTotals {
    switch (TimesheetLib.getTimesheet(timesheets, caller, weekKey)) {
      case (?ts) ?TimesheetLib.calculateWeeklyTotals(ts.entries);
      case null null;
    };
  };
};
