import { r as reactExports, j as jsxRuntimeExports, S as Skeleton, N as Navigate } from "./index-P5vys335.js";
import { u as useTimesheetSummaries, B as Badge, a as useEmployeeTimesheet, b as useAuditTrail, c as useCorrectTimesheet } from "./useEmployees-Car4eW6p.js";
import { c as createLucideIcon, u as useAuth, L as Layout, T as TimesheetStatus, i as getISOWeek, h as emptyDayEntries, B as Button, X, A as AuditAction, D as DAYS_ORDER, j as DAG_LABELS } from "./Layout-C35LtcMI.js";
import { I as Input, u as ue } from "./index-D_C9ss-F.js";
import { C as ChevronLeft, a as ChevronRight, S as Save } from "./save-Cm-6q8gY.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
];
const PenLine = createLucideIcon("pen-line", __iconNode);
function weekKeyFromOffset(offset) {
  const now = /* @__PURE__ */ new Date();
  now.setDate(now.getDate() + offset * 7);
  return {
    week: BigInt(getISOWeek(now)),
    year: BigInt(now.getFullYear())
  };
}
function numVal(v) {
  return v === 0n ? "" : (Number(v) / 10).toFixed(1);
}
function parseNum(s) {
  const n = Number.parseFloat(s);
  if (Number.isNaN(n) || n < 0) return 0n;
  return BigInt(Math.round(n * 10));
}
function formatTs(ts) {
  const ms = Number(ts / 1000000n);
  return new Date(ms).toLocaleString("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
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
function TimesheetTable({ entries, editable, onChange }) {
  const totalUren = entries.reduce((s, e) => s + e.row1.uren + e.row2.uren, 0n);
  const totalZiek = entries.reduce((s, e) => s + e.row1.ziek + e.row2.ziek, 0n);
  const totalOnbetaald = entries.reduce(
    (s, e) => s + e.row1.onbetaaldVerlof + e.row2.onbetaaldVerlof,
    0n
  );
  const totalBetaald = entries.reduce(
    (s, e) => s + e.row1.betaaldVerlof + e.row2.betaaldVerlof,
    0n
  );
  const totalKm = entries.reduce(
    (s, e) => s + e.row1.kmEigenAuto + e.row2.kmEigenAuto,
    0n
  );
  const totalReis = entries.reduce(
    (s, e) => s + e.row1.reisuren + e.row2.reisuren,
    0n
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-md border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 font-semibold w-24", children: "Dag" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 font-semibold w-16", children: "Uren" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 font-semibold min-w-[160px]", children: "Projectnaam" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 font-semibold w-14", children: "Ziek" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 font-semibold w-28", children: "Onbet. verlof" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 font-semibold w-24", children: "Bet. verlof" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 font-semibold w-28", children: "KM eigen auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 font-semibold w-20", children: "Reisuren" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
      DAYS_ORDER.map((dag, idx) => {
        const entry = entries.find((e) => e.dag === dag) ?? {
          row1: { ...EMPTY_ROW },
          row2: { ...EMPTY_ROW }
        };
        const rowBg = idx % 2 === 0 ? "bg-background" : "bg-muted/30";
        function cell(rowKey, field, value) {
          const isText = field === "werkadres";
          if (editable && onChange) {
            return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: isText ? "px-1 py-1" : "text-right px-1 py-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: isText ? "text" : "number",
                min: isText ? void 0 : 0,
                step: isText ? void 0 : 0.1,
                value: isText ? String(value) : numVal(value),
                onChange: (e) => onChange(dag, rowKey, field, e.target.value),
                placeholder: isText ? "Projectnaam" : "",
                className: `h-7 text-sm ${isText ? "min-w-[140px]" : "w-14 text-right"}`,
                "data-ocid": `edit-${dag}-${rowKey}-${field}`
              }
            ) });
          }
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              className: `px-3 py-2 ${isText ? "" : "text-right"} text-foreground`,
              children: isText ? String(value) || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "—" }) : value === 0n ? "—" : String(value)
            }
          );
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: rowBg, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                className: "px-3 py-2 font-semibold text-foreground",
                rowSpan: 2,
                children: DAG_LABELS[dag]
              }
            ),
            cell("row1", "uren", entry.row1.uren),
            cell("row1", "werkadres", entry.row1.werkadres),
            cell("row1", "ziek", entry.row1.ziek),
            cell("row1", "onbetaaldVerlof", entry.row1.onbetaaldVerlof),
            cell("row1", "betaaldVerlof", entry.row1.betaaldVerlof),
            cell("row1", "kmEigenAuto", entry.row1.kmEigenAuto),
            cell("row1", "reisuren", entry.row1.reisuren)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: `${rowBg} border-b border-border`,
              children: [
                cell("row2", "uren", entry.row2.uren),
                cell("row2", "werkadres", entry.row2.werkadres),
                cell("row2", "ziek", entry.row2.ziek),
                cell("row2", "onbetaaldVerlof", entry.row2.onbetaaldVerlof),
                cell("row2", "betaaldVerlof", entry.row2.betaaldVerlof),
                cell("row2", "kmEigenAuto", entry.row2.kmEigenAuto),
                cell("row2", "reisuren", entry.row2.reisuren)
              ]
            },
            `${dag}-r2`
          )
        ] }, dag);
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "bg-success text-success-foreground font-semibold",
          "data-ocid": "detail-totals",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: "Totaal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-2", children: (Number(totalUren) / 10).toFixed(1) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-2", children: (Number(totalZiek) / 10).toFixed(1) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-2", children: (Number(totalOnbetaald) / 10).toFixed(1) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-2", children: (Number(totalBetaald) / 10).toFixed(1) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-2", children: (Number(totalKm) / 10).toFixed(1) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right px-3 py-2", children: (Number(totalReis) / 10).toFixed(1) })
          ]
        }
      )
    ] })
  ] }) });
}
function EmployeeDetail({
  employeeId,
  employeeName,
  weekKey,
  onClose
}) {
  const { data: timesheet, isLoading } = useEmployeeTimesheet(
    employeeId,
    weekKey
  );
  const { data: auditEntries, isLoading: auditLoading } = useAuditTrail(
    employeeId,
    weekKey
  );
  const correctMutation = useCorrectTimesheet();
  const [editMode, setEditMode] = reactExports.useState(false);
  const [editEntries, setEditEntries] = reactExports.useState(emptyDayEntries());
  const [reden, setReden] = reactExports.useState("");
  const [showAudit, setShowAudit] = reactExports.useState(false);
  function startEdit() {
    setEditEntries(
      (timesheet == null ? void 0 : timesheet.entries) && timesheet.entries.length > 0 ? timesheet.entries.map((e) => ({ ...e })) : emptyDayEntries()
    );
    setReden("");
    setEditMode(true);
  }
  function cancelEdit() {
    setEditMode(false);
    setReden("");
  }
  function updateRow(dag, rowKey, field, value) {
    setEditEntries(
      (prev) => prev.map((entry) => {
        if (entry.dag !== dag) return entry;
        const row = entry[rowKey];
        const updated = field === "werkadres" ? { ...row, werkadres: value } : { ...row, [field]: parseNum(value) };
        return { ...entry, [rowKey]: updated };
      })
    );
  }
  async function handleSaveCorrection() {
    if (!reden.trim()) {
      ue.error("Vul een reden voor de correctie in");
      return;
    }
    try {
      await correctMutation.mutateAsync({
        employeeId,
        weekKey,
        entries: editEntries,
        reason: reden.trim()
      });
      ue.success("Correctie opgeslagen");
      setEditMode(false);
      setReden("");
    } catch {
      ue.error("Opslaan mislukt");
    }
  }
  const displayEntries = editMode ? editEntries : (timesheet == null ? void 0 : timesheet.entries) && timesheet.entries.length > 0 ? timesheet.entries : emptyDayEntries();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "border-t border-border bg-muted/20 px-4 pb-6 pt-4",
      "data-ocid": "employee-detail",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: employeeName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "— urenstaat detail" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            !editMode && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: startEdit,
                className: "gap-1.5",
                "data-ocid": "btn-corrigeren",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-3.5 w-3.5" }),
                  "Corrigeren"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: onClose,
                "aria-label": "Sluiten",
                "data-ocid": "btn-detail-close",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
              }
            )
          ] })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-md" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          TimesheetTable,
          {
            entries: displayEntries,
            editable: editMode,
            onChange: editMode ? updateRow : void 0
          }
        ),
        editMode && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "mt-4 p-4 bg-card border border-border rounded-md space-y-3",
            "data-ocid": "correction-form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  htmlFor: "reden-correctie",
                  className: "block text-sm font-medium text-foreground",
                  children: [
                    "Reden correctie",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", "aria-label": "verplicht", children: "*" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "reden-correctie",
                  value: reden,
                  onChange: (e) => setReden(e.target.value),
                  placeholder: "Beschrijf de reden voor de correctie...",
                  className: "w-full",
                  "data-ocid": "input-reden-correctie"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    onClick: cancelEdit,
                    "data-ocid": "btn-cancel-correction",
                    children: "Annuleren"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    onClick: handleSaveCorrection,
                    disabled: correctMutation.isPending || !reden.trim(),
                    className: "gap-1.5",
                    "data-ocid": "btn-save-correction",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-3.5 w-3.5" }),
                      "Opslaan correctie"
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setShowAudit((v) => !v),
              className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth",
              "data-ocid": "btn-audit-toggle",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-4 w-4" }),
                "Audittrail",
                showAudit ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3.5 w-3.5" }),
                !auditLoading && auditEntries && auditEntries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 bg-muted text-muted-foreground text-xs px-1.5 py-0.5 rounded-full", children: auditEntries.length })
              ]
            }
          ),
          showAudit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 space-y-2", "data-ocid": "audit-trail-list", children: auditLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }) : !auditEntries || auditEntries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground px-1", children: "Geen audittrail gevonden voor deze week." }) : auditEntries.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3 p-3 bg-card border border-border rounded-md text-sm",
              "data-ocid": `audit-entry-${entry.id.toString()}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-muted-foreground mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: entry.action === AuditAction.correctedByLeader ? "Gecorrigeerd door projectleider" : "Ingediend" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: formatTs(entry.performedAt) })
                  ] }),
                  entry.reason && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-0.5 break-words", children: [
                    "Reden: ",
                    entry.reason
                  ] })
                ] })
              ]
            },
            entry.id.toString()
          )) })
        ] })
      ]
    }
  );
}
function DashboardPage() {
  const { isAuthenticated, isProjectLeader, isInitializing } = useAuth();
  const [weekOffset, setWeekOffset] = reactExports.useState(0);
  const weekKey = weekKeyFromOffset(weekOffset);
  const { data: summaries, isLoading } = useTimesheetSummaries(weekKey);
  const [expandedId, setExpandedId] = reactExports.useState(null);
  if (isInitializing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 space-y-4 max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-72" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full" })
    ] }) });
  }
  if (!isAuthenticated || !isProjectLeader) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/" });
  }
  function toggleExpand(id) {
    setExpandedId((prev) => prev === id ? null : id);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Overzicht urenstaten" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Bekijk en corrigeer de urenstaten van alle medewerkers." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 shadow-xs",
          "data-ocid": "week-selector",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setWeekOffset((v) => v - 1);
                  setExpandedId(null);
                },
                className: "p-1.5 rounded hover:bg-muted transition-smooth",
                "aria-label": "Vorige week",
                "data-ocid": "dashboard-week-prev",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-center min-w-[80px]",
                "data-ocid": "dashboard-week-display",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-bold text-base leading-tight", children: [
                    "Week ",
                    weekKey.week.toString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: weekKey.year.toString() })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setWeekOffset((v) => v + 1);
                  setExpandedId(null);
                },
                disabled: weekOffset >= 0,
                className: "p-1.5 rounded hover:bg-muted transition-smooth disabled:opacity-40",
                "aria-label": "Volgende week",
                "data-ocid": "dashboard-week-next",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
              }
            )
          ]
        }
      )
    ] }),
    summaries && summaries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6", children: [
      {
        label: "Medewerkers",
        value: summaries.length,
        ocid: "stat-total"
      },
      {
        label: "Ingediend",
        value: summaries.filter(
          (s) => s.status === TimesheetStatus.submitted
        ).length,
        ocid: "stat-submitted",
        green: true
      },
      {
        label: "Concept",
        value: summaries.filter(
          (s) => s.status === TimesheetStatus.draft
        ).length,
        ocid: "stat-draft",
        orange: true
      },
      {
        label: "Totaal uren",
        value: (summaries.reduce(
          (s, e) => s + Number(e.totals.totalUren),
          0
        ) / 10).toFixed(1),
        ocid: "stat-hours"
      }
    ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-lg px-4 py-3",
        "data-ocid": stat.ocid,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `font-display font-bold text-xl ${stat.green ? "text-success" : stat.orange ? "text-accent" : "text-foreground"}`,
              children: stat.value
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: stat.label })
        ]
      },
      stat.label
    )) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, i)) }) : !summaries || summaries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-16 bg-card border border-border rounded-lg",
        "data-ocid": "dashboard-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "📋" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "Geen urenstaten gevonden" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
            "Er zijn nog geen urenstaten voor week ",
            weekKey.week.toString(),
            " ",
            "van ",
            weekKey.year.toString(),
            "."
          ] })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg border border-border overflow-hidden shadow-xs",
        "data-ocid": "dashboard-table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary text-primary-foreground grid grid-cols-[1fr_auto_auto_auto_auto_auto] items-center px-4 py-2.5 text-sm font-semibold gap-x-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Medewerker" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right w-14", children: "Uren" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right w-10", children: "Ziek" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right w-14", children: "KM" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center w-24", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6" })
          ] }),
          summaries.map((s, idx) => {
            const id = s.employeeId.toString();
            const isExpanded = expandedId === id;
            const isSubmitted = s.status === TimesheetStatus.submitted;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "border-t border-border first:border-t-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => toggleExpand(id),
                      className: [
                        "w-full grid grid-cols-[1fr_auto_auto_auto_auto_auto] items-center px-4 py-3 text-sm gap-x-4 transition-smooth text-left",
                        idx % 2 === 0 ? "bg-background" : "bg-muted/30",
                        "hover:bg-accent/10",
                        isExpanded ? "bg-accent/10" : ""
                      ].join(" "),
                      "aria-expanded": isExpanded,
                      "data-ocid": `dashboard-row-${idx}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-foreground truncate", children: s.employeeName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right w-14 text-foreground", children: (Number(s.totals.totalUren) / 10).toFixed(1) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right w-10 text-foreground", children: s.totals.totalZiek === 0n ? "—" : (Number(s.totals.totalZiek) / 10).toFixed(1) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right w-14 text-foreground", children: s.totals.totalKmEigenAuto === 0n ? "—" : (Number(s.totals.totalKmEigenAuto) / 10).toFixed(1) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center w-24", children: isSubmitted ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-success/15 text-success border-success/30 hover:bg-success/20 text-xs", children: "Ingediend" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "outline",
                            className: "text-accent border-accent/40 bg-accent/10 text-xs",
                            children: "Concept"
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 flex justify-end", children: isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground" }) })
                      ]
                    }
                  ),
                  isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    EmployeeDetail,
                    {
                      employeeId: s.employeeId,
                      employeeName: s.employeeName,
                      weekKey,
                      onClose: () => setExpandedId(null)
                    }
                  )
                ]
              },
              id
            );
          })
        ]
      }
    )
  ] }) });
}
export {
  DashboardPage as default
};
