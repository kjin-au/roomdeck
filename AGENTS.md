# Working on RoomDeck

Instructions for coding agents (and humans) changing this repo.

## What this is
A meeting room booking web app that runs entirely in the browser. Plain HTML, CSS and
JavaScript (ES modules). No framework, no bundler, no backend, no runtime dependencies.
Bookings are stored in `localStorage`.

## Commands
- `npm start`: serve the app at http://localhost:8080
- `npm test`: run the unit tests (Node's built-in test runner, no install needed)

## Layout and Jira areas
Jira issues for this repo have an **Area** dropdown field (UI, Booking rules, Rooms,
Platform). Use this table to map an Area to code, or code to an Area:

| Path | Jira Area | Contents |
|---|---|---|
| `js/ui/`, `css/`, `index.html` | UI | Rendering, dialog, filters sidebar, styling |
| `js/booking/` | Booking rules | Conflict detection, form validation |
| `js/rooms/` | Rooms | Room catalogue, room filtering |
| `js/data/` | Platform | localStorage store, demo seed data |
| `js/utils/` | Platform | Date/time formatting, HTML escaping |

## Conventions
- Keep it dependency-free. Don't add npm packages or a build step.
- Keep business logic in pure functions (`js/booking`, `js/rooms`, `js/utils`) and cover it
  with tests in `tests/`. UI modules only render and wire events.
- Every bug fix comes with a test that fails before the fix.
- Escape user-entered text with `escapeHtml` before putting it in HTML.
- Times are `"HH:MM"` 24-hour strings, dates are local `"YYYY-MM-DD"` strings.
- Reference the Jira issue key in the branch name, commit message and PR title, e.g.
  `RD-12 Allow back-to-back bookings`.
