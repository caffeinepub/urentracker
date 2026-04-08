# Design Brief: UrenTracker Timesheet Entry

## Tone
Professional, trustworthy, utilitarian — honest craftsmanship aesthetic for a painting contractor. Warm accessibility with precise information architecture.

## Differentiation
Timesheet clarity through color-coded visual hierarchy: navy headers for structure, orange/amber warmth for user action, success green for totals summation. Dense table optimized for employee daily hour entry without cognitive friction.

## Color Palette
| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| Primary | `0.32 0.14 17` (Navy) | `0.78 0.15 49` (Amber) | Structure, headers |
| Secondary | `0.72 0.18 47` (Amber) | `0.62 0.19 49` (Amber) | Warm accents, CTAs |
| Success | `0.58 0.15 144` (Green) | `0.58 0.15 144` (Green) | Totals row, validation |
| Foreground | `0.18 0 0` (Navy) | `0.94 0 0` (Off-white) | All text |
| Muted | `0.92 0 0` (Light grey) | `0.2 0 0` (Dark grey) | Inactive, borders |
| Border | `0.88 0 0` (Light) | `0.24 0 0` (Dark) | Table grid |

## Typography
| Role | Font | Scale |
|------|------|-------|
| Display (headers, labels) | General Sans | 16px semibold, 12px uppercase tracking |
| Body (table cells, labels) | Satoshi | 14px regular |
| Mono (time values) | JetBrains Mono | 13px tabular |

## Structural Zones
| Zone | Treatment |
|------|-----------|
| Header | Primary navy background, white text, company logo + employee/week info. Sticky on scroll. |
| Table header row | Text-table-header utility: uppercase, bold, navy foreground on muted background. |
| Table cells | Text-table-cell utility: regular font, left-aligned text columns, right-aligned numeric columns. |
| Totals row | bg-totals utility: success green 10% background, 2px success border-top, bold green text. Auto-calculates per column. |
| Footer | Neutral muted background, action buttons (Submit, etc). Light border-top. |

## Spacing & Rhythm
Table density optimized for day-of-week overview: 2 rows per day (Mon–Fri), compact cell padding (0.75rem), 12px gaps between day groups for visual rhythm.

## Component Patterns
- Sticky header with logo, employee name, week/year (auto-filled).
- Dense timesheet table: columns for Dag | Uren | Werkadres (text) | Ziek | Verlof (betaald/onbetaald) | KM | Reisuren (numeric).
- Auto-calculating totals row with green success color, appears above footer.
- Form inputs constrained to numeric (except Werkadres text field).

## Motion
Smooth transitions for form focus (0.3s), row highlights on hover (muted background 50%), success feedback on cell entry (green pulse, 200ms).

## Constraints
Light mode primary. Desktop-first (table layout). No rounded corners on table cells (sharp grid). High contrast text on all backgrounds (AA+ WCAG). Dutch interface throughout.

## Signature Detail
Success green totals row with top border and auto-calculation feedback — immediate visual confirmation that hours sum correctly per column. Warmth of orange secondary accent in CTA buttons contrasts navy structure for accessibility and craft company warmth.
