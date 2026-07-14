# Workflow: Maintain the Portfolio Website

## Objective
Keep the portfolio site (this folder) up to date as Chris builds new projects, and as a
reference for how it's put together.

## What this site is
A plain static HTML/CSS/JS site. No build tools, no framework, no server required to
preview it. `index.html` is opened directly in a browser (double-click, no local server
needed) and shows a grid of project cards. Each card links to `project.html?slug=<id>`,
which renders that project's full write-up.

All project content lives in one place: `js/data.js`, a plain JS array (`PROJECTS`)
loaded via `<script>` tag. It is intentionally not a separate JSON file fetched with
`fetch()`, because browsers block `fetch()` of local files under the `file://` protocol
(CORS), which would force Chris to run a local web server just to preview changes.
Assigning the data straight into a JS file sidesteps that entirely, and works identically
once hosted on GitHub Pages.

## Adding a new project
1. Look at the project's folder for a README, CLAUDE.md, or `.claude/skills/*-ops`
   file. These usually already describe what the tool does and its known failure modes.
2. Add a new object to the `PROJECTS` array in `js/data.js` with this schema:

   | Field | Purpose |
   |---|---|
   | `slug` | URL-safe id, e.g. `"my-project"`, used in `project.html?slug=my-project` |
   | `name` | Display name |
   | `tagline` | One sentence, shown on the card and detail page |
   | `status` | Short badge text, e.g. `"Active, daily use"`, `"Working"`, `"Deployed"` |
   | `tools` | Array of strings, languages/frameworks/APIs used |
   | `description` | Paragraph: what it does |
   | `workflow` | Paragraph: how it actually works, step by step |
   | `origin` | Paragraph: why/how it came about |
   | `recommendations` | Paragraph: lessons learned, known issues, what's next |

3. No other file needs to change. `index.html` and `project.html` both render off this
   array automatically via `js/app.js`.
4. Open `index.html` directly in a browser and confirm the new card appears and its
   detail page renders correctly.

## Deciding whether a project belongs on the public site
Exclude anything that:
- Contains or implies access to private credentials, personal infrastructure details, or
  home network layout.
- Scrapes, downloads, or archives paid/third-party content in a way that could raise
  ToS or legal concerns if made public.
- Is an empty scaffold or a personal learning exercise rather than a working tool.

When in doubt, describe the underlying *technique* generically rather than naming the
specific target site/service, or just leave it out.

## Deploying
Not yet set up. Planned approach: push this folder to a GitHub repository and enable
GitHub Pages (serving from the repo root). No build step is required, the static files
can be served as-is.
