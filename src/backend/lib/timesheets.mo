import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import TimesheetTypes "../types/timesheets";
import Common "../types/common";
import UserTypes "../types/users";

module {

  /// Compare two WeekKeys (year first, then week)
  func compareWeekKey(a : Common.WeekKey, b : Common.WeekKey) : Order.Order {
    switch (Nat.compare(a.year, b.year)) {
      case (#equal) Nat.compare(a.week, b.week);
      case (other) other;
    };
  };

  /// Compare a (UserId, WeekKey) composite key
  public func compareTimesheetKey(
    a : (Common.UserId, Common.WeekKey),
    b : (Common.UserId, Common.WeekKey),
  ) : Order.Order {
    switch (Principal.compare(a.0, b.0)) {
      case (#equal) compareWeekKey(a.1, b.1);
      case (other) other;
    };
  };

  public func timesheetKey(employeeId : Common.UserId, weekKey : Common.WeekKey) : (Common.UserId, Common.WeekKey) {
    (employeeId, weekKey);
  };

  public func getOrCreateTimesheet(
    timesheets : Map.Map<(Common.UserId, Common.WeekKey), TimesheetTypes.Timesheet>,
    employeeId : Common.UserId,
    weekKey : Common.WeekKey,
    _now : Common.Timestamp,
  ) : TimesheetTypes.Timesheet {
    let key = timesheetKey(employeeId, weekKey);
    switch (timesheets.get(compareTimesheetKey, key)) {
      case (?ts) ts;
      case null {
        let ts : TimesheetTypes.Timesheet = {
          employeeId;
          weekKey;
          var entries = [];
          var status = #draft;
          var submittedAt = null;
          createdAt = _now;
        };
        timesheets.add(compareTimesheetKey, key, ts);
        ts;
      };
    };
  };

  public func getTimesheet(
    timesheets : Map.Map<(Common.UserId, Common.WeekKey), TimesheetTypes.Timesheet>,
    employeeId : Common.UserId,
    weekKey : Common.WeekKey,
  ) : ?TimesheetTypes.TimesheetPublic {
    let key = timesheetKey(employeeId, weekKey);
    switch (timesheets.get(compareTimesheetKey, key)) {
      case (?ts) ?toPublic(ts);
      case null null;
    };
  };

  public func updateTimesheet(
    timesheets : Map.Map<(Common.UserId, Common.WeekKey), TimesheetTypes.Timesheet>,
    employeeId : Common.UserId,
    req : TimesheetTypes.UpdateTimesheetRequest,
    now : Common.Timestamp,
  ) : TimesheetTypes.TimesheetPublic {
    let ts = getOrCreateTimesheet(timesheets, employeeId, req.weekKey, now);
    if (ts.status == #submitted) {
      Runtime.trap("Urenstaat is al ingediend en kan niet meer worden aangepast");
    };
    ts.entries := req.entries;
    toPublic(ts);
  };

  public func submitTimesheet(
    timesheets : Map.Map<(Common.UserId, Common.WeekKey), TimesheetTypes.Timesheet>,
    employeeId : Common.UserId,
    weekKey : Common.WeekKey,
    now : Common.Timestamp,
  ) : TimesheetTypes.TimesheetPublic {
    let ts = getOrCreateTimesheet(timesheets, employeeId, weekKey, now);
    if (ts.status == #submitted) {
      Runtime.trap("Urenstaat is al ingediend");
    };
    ts.status := #submitted;
    ts.submittedAt := ?now;
    toPublic(ts);
  };

  public func correctTimesheet(
    timesheets : Map.Map<(Common.UserId, Common.WeekKey), TimesheetTypes.Timesheet>,
    req : TimesheetTypes.CorrectTimesheetRequest,
    now : Common.Timestamp,
  ) : TimesheetTypes.TimesheetPublic {
    let key = timesheetKey(req.employeeId, req.weekKey);
    let ts = switch (timesheets.get(compareTimesheetKey, key)) {
      case (?ts) ts;
      case null Runtime.trap("Urenstaat niet gevonden");
    };
    ts.entries := req.entries;
    toPublic(ts);
  };

  public func listTimesheetSummaries(
    timesheets : Map.Map<(Common.UserId, Common.WeekKey), TimesheetTypes.Timesheet>,
    users : Map.Map<Common.UserId, UserTypes.User>,
    weekKey : Common.WeekKey,
  ) : [TimesheetTypes.TimesheetSummary] {
    let results = timesheets.entries().filterMap(
      func((k, ts)) {
        if (k.1.year == weekKey.year and k.1.week == weekKey.week) {
          let name = switch (users.get(k.0)) {
            case (?u) u.name;
            case null "";
          };
          ?{
            employeeId = ts.employeeId;
            employeeName = name;
            weekKey = ts.weekKey;
            status = ts.status;
            totals = calculateWeeklyTotals(ts.entries);
          };
        } else null;
      }
    );
    results.toArray();
  };

  public func getUnsubmittedEmployees(
    timesheets : Map.Map<(Common.UserId, Common.WeekKey), TimesheetTypes.Timesheet>,
    users : Map.Map<Common.UserId, UserTypes.User>,
    weekKey : Common.WeekKey,
  ) : [Common.UserId] {
    // Collect set of employees who submitted for this week
    let submittedIds = timesheets.entries().filterMap(
      func((k, ts)) {
        if (k.1.year == weekKey.year and k.1.week == weekKey.week and ts.status == #submitted) {
          ?ts.employeeId;
        } else null;
      }
    );
    let submittedArr = submittedIds.toArray();

    // Return employees not in the submitted set
    let unsubmitted = users.entries().filterMap(
      func((id, user)) {
        if (user.role == #employee) {
          let alreadySubmitted = submittedArr.any(func(sid : Common.UserId) : Bool {
            Principal.equal(sid, id)
          });
          if (alreadySubmitted) null else ?id;
        } else null;
      }
    );
    unsubmitted.toArray();
  };

  public func calculateWeeklyTotals(entries : [TimesheetTypes.DayEntry]) : TimesheetTypes.WeeklyTotals {
    var totalUren = 0;
    var totalZiek = 0;
    var totalOnbetaaldVerlof = 0;
    var totalBetaaldVerlof = 0;
    var totalKmEigenAuto = 0;
    var totalReisuren = 0;

    for (day in entries.values()) {
      totalUren += day.row1.uren + day.row2.uren;
      totalZiek += day.row1.ziek + day.row2.ziek;
      totalOnbetaaldVerlof += day.row1.onbetaaldVerlof + day.row2.onbetaaldVerlof;
      totalBetaaldVerlof += day.row1.betaaldVerlof + day.row2.betaaldVerlof;
      totalKmEigenAuto += day.row1.kmEigenAuto + day.row2.kmEigenAuto;
      totalReisuren += day.row1.reisuren + day.row2.reisuren;
    };

    {
      totalUren;
      totalZiek;
      totalOnbetaaldVerlof;
      totalBetaaldVerlof;
      totalKmEigenAuto;
      totalReisuren;
    };
  };

  public func toPublic(ts : TimesheetTypes.Timesheet) : TimesheetTypes.TimesheetPublic {
    {
      employeeId = ts.employeeId;
      weekKey = ts.weekKey;
      entries = ts.entries;
      status = ts.status;
      submittedAt = ts.submittedAt;
      createdAt = ts.createdAt;
    };
  };
};
