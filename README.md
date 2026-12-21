# RoomDeck

A meeting room booking app that runs entirely in the browser: no backend, no database,
no build step. Pick a day, see every room on a timeline, click a free slot to book it.

## Run it

```bash
npm start
```

Then open http://localhost:8080. (Opening `index.html` straight from disk won't work,
because browsers block ES modules on `file://` URLs.)

## Test it

```bash
npm test
```

## Features
- Day timeline of all rooms from 8 AM to 8 PM, with a live "now" line
- Click a free slot to book it, click a booking to edit or delete it
- Filter rooms by name, size, floor and equipment
- "My upcoming bookings" list for the signed-in user
- Validation: required fields, opening hours, room capacity, double-booking

Data is kept in `localStorage`. Use **Reset demo data** in the sidebar to restore the
sample bookings.

## Resetting the demo
This repo is used for live demos. The `demo-baseline` tag marks the starting state. To go back
to it, open **Actions → Reset demo → Run workflow** and type `reset`. That resets `main`, closes
open PRs (except ones labelled `keep`) and redeploys the site.

## Project layout
See [AGENTS.md](AGENTS.md) for the code layout, conventions and how folders map to the Jira **Area** field.

## License
MIT
