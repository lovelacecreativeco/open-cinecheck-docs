---
title: "A desktop app, planned"
description: "A plan for a Mac, Windows and Linux app around the same server."
---

Status: a plan, nothing built yet. Written December 9, 2026.

## The short version

- **One app, two ways to run it.** The desktop app is a thin window around the same server the web version runs.
  No screen, plugin or rule is written twice, so every change to the web app is in the next desktop build for free.
- **Electron as the shell**, because the app needs Node and `better-sqlite3` (a native module), and Electron
  brings both on all three systems with one build tool (`electron-builder`) and one updater (`electron-updater`).
- **GitHub Actions builds all three packages** when a version tag is pushed, and publishes them to a GitHub
  Release. The same release feeds Homebrew, winget, Scoop, Flathub and the in-app updater.
- **The desktop shell is about 300 lines** in its own folder (`desktop/`), changed rarely. Day-to-day work never
  touches it, which is what keeps the cost (in people's time and in AI tokens) near zero.

## Why one codebase and not a second app

A desktop app written separately (native Swift, WinUI, GTK, or a second web frontend) would mean every feature
built and tested twice, and the two drifting apart within weeks. Open CineCheck is already a server that draws
plain HTML pages, works without JavaScript and keeps its data in one SQLite file. That is the ideal shape to wrap:

| Piece | Web / Docker | Desktop |
|---|---|---|
| Pages, plugins, rules, PDFs | `build/` from `npm run build` | the same `build/` folder, copied in |
| Server | `node build` in Docker | the same server, started by the shell on `127.0.0.1` |
| Database | SQLite in a volume, or Postgres | SQLite in the user's app-data folder (Postgres still possible) |
| Settings | environment, `.env` | chosen by the shell (see below), plus Settings in the app |
| Updates | pull a new image | the in-app updater, or the package manager |

## What the shell does

`desktop/main.ts`, in order:

1. Pick a free port on `127.0.0.1` and the data folder: `~/Library/Application Support/Open CineCheck` (Mac),
   `%APPDATA%\Open CineCheck` (Windows), `~/.local/share/open-cinecheck` (Linux).
2. Make `SECRET_KEY` once and keep it in the system's keychain (`safeStorage`), never in a plain file.
3. Start the server in-process with `DATABASE_PATH`, `ORIGIN=http://127.0.0.1:<port>`, `PLUGIN_DIR` and
   `BODY_SIZE_LIMIT=25M` set, wait for `/healthz`, then open a window on it.
4. A small menu: **Open in browser**, **Back up now** (the same backup Settings → Backup makes, saved to a folder
   the person picks), **Show data folder**, **Check for updates**, and **Let phones and other computers on this
   network use it**.
5. That last switch is what makes a desktop install useful at a counter: it restarts the server on the computer's
   network address so a phone can scan labels and a second computer can check gear in. Off by default, with a
   plain warning, and the address shown as a QR code to open on a phone.
6. Quit stops the server cleanly (SQLite closed, no half-written file).

Nothing else. No desktop-only screens: anything a person needs is a page in the app, so it exists for everyone.

## Building and releasing

- `npm run desktop` builds the web app, then `electron-builder` for the current system (for trying it locally).
- `.github/workflows/desktop.yml` runs on a `v*` tag, one job per system (`macos-latest`, `windows-latest`,
  `ubuntu-latest`), each building the web app, rebuilding `better-sqlite3` for Electron, packaging, and uploading
  to the GitHub Release for that tag. The same tag also builds and pushes the Docker image to `ghcr.io`, so a
  version number means the same thing everywhere.
- Packages made: Mac `.dmg` and `.zip` (Apple silicon and Intel, or one universal file), Windows `.exe` installer
  (NSIS) and `.msi`, Linux `.AppImage`, `.deb`, `.rpm`.
- One smoke test per package in the workflow: start the packaged app headless, wait for `/healthz`, open the setup
  page, quit. That single test is what catches a broken native module or a missing file, the only things that can
  break in the shell.

The GitHub Actions minutes are free while the repository is public. On a private repository, the Mac jobs cost the
most; the alternative is building on your own Mac with `npm run desktop -- --mac --win --linux` (Windows and Linux
packages can be made from a Mac, except signing for Windows) and uploading the files to the release by hand or with
`gh release upload`.

## Getting it to people

| System | Package manager | What it takes |
|---|---|---|
| Mac | **Homebrew cask** in our own tap: `brew install --cask lovelacecreativeco/tap/open-cinecheck` | a `homebrew-tap` repository with one cask file; the release workflow updates its version and checksum. (The main Homebrew cask list wants a project with some following first; our own tap works from day one.) |
| Windows | **winget**: `winget install OpenCineCheck` | a manifest in Microsoft's `winget-pkgs` repository; `wingetcreate` in the workflow opens the update for each release |
| Windows | **Scoop**: `scoop install open-cinecheck` | a `scoop-bucket` repository with one JSON file, updated by the workflow |
| Windows | Chocolatey | optional; slower review, mostly used by IT departments |
| Linux | **Flathub**: `flatpak install open-cinecheck` | a Flatpak manifest and a Flathub submission; the widest reach across distributions |
| Linux | AppImage, `.deb`, `.rpm` on the release page | nothing more; an apt repository later if asked for |
| Any | Docker (`ghcr.io/lovelacecreativeco/open-cinecheck`) | the server version, for a shared install |

Homebrew's equivalent on Windows is winget (built into Windows 10 and 11) and Scoop; on Linux it is Flathub (and
Snap on Ubuntu).

