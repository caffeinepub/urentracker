import Common "common";
import Timesheets "timesheets";

module {
  public type AuditAction = {
    #submitted;
    #correctedByLeader;
  };

  public type AuditEntry = {
    id : Nat;
    employeeId : Common.UserId;
    weekKey : Common.WeekKey;
    action : AuditAction;
    performedBy : Common.UserId;
    performedAt : Common.Timestamp;
    reason : ?Text;
    snapshotEntries : [Timesheets.DayEntry];
  };
};
