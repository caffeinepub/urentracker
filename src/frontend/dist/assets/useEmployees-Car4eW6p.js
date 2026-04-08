import { j as jsxRuntimeExports, c as cn, a as useQueryClient } from "./index-P5vys335.js";
import { S as Slot, k as cva, b as currentWeekKey, d as useActor, e as useQuery, f as useMutation, g as createActor } from "./Layout-C35LtcMI.js";
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
function useTimesheetSummaries(weekKey) {
  const key = weekKey ?? currentWeekKey();
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["timesheetSummaries", key.year.toString(), key.week.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTimesheetSummaries(key);
    },
    enabled: !!actor && !isFetching
  });
}
function useAllUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["allUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching
  });
}
function useEmployeeTimesheet(employeeId, weekKey) {
  const key = weekKey ?? currentWeekKey();
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [
      "employeeTimesheet",
      employeeId == null ? void 0 : employeeId.toString(),
      key.year.toString(),
      key.week.toString()
    ],
    queryFn: async () => {
      if (!actor || !employeeId) return null;
      return actor.getEmployeeTimesheet(employeeId, key);
    },
    enabled: !!actor && !isFetching && !!employeeId
  });
}
function useCorrectTimesheet() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      weekKey,
      entries,
      employeeId,
      reason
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
          data.weekKey.week.toString()
        ]
      });
      queryClient.invalidateQueries({ queryKey: ["timesheetSummaries"] });
    }
  });
}
function useAuditTrail(employeeId, weekKey) {
  const key = weekKey ?? currentWeekKey();
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [
      "auditTrail",
      employeeId == null ? void 0 : employeeId.toString(),
      key.year.toString(),
      key.week.toString()
    ],
    queryFn: async () => {
      if (!actor || !employeeId) return [];
      return actor.getAuditTrail(employeeId, key);
    },
    enabled: !!actor && !isFetching && !!employeeId
  });
}
function generateInviteLink(name) {
  const base = window.location.origin;
  return `${base}/registreren?naam=${encodeURIComponent(name)}`;
}
export {
  Badge as B,
  useEmployeeTimesheet as a,
  useAuditTrail as b,
  useCorrectTimesheet as c,
  useAllUsers as d,
  generateInviteLink as g,
  useTimesheetSummaries as u
};
