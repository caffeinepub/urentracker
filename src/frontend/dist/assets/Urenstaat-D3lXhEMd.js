import { a as useQueryClient, r as reactExports, j as jsxRuntimeExports, S as Skeleton, N as Navigate } from "./index-P5vys335.js";
import { c as createLucideIcon, b as currentWeekKey, d as useActor, e as useQuery, f as useMutation, g as createActor, u as useAuth, h as emptyDayEntries, L as Layout, T as TimesheetStatus, D as DAYS_ORDER, B as Button, i as getISOWeek, j as DAG_LABELS } from "./Layout-C35LtcMI.js";
import { u as ue, I as Input } from "./index-D_C9ss-F.js";
import { C as ChevronLeft, a as ChevronRight, S as Save } from "./save-Cm-6q8gY.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
function useMyTimesheet(weekKey) {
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
    enabled: !!actor && !isFetching
  });
}
function useSaveTimesheetEntries() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      weekKey,
      entries
    }) => {
      if (!actor) throw new Error("Actor niet beschikbaar");
      return actor.saveTimesheetEntries({ weekKey, entries });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [
          "myTimesheet",
          data.weekKey.year.toString(),
          data.weekKey.week.toString()
        ]
      });
      queryClient.invalidateQueries({ queryKey: ["myWeeklyTotals"] });
    }
  });
}
function useSubmitTimesheet() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (weekKey) => {
      if (!actor) throw new Error("Actor niet beschikbaar");
      return actor.submitTimesheet(weekKey);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [
          "myTimesheet",
          data.weekKey.year.toString(),
          data.weekKey.week.toString()
        ]
      });
      queryClient.invalidateQueries({ queryKey: ["myWeeklyTotals"] });
    }
  });
}
function weekKeyFromOffset(offset) {
  const now = /* @__PURE__ */ new Date();
  now.setDate(now.getDate() + offset * 7);
  return {
    week: BigInt(getISOWeek(now)),
    year: BigInt(now.getFullYear())
  };
}
const EMPTY_ROW = {
  werkadres: "",
  uren: 0n,
  ziek: 0n,
  onbetaaldVerlof: 0n,
  betaaldVerlof: 0n,
  kmEigenAuto: 0n,
  reisuren: 0n
};
function numVal(v) {
  return v === 0n ? "" : (Number(v) / 10).toFixed(1);
}
function parseNum(s) {
  const n = Number.parseFloat(s);
  if (Number.isNaN(n) || n < 0) return 0n;
  return BigInt(Math.round(n * 10));
}
function calcTotals(entries) {
  return {
    totalUren: entries.reduce((s, e) => s + e.row1.uren + e.row2.uren, 0n),
    totalZiek: entries.reduce((s, e) => s + e.row1.ziek + e.row2.ziek, 0n),
    totalOnbetaald: entries.reduce(
      (s, e) => s + e.row1.onbetaaldVerlof + e.row2.onbetaaldVerlof,
      0n
    ),
    totalBetaald: entries.reduce(
      (s, e) => s + e.row1.betaaldVerlof + e.row2.betaaldVerlof,
      0n
    ),
    totalKm: entries.reduce(
      (s, e) => s + e.row1.kmEigenAuto + e.row2.kmEigenAuto,
      0n
    ),
    totalReis: entries.reduce(
      (s, e) => s + e.row1.reisuren + e.row2.reisuren,
      0n
    )
  };
}
function UrenstaatPage() {
  const { user, isAuthenticated, isInitializing } = useAuth();
  const [weekOffset, setWeekOffset] = reactExports.useState(0);
  const weekKey = weekKeyFromOffset(weekOffset);
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
  const { data: timesheet, isLoading } = useMyTimesheet(weekKey);
  const saveEntries = useSaveTimesheetEntries();
  const submitTimesheet = useSubmitTimesheet();
  const [entries, setEntries] = reactExports.useState(emptyDayEntries());
  reactExports.useEffect(() => {
    if ((timesheet == null ? void 0 : timesheet.entries) && timesheet.entries.length > 0) {
      setEntries(timesheet.entries);
    } else {
      setEntries(emptyDayEntries());
    }
  }, [timesheet]);
  if (isInitializing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 space-y-4 max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-96 w-full rounded-xl" })
    ] }) });
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/login" });
  }
  const isSubmitted = (timesheet == null ? void 0 : timesheet.status) === TimesheetStatus.submitted;
  const totals = calcTotals(entries);
  const isFriday = (/* @__PURE__ */ new Date()).getDay() === 5;
  function updateRow(dag, rowKey, field, value) {
    setEntries(
      (prev) => prev.map((entry) => {
        if (entry.dag !== dag) return entry;
        const row = entry[rowKey];
        const updated = field === "werkadres" ? { ...row, werkadres: value } : { ...row, [field]: parseNum(value) };
        return { ...entry, [rowKey]: updated };
      })
    );
  }
  async function handleSave() {
    try {
      await saveEntries.mutateAsync({ weekKey, entries });
      ue.success("Uren opgeslagen");
    } catch {
      ue.error("Opslaan mislukt");
    }
  }
  async function handleSubmitConfirmed() {
    setShowConfirm(false);
    try {
      await saveEntries.mutateAsync({ weekKey, entries });
      await submitTimesheet.mutateAsync(weekKey);
      ue.success("Urenstaat definitief ingediend");
    } catch {
      ue.error("Indienen mislukt");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-6 space-y-5", children: [
      !isSubmitted && isFriday && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 text-sm bg-secondary/15 border border-secondary/40 text-foreground rounded-lg px-4 py-3",
          "data-ocid": "friday-reminder",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 text-secondary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Herinnering:" }),
              " Vergeet niet uw urenstaat vandaag vóór 17:00 in te dienen!"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-xl shadow-xs overflow-hidden",
          "data-ocid": "timesheet-header-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 flex flex-wrap items-center justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide font-medium", children: "Werknemer" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-base font-display font-semibold text-foreground",
                      "data-ocid": "header-employee-name",
                      children: (user == null ? void 0 : user.name) ?? "—"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-10 bg-border hidden sm:block" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide font-medium", children: "Weeknummer" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setWeekOffset((v) => v - 1),
                        className: "p-1 rounded hover:bg-muted transition-smooth",
                        "aria-label": "Vorige week",
                        "data-ocid": "week-prev",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4 text-muted-foreground" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-base font-display font-semibold text-foreground w-8 text-center",
                        "data-ocid": "week-number",
                        children: weekKey.week.toString()
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setWeekOffset((v) => v + 1),
                        disabled: weekOffset >= 0,
                        className: "p-1 rounded hover:bg-muted transition-smooth disabled:opacity-30",
                        "aria-label": "Volgende week",
                        "data-ocid": "week-next",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground" })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-10 bg-border hidden sm:block" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide font-medium", children: "Jaar" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-base font-display font-semibold text-foreground",
                      "data-ocid": "header-year",
                      children: weekKey.year.toString()
                    }
                  )
                ] })
              ] }),
              isSubmitted && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 px-3 py-1.5 bg-success/15 text-success rounded-full text-sm font-semibold border border-success/30",
                  "data-ocid": "submitted-badge",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }),
                    "Ingediend"
                  ]
                }
              )
            ] })
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-80 w-full rounded-xl" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "overflow-x-auto rounded-xl border border-border shadow-xs",
          "data-ocid": "timesheet-table-container",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "table",
            {
              className: "w-full text-sm border-collapse",
              "data-ocid": "timesheet-table",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("thead", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary/90 text-primary-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        colSpan: 3,
                        className: "text-left px-4 py-2 text-xs font-semibold uppercase tracking-wider border-r border-primary-foreground/20",
                        children: "Uren gewerkt"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        colSpan: 3,
                        className: "text-left px-4 py-2 text-xs font-semibold uppercase tracking-wider border-r border-primary-foreground/20",
                        children: "Uren niet gewerkt"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "th",
                      {
                        colSpan: 2,
                        className: "text-left px-4 py-2 text-xs font-semibold uppercase tracking-wider",
                        children: "Overig"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 font-semibold w-28", children: "Dag" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold w-16", children: "Uren" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 font-semibold min-w-[180px] border-r border-primary-foreground/20", children: "Projectnaam" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold w-16", children: "Ziek" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold w-32", children: "Onbetaald verlof" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold w-28 border-r border-primary-foreground/20", children: "Betaald verlof" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold w-28", children: "KM eigen auto" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold w-20", children: "Reisuren" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                  DAYS_ORDER.map((dag, idx) => {
                    const entry = entries.find((e) => e.dag === dag) ?? {
                      dag,
                      row1: { ...EMPTY_ROW },
                      row2: { ...EMPTY_ROW }
                    };
                    const rowBg = idx % 2 === 0 ? "bg-background" : "bg-muted/25";
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(
                      DayRows,
                      {
                        dag,
                        entry,
                        rowBg,
                        disabled: isSubmitted,
                        onChange: updateRow
                      },
                      dag
                    );
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "bg-success text-success-foreground font-bold text-sm",
                      "data-ocid": "totals-row",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-bold", children: "Weektotaal" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-3", children: (Number(totals.totalUren) / 10).toFixed(1) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 border-r border-success-foreground/20" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-3", children: (Number(totals.totalZiek) / 10).toFixed(1) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-3", children: (Number(totals.totalOnbetaald) / 10).toFixed(1) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-3 border-r border-success-foreground/20", children: (Number(totals.totalBetaald) / 10).toFixed(1) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-3", children: (Number(totals.totalKm) / 10).toFixed(1) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-3", children: (Number(totals.totalReis) / 10).toFixed(1) })
                      ]
                    }
                  )
                ] })
              ]
            }
          )
        }
      ),
      !isSubmitted && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row justify-end gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            onClick: handleSave,
            disabled: saveEntries.isPending,
            "data-ocid": "btn-save",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4 mr-2" }),
              "Opslaan"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => setShowConfirm(true),
            disabled: saveEntries.isPending || submitTimesheet.isPending,
            "data-ocid": "btn-submit",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4 mr-2" }),
              "Definitief indienen"
            ]
          }
        )
      ] }),
      isSubmitted && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-center text-sm text-muted-foreground",
          "data-ocid": "submitted-notice",
          children: "Deze urenstaat is definitief ingediend en kan niet meer worden gewijzigd."
        }
      )
    ] }),
    showConfirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmDialog,
      {
        onConfirm: handleSubmitConfirmed,
        onCancel: () => setShowConfirm(false),
        weekNum: weekKey.week.toString(),
        year: weekKey.year.toString()
      }
    )
  ] });
}
function DayRows({ dag, entry, rowBg, disabled, onChange }) {
  const label = DAG_LABELS[dag];
  function numCell(rowKey, field, value) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-1.5 py-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        type: "number",
        min: 0,
        step: 0.1,
        value: numVal(value),
        onChange: (e) => onChange(dag, rowKey, field, e.target.value),
        disabled,
        className: "w-16 text-right h-8 text-sm",
        "data-ocid": `input-${dag}-${rowKey}-${field}`
      }
    ) });
  }
  function adresCell(rowKey, value) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-1.5 py-1 border-r border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        type: "text",
        value,
        onChange: (e) => onChange(dag, rowKey, "werkadres", e.target.value),
        disabled,
        placeholder: "Projectnaam",
        className: "h-8 text-sm min-w-[160px] w-full",
        "data-ocid": `input-${dag}-${rowKey}-werkadres`
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: rowBg, "data-ocid": `day-row1-${dag}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "td",
        {
          className: "px-4 py-2 font-semibold text-foreground align-middle",
          rowSpan: 2,
          children: label
        }
      ),
      numCell("row1", "uren", entry.row1.uren),
      adresCell("row1", entry.row1.werkadres),
      numCell("row1", "ziek", entry.row1.ziek),
      numCell("row1", "onbetaaldVerlof", entry.row1.onbetaaldVerlof),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-1.5 py-1 border-r border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          type: "number",
          min: 0,
          step: 0.1,
          value: numVal(entry.row1.betaaldVerlof),
          onChange: (e) => onChange(dag, "row1", "betaaldVerlof", e.target.value),
          disabled,
          className: "w-16 text-right h-8 text-sm",
          "data-ocid": `input-${dag}-row1-betaaldVerlof`
        }
      ) }),
      numCell("row1", "kmEigenAuto", entry.row1.kmEigenAuto),
      numCell("row1", "reisuren", entry.row1.reisuren)
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: `${rowBg} border-b-2 border-border`,
        "data-ocid": `day-row2-${dag}`,
        children: [
          numCell("row2", "uren", entry.row2.uren),
          adresCell("row2", entry.row2.werkadres),
          numCell("row2", "ziek", entry.row2.ziek),
          numCell("row2", "onbetaaldVerlof", entry.row2.onbetaaldVerlof),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-1.5 py-1 border-r border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              min: 0,
              step: 0.1,
              value: numVal(entry.row2.betaaldVerlof),
              onChange: (e) => onChange(dag, "row2", "betaaldVerlof", e.target.value),
              disabled,
              className: "w-16 text-right h-8 text-sm",
              "data-ocid": `input-${dag}-row2-betaaldVerlof`
            }
          ) }),
          numCell("row2", "kmEigenAuto", entry.row2.kmEigenAuto),
          numCell("row2", "reisuren", entry.row2.reisuren)
        ]
      }
    )
  ] });
}
function ConfirmDialog({
  weekNum,
  year,
  onConfirm,
  onCancel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm p-4",
      "data-ocid": "confirm-overlay",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "dialog",
        {
          open: true,
          className: "bg-card rounded-2xl shadow-xl border border-border w-full max-w-md p-6 space-y-5 relative",
          "data-ocid": "confirm-dialog",
          "aria-labelledby": "confirm-title",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  id: "confirm-title",
                  className: "text-lg font-display font-bold text-foreground",
                  children: "Urenstaat definitief indienen?"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "U staat op het punt de urenstaat voor",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                  "week ",
                  weekNum,
                  ", ",
                  year
                ] }),
                " ",
                "definitief in te dienen. Na indiening kunt u de urenstaat",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "niet meer wijzigen of inzien" }),
                "."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-end", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  onClick: onCancel,
                  "data-ocid": "confirm-cancel",
                  children: "Annuleren"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: onConfirm, "data-ocid": "confirm-submit", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4 mr-2" }),
                "Ja, definitief indienen"
              ] })
            ] })
          ]
        }
      )
    }
  );
}
export {
  UrenstaatPage as default
};
