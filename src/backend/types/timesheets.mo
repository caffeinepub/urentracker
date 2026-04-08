import Common "common";

module {
  /// One of two rows per day on the timesheet
  public type TimesheetRow = {
    werkadres : Text;      // Work address (text, 2 rows per day)
    uren : Nat;            // Hours worked
    ziek : Nat;            // Sick hours
    onbetaaldVerlof : Nat; // Unpaid leave hours
    betaaldVerlof : Nat;   // Paid leave hours
    kmEigenAuto : Nat;     // KM own car
    reisuren : Nat;        // Travel hours
  };

  public type DayEntry = {
    dag : Common.DayOfWeek;
    row1 : TimesheetRow;
    row2 : TimesheetRow;
  };

  public type TimesheetStatus = {
    #draft;
    #submitted;
  };

  public type Timesheet = {
    employeeId : Common.UserId;
    weekKey : Common.WeekKey;
    var entries : [DayEntry];     // 5 days, Mon-Fri
    var status : TimesheetStatus;
    var submittedAt : ?Common.Timestamp;
    createdAt : Common.Timestamp;
  };

  public type TimesheetPublic = {
    employeeId : Common.UserId;
    weekKey : Common.WeekKey;
    entries : [DayEntry];
    status : TimesheetStatus;
    submittedAt : ?Common.Timestamp;
    createdAt : Common.Timestamp;
  };

  public type WeeklyTotals = {
    totalUren : Nat;
    totalZiek : Nat;
    totalOnbetaaldVerlof : Nat;
    totalBetaaldVerlof : Nat;
    totalKmEigenAuto : Nat;
    totalReisuren : Nat;
  };

  public type TimesheetSummary = {
    employeeId : Common.UserId;
    employeeName : Text;
    weekKey : Common.WeekKey;
    status : TimesheetStatus;
    totals : WeeklyTotals;
  };

  public type UpdateTimesheetRequest = {
    weekKey : Common.WeekKey;
    entries : [DayEntry];
  };

  public type CorrectTimesheetRequest = {
    employeeId : Common.UserId;
    weekKey : Common.WeekKey;
    entries : [DayEntry];
    reason : Text;
  };
};
