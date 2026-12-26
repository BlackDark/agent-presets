<!--
Template from BlackDark/agent-presets. For the agent filling it in:
- Fill <…> from the repo; delete sections that don't apply and this comment.
- Keep concrete token values in the stylesheet, not duplicated here.
- Stack choices (Tailwind CSS 4, shadcn/ui, Base UI, Lucide) live in stack/core.md#frontend.
-->
# Design: <Name>

UI rules for humans and agents. Apply to custom UI code; keep stock component-library styling unless intentionally customized. On conflict with existing custom screens, this file wins; concrete token values live in `<path/to/styles.css>`. Stack defaults: [stack/core.md#frontend](https://github.com/BlackDark/agent-presets/blob/main/stack/core.md#frontend).

## Principles

- **Mode:** <Operate | Read | Persuade | Experience> — <one line on what matters most, e.g. precision, scanability and calm over decoration>.
- **One primary action per view:** filled `primary`; secondary actions `outline` or `ghost`. Row actions are never `primary`.
- **Quiet and scannable:** <dense without crowding; e.g. no gradients, shadows on floating surfaces only — leave stock component shadows alone>.
- **No layout shift:** loading does not replace existing content; buttons keep their width while pending.

## Tokens and color

Use CSS variables from `<path/to/styles.css>` only; no raw color values in components. Never convey status by color alone — pair with text or a labelled icon.

| Token | Role |
| --- | --- |
| `--background`, `--muted` | Page, sidebar and quiet surfaces |
| `--foreground`, `--muted-foreground` | Primary and secondary text |
| `--border` | Dividers, card and table borders |
| `--primary`, `--primary-foreground` | Primary action and its label |
| `--accent` | <What accent signals in this app> |
| `--success`, `--warning`, `--destructive` | Status and destructive actions |

## Typography, spacing and icons

- Font: `<body font>` for UI text, `<mono font>` for IDs, codes, paths and URLs; `tabular-nums` for numbers in tables and comparisons.
- Scale: 4 px spacing grid (2 px steps only below 20 px); use scale tokens, not arbitrary pixel values.
- Copy: sentence case (no `uppercase` except mono codes, no italic labels); concrete verb labels on actions.
- Icons: consistent stroke weight; `aria-hidden` beside visible text, `aria-label` on icon-only buttons.

## Layout and states

- **Desktop:** <sidebar/nav layout, page header with title left and primary action right>.
- **Mobile (`< md`):** <bottom bar or scrollable nav>; tables scroll inside their own container, never the page; touch targets ≥ 44×44 px.
- **States:** every view handles loading, empty (with next action), and error (cause + recovery action, no internal details).

## Accessibility and motion

- Contrast: WCAG AA (4.5:1 text, 3:1 interactive controls and borders needed to identify a control) in light and dark themes.
- Focus: visible `:focus-visible` ring on every interactive control; dialogs trap focus, close on `Escape`, and restore focus to their trigger.
- Motion: respect `prefers-reduced-motion: reduce`; <in custom styles, animate explicit properties (`transform`, `opacity`) instead of adding `transition-all`>.

## Test data and screenshots

- Generate screenshots via `mise run screenshots` with synthetic fixture data only, never real user data.
