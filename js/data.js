// Project data for the portfolio site.
// To add a new project, append an object to this array. See workflows/build_portfolio_site.md
// for the field schema and process.

const PROJECTS = [
  {
    slug: "dreamtracker",
    name: "DreamTracker",
    tagline: "Records a dream on my phone, wakes up to a clean transcript.",
    status: "Active, daily use",
    tools: ["Python", "Playwright", "Watchdog", "TurboScribe.ai", "Telegram Bot API"],
    description:
      "I record my dreams as voice memos the second I wake up, because if I wait even five minutes half of it's gone. " +
      "Typing them up afterwards used to kill the whole point. DreamTracker watches a folder for new .m4a files and takes " +
      "it from there: it drives an actual browser session with Playwright, logs into TurboScribe using saved cookies, " +
      "uploads the recording, waits for the transcription to finish, downloads it as text, and strips out the watermark " +
      "line TurboScribe adds. I get a Telegram message at each step (uploading, transcribing, done) so I'm not sat there " +
      "refreshing a tab.",
    workflow:
      "A watchdog process sits on the recordings folder. When a new file shows up, it opens a real Chromium session, " +
      "uploads to TurboScribe, and polls the results table for a small success icon. There are two nearly identical " +
      "'transcribe' buttons on the page and only one of them is the right one, which took some poking around in dev tools " +
      "to nail down. Once it's done, it opens the three-dot menu, downloads the txt file, cleans it up, and saves it with " +
      "a timestamp.",
    origin:
      "TurboScribe doesn't give free-tier users an API, so the only option was to automate the actual website the way a " +
      "person would.",
    recommendations:
      "The weak point is TurboScribe itself. Their selectors have already drifted once and they'll drift again, and the " +
      "login cookies expire periodically so I have to re-export them from Chrome. Free plan also caps me at 3 " +
      "transcriptions a day and 30 minutes each, which is usually enough but not always. Next thing I want to do is move " +
      "this off my Windows machine, which has to stay on, onto a small always-on Ubuntu box so it just runs in the " +
      "background."
  },
  {
    slug: "sleep-dashboard",
    name: "Sleep Dashboard",
    tagline: "My own Fitbit sleep dashboard, running on a box at home.",
    status: "Deployed, running at home",
    tools: ["Python", "FastAPI", "React", "Vite", "SQLite", "Fitbit API (OAuth)", "systemd"],
    description:
      "Pulls sleep data from the Fitbit API and shows it on a dashboard I can pull up from any device on my home network. " +
      "FastAPI on the backend handles Fitbit's OAuth flow, including refreshing the token before it expires, and caches " +
      "everything in SQLite. React and Vite on the frontend render it.",
    workflow:
      "The backend authenticates against Fitbit's OAuth flow and pulls sleep data on a schedule, caching it locally so the " +
      "dashboard loads fast and I'm not hammering Fitbit's rate limits. React talks to the FastAPI backend and renders the " +
      "charts. It runs as a systemd service on a mini PC at home, so it's always available.",
    origin:
      "This was the first project I built with a real backend, frontend, and deployment, rather than just a script I ran " +
      "by hand. Most of what came after followed roughly the same shape.",
    recommendations:
      "The frontend could use a design pass now that I've picked up more since building it. It works fine, it's just not " +
      "pretty yet."
  },
  {
    slug: "job-listing-scraper",
    name: "Job Listing Scraper",
    tagline: "Pulls remote job listings into a spreadsheet so I can actually compare them.",
    status: "Working, CLI tool",
    tools: ["Python", "Firecrawl API", "Excel export (openpyxl/pandas)"],
    description:
      "A small script that scrapes remote job listings from dailyremote.com and drops them into an Excel file. Instead of " +
      "scraping the raw HTML myself I used the Firecrawl API to do the fetching and extraction, since job sites tend to " +
      "change their markup without any warning.",
    workflow:
      "Firecrawl handles fetching and parsing the page, so I get structured data back rather than raw HTML I'd have to " +
      "pick apart by hand. The script cleans that up and writes it into an Excel sheet I can sort and filter.",
    origin:
      "Wanted to try a scraping API instead of driving a browser directly, mostly to see whether it held up better " +
      "against a site that changes often.",
    recommendations:
      "Still hits rate limits on Firecrawl's side occasionally, and some listings come through with a blank company name " +
      "that needs handling instead of letting the run crash. Nothing major, just things to keep an eye on."
  },
  {
    slug: "recipe-ingredients-app",
    name: "Recipe Ingredients App",
    tagline: "Share a recipe video from YouTube, get back a clean ingredients list.",
    status: "Backend done, Android app needs its Gradle setup finished",
    tools: ["Python", "FastAPI", "youtube-transcript-api", "Anthropic API (Claude, tool-use)", "Kotlin", "Jetpack Compose", "OkHttp"],
    description:
      "I got tired of pausing and rewinding recipe videos to catch every ingredient, so I built a way around it: share a " +
      "YouTube link from my phone, and a backend pulls the video's captions, sends them to Claude with a forced tool call " +
      "so I get clean structured JSON back instead of text I'd have to parse myself, and a native Android app I wrote in " +
      "Kotlin shows the ingredients list.",
    workflow:
      "Android's share sheet lets me send a YouTube link straight into the app. The backend grabs the auto-generated " +
      "captions with youtube-transcript-api, passes them to Claude, and forces a tool-use call so the response comes back " +
      "as structured JSON every time instead of free text I'd have to guess at parsing.",
    origin:
      "This one's a bit different from the others: it's not really \"AI helped me build a feature,\" it's \"I built a " +
      "feature that uses AI directly.\" The Claude API is doing real work in the finished app, not just helping write the " +
      "code.",
    recommendations:
      "Videos with no captions, or captions in another language, get handled on a best-effort basis rather than failing " +
      "outright. The Android app's source is finished but I still need to open it in Android Studio to generate the " +
      "Gradle wrapper before it'll actually build."
  },
  {
    slug: "prolific-monitor",
    name: "Prolific Monitor",
    tagline: "Tells me the second a good-paying study goes up on Prolific.",
    status: "Deployed, running at home",
    tools: ["Python", "Playwright", "Telegram Bot API", "systemd"],
    description:
      "Prolific studies that pay well get claimed within seconds of going live, so refreshing the page myself never " +
      "worked. This watches for new studies that clear a minimum hourly rate and a minimum total reward, and pings me on " +
      "Telegram the moment one shows up.",
    workflow:
      "Instead of polling Prolific's site myself and adding extra load, I use Playwright to read the network traffic " +
      "Prolific's own page is already generating while it polls for new studies. So I'm not making any extra requests, " +
      "just watching what's already happening and filtering it against my reward criteria.",
    origin:
      "Came out of missing a few studies I actually wanted by seconds.",
    recommendations:
      "The trick of reading a site's own polling traffic instead of scraping the rendered page is one I'd like to reuse " +
      "elsewhere. It's lighter weight and less likely to break when the page's HTML changes."
  },
  {
    slug: "youtube-analysis",
    name: "YouTube Analysis",
    tagline: "A report on the AI YouTube niche that lands in my inbox every Monday.",
    status: "Deployed, polished output",
    tools: ["YouTube Data API v3", "Google Trends", "Anthropic API (Claude)", "Python (custom PDF/chart generation)", "Gmail API", "Modal"],
    description:
      "Every Monday I get a PDF report on what's happening in the AI and automation YouTube niche: trending videos and " +
      "channel patterns pulled from the YouTube API and Google Trends, then analyzed by Claude. The report itself is " +
      "properly designed rather than a data dump, using its own font set and layout that I built out.",
    workflow:
      "Data comes in from the YouTube API and Google Trends, Claude analyzes the patterns, and a chart and PDF generator " +
      "I wrote turns that into a multi-page report using a small design system I called Signal Cartography. Gmail's API " +
      "sends it out. The whole thing runs on Modal on a schedule, so it isn't tied to a machine at home staying switched " +
      "on.",
    origin:
      "Wanted a weekly pulse on a niche that moves fast, without manually digging through trending videos every week.",
    recommendations:
      "This is the one I'd actually screenshot for a portfolio, since the output itself looks good and not just the code " +
      "behind it."
  },
  {
    slug: "meal-planner-bot",
    name: "Meal Planner Bot",
    tagline: "A family Telegram bot for who's cooking and who's actually home for dinner.",
    status: "Deployed, running at home",
    tools: ["Python", "python-telegram-bot v22", "SQLite", "APScheduler-style jobs"],
    description:
      "My household plans meals through a Telegram bot now instead of a messy group chat. /cook claims a day and picks a " +
      "cuisine, /week shows the schedule, /dinner marks whether someone's in or out, /attendance gives a headcount for " +
      "the week.",
    workflow:
      "Commands run through python-telegram-bot's ConversationHandler so it can take free text like naming a cuisine, " +
      "with everything stored in SQLite. There are timezone-aware scheduled jobs for London time for anything recurring. " +
      "It runs as a systemd service.",
    origin:
      "Wanted something as easy as texting but with actual structure behind it.",
    recommendations:
      "Ran into a genuinely confusing bug here: Telegram groups have a 'privacy mode' setting that silently drops " +
      "free-text replies before they ever reach the bot, unless you turn it off, and from the outside it just looks like " +
      "the bot is broken. Took digging through server logs and the database to rule out my own code before I found the " +
      "real cause. Good reminder that not every bug is where you first assume."
  },
  {
    slug: "tailscale-troubleshoot",
    name: "Tailscale Troubleshoot",
    tagline: "Fixes the same Tailscale access problem so I don't have to re-diagnose it every time.",
    status: "Working, runbook-style tooling",
    tools: ["Python", "Tailscale CLI", "UFW", "Docker", "SSH"],
    description:
      "One specific thing keeps breaking on my home server: remote access over Tailscale to a Docker container I use for " +
      "IPTV management. Usually it's a UFW firewall rule on the tailscale0 interface, or Docker's port binding. Rather " +
      "than figuring it out from scratch each time, I wrote scripts that diagnose and fix it.",
    workflow:
      "A read-only script checks the current state first, before touching anything. Then there are targeted fix scripts " +
      "for each known cause (UFW rules, Docker's port binding, Tailscale auth), plus a verification script to confirm it " +
      "actually worked.",
    origin:
      "This kept happening on my self-hosted setup and I got tired of re-learning the cause every time.",
    recommendations:
      "Diagnosing read-only before changing anything is a habit I want to carry into other infrastructure scripts. It's " +
      "saved me from making a broken thing worse more than once."
  },
  {
    slug: "iptv-reddit-scraper",
    name: "IPTV Reddit Playlist Scraper",
    tagline: "Finds IPTV playlist links people post on Reddit before they disappear.",
    status: "Working",
    tools: ["Python", "Selenium", "Flask", "SQLite"],
    description:
      "IPTV playlist links get posted on Reddit and then buried or deleted fairly quickly. This scrapes Reddit for them " +
      "with Selenium, stores whatever it finds in SQLite, and gives me a small Flask page to browse everything or " +
      "trigger a fresh scrape.",
    workflow:
      "Selenium drives a browser to search Reddit posts and comments for playlist links and saves hits to SQLite. Flask " +
      "serves a simple page to browse what's stored and kick off a new scrape in the background.",
    origin:
      "Built this to keep track of links that move around and vanish quickly.",
    recommendations:
      "The two things that break it are Reddit changing its page structure and ChromeDriver falling out of sync with my " +
      "Chrome version. Both are documented now so I'm not starting from zero next time."
  },
  {
    slug: "transactions-tracker",
    name: "Transactions Tracker",
    tagline: "Expense tracking that lives entirely inside a Telegram chat.",
    status: "Active, daily use",
    tools: ["Python", "python-telegram-bot", "SQLite", "pandas", "python-dotenv"],
    description:
      "I log expenses by messaging a Telegram bot instead of opening a separate budgeting app. It writes everything to " +
      "SQLite, and I can ask it for spending summaries, which it puts together with pandas.",
    workflow:
      "Bot commands log an expense straight to SQLite. When I want a summary, pandas handles the aggregation and hands " +
      "back a report.",
    origin:
      "Wanted expense tracking to be as low-effort as sending a text.",
    recommendations:
      "Two things to remember if I touch this again: Telegram only allows one active poller per bot token, so running " +
      "two copies at once causes conflicts, and there's no migration setup, so the SQLite schema and the pandas code have " +
      "to be kept in sync by hand."
  },
  {
    slug: "voice-to-text",
    name: "Voice to Text",
    tagline: "Hold a key, talk, let go, and it's typed out wherever my cursor is.",
    status: "Working, one script",
    tools: ["Python", "sounddevice", "faster-whisper", "pynput"],
    description:
      "The fully offline version of what DreamTracker does. Hold F2, sounddevice records audio, let go and a local " +
      "faster-whisper model transcribes it, and pynput types the result out wherever my cursor happens to be. No upload, " +
      "no cloud service, nothing leaves my machine.",
    workflow:
      "One script, about 50 lines, listens for F2 being held down, records while it's held, runs the recording through a " +
      "small local Whisper model on release, and simulates typing the result into whatever's focused.",
    origin:
      "Wanted the opposite tradeoff to DreamTracker: instant and private instead of higher accuracy through a cloud " +
      "service.",
    recommendations:
      "Worth putting next to DreamTracker on the site, since they're solving the same problem two different ways, and " +
      "the contrast says more than either one on its own."
  }
];
