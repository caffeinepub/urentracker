import Map "mo:core/Map";
import List "mo:core/List";
import UsersMixin "mixins/users-api";
import TimesheetsMixin "mixins/timesheets-api";
import DashboardMixin "mixins/dashboard-api";
import UserTypes "types/users";
import TimesheetTypes "types/timesheets";
import AuditTypes "types/audit";
import Common "types/common";

actor {
  // --- Shared state ---
  let users = Map.empty<Common.UserId, UserTypes.User>();
  let timesheets = Map.empty<(Common.UserId, Common.WeekKey), TimesheetTypes.Timesheet>();
  let auditLog = List.empty<AuditTypes.AuditEntry>();

  // --- Mixin composition ---
  include UsersMixin(users);
  include TimesheetsMixin(timesheets, auditLog);
  include DashboardMixin(timesheets, users, auditLog);
};
