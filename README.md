# Modular Form Creator — Frontend

Frontend for the Resources Management workflow: create resources, fill in two
modules, and complete them through provisioning. Built against the existing
Express/MongoDB backend without changing its contract.

## Quick start

### Everything in Docker

```bash
docker compose up -d --build
```

- App: <http://localhost:5173>
- API: <http://localhost:5001>
- Swagger: <http://localhost:5001/docs>

The frontend container serves the production bundle on **5173**, which is the
origin the backend already allows via `CORS_ORIGIN`. Nothing about the backend
service was changed.

### Local development

```bash
docker compose up -d backend mongo   # API on :5001
npm install
npm run dev                          # app on :5173
```

`VITE_API_URL` defaults to `http://localhost:5001`; override it in `.env` if the
backend runs elsewhere. Because CORS is pinned to `http://localhost:5173`, the
dev server has to stay on that port.

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc -b` + production bundle |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript project build |
| `npm test` | Unit tests + Storybook component tests |
| `npm run test:unit` | Domain unit tests only (node, no browser) |
| `npm run storybook` | Storybook on :6006 |

## Architecture

```
src/
  api/         fetch wrapper, ApiError, one function per endpoint
  domain/      types, zod schemas, completeness rules, value mapping
  queries/     TanStack Query keys, hooks, cache-sync helper
  state/       edit buffer (context + reducer), toasts
  components/  shared UI, one component per file
  pages/       one folder per route, page-private components alongside
  hooks/ utils/ test/
```

Three kinds of state, kept deliberately separate:

- **Server state** — TanStack Query. Every write endpoint returns the full
  resource, so mutations seed the detail cache directly and invalidate the list
  rather than refetching.
- **Form state** — React Hook Form with zod resolvers.
- **Buffered edits for completed resources** — a `useReducer` context.

## Business rules and where they live

| Rule | Implementation |
| --- | --- |
| Name set at creation, immutable after | `BasicInfoForm` renders it locked and never registers it; the value flows from `defaultValues` into the payload |
| Project Details gated behind Basic Info (drafts only) | `isProjectDetailsUnlocked` — drives both the overview card and the direct-URL guard in `ProjectDetailsPage` |
| Provisioning is the only draft → completed transition | `ProvisionPanel`, `useProvisionResourceMutation` |
| Provisioning requires both modules complete | `canProvision` |
| Completed resources cannot be re-provisioned | `ProvisionPanel` renders a closed-out state, not a disabled button |
| Completed-resource edits are buffered, not sent | `EditBufferProvider`; the module forms write to the buffer instead of calling PATCH |
| Buffered edits persist only on explicit submit | `ResourceUnsavedChangesBar` → one `PUT` carrying both modules |
| Buffer is lost on refresh | In-memory only — no `localStorage` or `sessionStorage` anywhere |

## Notable decisions

**Completeness is not validation.** The backend gates Project Details and
provisioning on `isBasicInfoComplete`, which only checks that fields are
non-empty — a weaker rule than its field validators. `domain/completeness.ts`
mirrors that predicate exactly and is kept separate from the zod schemas, so the
UI never claims something is unlocked when the API disagrees.

**The zod schemas mirror the backend validators field for field** — same
regexes, same length limits, same enums — so a form that passes locally is not
rejected for a rule the user was never shown. `resource.schemas.test.ts` pins
this down. Server-only rules (name uniqueness) can't be predicted, so that
rejection is surfaced on the offending field via `setError`.

**The buffer lives above the router.** Mounting it inside the resource layout
would drop edits when navigating between a resource's own pages, which reads as
a bug. Above `BrowserRouter` it survives client-side navigation and still dies
on refresh, which is what the workflow requires. Applying values identical to
the persisted ones clears that module from the buffer instead of leaving a
phantom "unsaved changes" bar.

**Module PATCHes are all-or-nothing.** The backend rejects partial payloads, so
both forms submit every field and validate fully before sending.

**Submitting a module returns to the overview**, which is where progress and the
next action live. The submit button is disabled until the form is dirty, so an
unchanged module cannot be re-sent. Navigation sits pinned to the left of the
actions row and the primary action to the right, so changing the button label to
"Saving…" cannot shift the link; the button itself occupies a reserved width for
the same reason.

**Every field declares helper text.** The design system renders its helper slot
only when helper or error text is present, so a field without it would be shorter
than its neighbours and would grow the moment a validation error appeared.
Declaring helper text everywhere keeps a row of fields on one line and keeps
errors from reflowing the form. The field grid uses `align-items: start` so rows
never stretch fields to a common height.

**List state lives in the URL.** Filter, sort and page are search params, so the
list survives refresh, is shareable, and responds to the back button. Filtering,
sorting and pagination are all delegated to the backend. The search box keeps
its own immediate state and debounces into the URL.

**`strict` was enabled in `tsconfig.app.json`.** It was off; the design system
compiles cleanly under it, so all application code is written with
`strictNullChecks`.

**Action controls come from the design system only.** Every button in the app is
a design-system `Button`/`IconButton` or the `ButtonLink` below; no bespoke
controls and no icon set of our own. Controls that sit together — the row actions
on the list, the pair in a form footer — are the same control type, with variant
carrying the hierarchy rather than a change of shape.

**The warning tone means one thing: proceed with care.** It marks destructive
actions (`DangerButton`, used for row delete and the confirm drawer's committing
button), errors, and unsaved edits — nothing else. Draft status is therefore
`info` rather than `warning`; it is a normal stage of the workflow, and colouring
it as caution would have made a routine status look like a hazard next to the
delete action. Destructive buttons keep the design system's exact button
geometry and differ only in colour, since differentiating on shape reads as
"less important" rather than "riskier". The palette is the design system's own
warning language, the same pairing its `warning` Badge uses.

**`locked` and `disabled` mean different things**, and the design system models
both. An action gated by a business rule the user satisfies elsewhere — Project
Details before Basic Info, provisioning before both modules — uses
`state="locked"`, so it carries the design system's striped treatment and lock
glyph. A control that is simply a no-op right now — an unchanged form, a request
in flight, pagination at its bounds — uses plain `disabled`. Collapsing the two
would lose the distinction between "go do something else first" and "nothing to
do here".

**Conventions.** One component per file with colocated `.styles.ts`, so fast
refresh stays granular. Contexts, providers and hooks are split across separate
files because a module exporting both a component and a hook breaks fast refresh
and trips `react-refresh/only-export-components`.

## Working around the design system

The design system is used as-is. Two places needed care:

- It has no link variant, so `ButtonLink` styles a router `Link` with the same
  theme tokens rather than turning navigation into an `onClick` handler that
  would break middle-click and open-in-new-tab.
- `Drawer` keeps its children mounted while closed, which would leave form
  fields tabbable behind an `aria-hidden` overlay. `ConfirmDrawer` and
  `CreateResourceDrawer` render their contents only while open, which also
  avoids stale form state on reopen.

## Testing

- **Domain unit tests** (`npm run test:unit`) — 77 tests covering the zod schemas
  against the backend's rules, the completeness predicates, module value
  mapping, and the edit-buffer reducer.
- **Storybook component tests** (`npm test`) — stories for the app components
  double as render tests through the Storybook Vitest addon.

The full flow was also verified end to end in a real browser against the running
backend: draft gating, both module PATCHes, provisioning, buffered editing with
no write request in flight, the buffer surviving in-app navigation, being
discarded on refresh, and a single `PUT` persisting both modules.
