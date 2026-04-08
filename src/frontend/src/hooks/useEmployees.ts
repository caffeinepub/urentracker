import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import {
  type DayEntry,
  type UserId,
  type WeekKey,
  currentWeekKey,
} from "../types";

export function useTimesheetSummaries(weekKey?: WeekKey) {
  const key = weekKey ?? currentWeekKey();
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: ["timesheetSummaries", key.year.toString(), key.week.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTimesheetSummaries(key);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllUsers() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: ["allUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useEmployeeTimesheet(
  employeeId: UserId | null,
  weekKey?: WeekKey,
) {
  const key = weekKey ?? currentWeekKey();
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: [
      "employeeTimesheet",
      employeeId?.toString(),
      key.year.toString(),
      key.week.toString(),
    ],
    queryFn: async () => {
      if (!actor || !employeeId) return null;
      return actor.getEmployeeTimesheet(employeeId, key);
    },
    enabled: !!actor && !isFetching && !!employeeId,
  });
}

export function useCorrectTimesheet() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      weekKey,
      entries,
      employeeId,
      reason,
    }: {
      weekKey: WeekKey;
      entries: DayEntry[];
      employeeId: UserId;
      reason: string;
    }) => {
      if (!actor) throw new Error("Actor niet beschikbaar");
      return actor.correctTimesheet({ weekKey, entries, employeeId, reason });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [
          "employeeTimesheet",
          data.employeeId.toString(),
          data.weekKey.year.toString(),
          data.weekKey.week.toString(),
        ],
      });
      queryClient.invalidateQueries({ queryKey: ["timesheetSummaries"] });
    },
  });
}

export function useAuditTrail(employeeId: UserId | null, weekKey?: WeekKey) {
  const key = weekKey ?? currentWeekKey();
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: [
      "auditTrail",
      employeeId?.toString(),
      key.year.toString(),
      key.week.toString(),
    ],
    queryFn: async () => {
      if (!actor || !employeeId) return [];
      return actor.getAuditTrail(employeeId, key);
    },
    enabled: !!actor && !isFetching && !!employeeId,
  });
}

export function useUnsubmittedEmployees(weekKey?: WeekKey) {
  const key = weekKey ?? currentWeekKey();
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: [
      "unsubmittedEmployees",
      key.year.toString(),
      key.week.toString(),
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUnsubmittedEmployees(key);
    },
    enabled: !!actor && !isFetching,
  });
}

// Generate invite link with pre-filled name using URL param convention
export function generateInviteLink(name: string): string {
  const base = window.location.origin;
  return `${base}/registreren?naam=${encodeURIComponent(name)}`;
}