## Signing (the one real cost)

- **Mac:** without an Apple Developer ID ($99 a year) and notarization, macOS refuses to open the app until the
  person right-clicks and chooses Open. Homebrew casks need it to be pleasant. Worth paying for before announcing.
- **Windows:** unsigned installers show a SmartScreen warning ("Windows protected your PC"). Azure Trusted Signing
  (about $10 a month) is the cheapest signing today; without it, say in the README to choose More info → Run
  anyway.
- **Linux:** no signing needed; Flathub builds from source.

The certificates live as GitHub Actions secrets; nothing is signed on a laptop.

## Keeping the two in step, cheaply

- **The rule:** a feature is a page or a plugin in the app, never in `desktop/`. A pull request that changes
  `desktop/` says why in its description.
- **CI is the parity check:** `npm run ci:local` (or the Tests workflow, started by hand) runs the unit, property
  and browser tests against `build/`. The
  desktop smoke test runs on tags (and on any pull request touching `desktop/` or `package.json`). If the web app
  passes, the desktop app has the same pages.
- **One version number** in `package.json` for both; the desktop app reads it.
- **Database changes stay migrations**, run when the app starts, so a desktop install updates its data the same
  way a server does. A backup is made automatically before a version with new migrations starts the first time.
- **For AI-assisted work** (the token question): put a short section in `CLAUDE.md` saying the desktop shell is
  `desktop/` and that features never go there. Then no session needs to read or reason about the desktop code
  unless the task names it. The shell is small enough to read whole when it does. Expect it to need attention a few
  times a year (an Electron major version, a signing change), each a short session.
- **Updates to Electron itself** come from Dependabot or Renovate as pull requests; the smoke test says if they
  are safe.

## Later, if size matters

An Electron app is about 100 to 150 MB to download. Two ways to make it smaller later, neither needed to start:

- **Tauri** (a Rust shell using the system's own web view, about 10 MB) with the Node server as a sidecar. It needs
  a Node runtime and a `better-sqlite3` build per system shipped beside it, so more packaging work.
- **Node's built-in SQLite** (`node:sqlite`, stable in newer Node versions) in place of `better-sqlite3` would remove
  the only native module. Then the server can be one file (a Node single executable) and any shell gets simpler.
  Worth doing when `node:sqlite` is marked stable in the Node version the app targets; it is a change to
  `src/lib/server/db.ts` only, covered by the existing database tests.

## Steps, in order

1. `desktop/` with the shell, `npm run desktop`, tried on a Mac. About a day.
2. The release workflow for all three systems, with the smoke test and the Docker image. About a day.
3. Apple Developer ID and notarization; Windows signing, or the README note. Half a day once the accounts exist.
4. The Homebrew tap and the Scoop bucket, updated by the workflow. Half a day.
5. winget and Flathub submissions. Half a day each, plus their review time.
6. The network switch with the QR code, and the automatic backup before migrations. About a day.

About a week of work in all, most of it one-time setup.
