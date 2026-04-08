import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import { type DayEntry, type WeekKey, currentWeekKey } from "../types";

export function useMyTimesheet(weekKey?: WeekKey) {
  const key = weekKey ?? currentWeekKey();
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: ["myTimesheet", key.year.toString(), key.week.toString()],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getMyTimesheet(key);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyWeeklyTotals(weekKey?: WeekKey) {
  const key = weekKey ?? currentWeekKey();
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: ["myWeeklyTotals", key.year.toString(), key.week.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyWeeklyTotals(key);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveTimesheetEntries() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      weekKey,
      entries,
    }: { weekKey: WeekKey; entries: DayEntry[] }) => {
      if (!actor) throw new Error("Actor niet beschikbaar");
      return actor.saveTimesheetEntries({ weekKey, entries });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [
          "myTimesheet",
          data.weekKey.year.toString(),
          data.weekKey.week.toString(),
        ],
      });
      queryClient.invalidateQueries({ queryKey: ["myWeeklyTotals"] });
    },
  });
}

export function useSubmitTimesheet() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (weekKey: WeekKey) => {
      if (!actor) throw new Error("Actor niet beschikbaar");
      return actor.submitTimesheet(weekKey);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [
          "myTimesheet",
          data.weekKey.year.toString(),
          data.weekKey.week.toString(),
        ],
      });
      queryClient.invalidateQueries({ queryKey: ["myWeeklyTotals"] });
    },
  });
}
