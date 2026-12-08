# MonoDesk SaaS UI

A static, frontend-only recreation of a creative-business SaaS workspace — inspired by [MonoDesk](https://monodesk.com) and a pastel healthcare dashboard UI reference.

![Stack](https://img.shields.io/badge/stack-HTML%20%2F%20CSS%20%2F%20JS-111827)
![No build step](https://img.shields.io/badge/build-none-16a34a)

## Live demo

Once GitHub Pages finishes deploying: **https://tedmandingo.github.io/monodesk-saas-ui/**

## Screens

| File | Screen |
|---|---|
| `app/index.html` | Login page |
| `app/app.html` | Main workspace (`#dashboard`, `#projects`, `#clients`, `#proposals`, `#invoices`, `#time`, `#schedule`, `#settings`) |

## Features

- Dark rounded sidebar with nav icons and a floating action button
- Dashboard with a "What do you need?" quick-action grid, stat cards, active projects, and upcoming schedule
- Projects, Clients, Proposals, Invoices, Time Tracking, Schedule, and Settings views
- Pastel card-based UI with soft shadows and generous rounding
- Client-side hash routing — no framework, no bundler
- Responsive layout with a mobile hamburger menu
- Toast notifications on interactive elements

## Run locally

No build step, no server required:

```bash
open app/index.html
```

Or serve it if you prefer real URLs:

```bash
python3 -m http.server 8000 --directory app
```

## Project structure

```
.
├── app/
│   ├── index.html      # login
│   ├── app.html        # workspace shell + all views
│   ├── css/app.css     # design system & components
│   ├── js/app.js       # routing, mock data, render logic
│   └── README.md
└── .gitignore
```

## Status

Frontend prototype with mock data. No backend, authentication, or persistence — every "New" action and schedule button fires a toast rather than writing data.

## Notes

- The `monodesk-clone/` directory (a failed Next.js scaffold) is gitignored and not part of this repo.
- `.workbuddy-ai/` is gitignored.

## License

MIT
