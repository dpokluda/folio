# Folio

**A lightweight, themeable Markdown editor & viewer with a Typora-like look, edit the
source, preview it rendered, swap CSS themes (Typora-theme compatible).**

Folio renders your Markdown into a paged, themed "sheet" (just like Typora), lets you flip
into a themed source-code editor, and switches the whole look, preview *and* editor, by
swapping a single CSS theme file.

![Folio rendering the Markdown formatting tour with the Fluent theme](docs/folio.png)

---

## Why Folio?

I own a valid Typora license, but it's limited to 3 machines and I use many more, work and
home desktops, several laptops, and cloud/remote boxes. Folio lets me **view and lightly
edit** my Markdown with the same familiar, paged, themeable look on all those extra
machines. It's meant to **complement Typora, not replace it**: same theming conventions, so
the CSS themes I already use "just work."

## Non-affiliation disclaimer

> Folio is **not affiliated with, endorsed by, or sponsored by the Typora team**. "Typora"
> is a trademark of its respective owner and is referenced here solely to describe theme
> compatibility.

---

## Download

After an update reaches `main`, the packaging workflow publishes **GitHub Actions artifacts**, not GitHub Releases.
Once a run succeeds, sign in to GitHub, open this repository's **Actions > Package Folio**, select that run, and find its artifacts.
Each successful run lists twelve individual downloads: an archive and an installer/distribution package for each OS and architecture.
Artifact names match the package filenames, such as `Folio-1.3.0-windows-x64-setup.exe` or `Folio-1.3.0-macos-arm64.dmg`.
Download the matching file directly; the workflow does not add an outer transport ZIP.

Filenames identify the source product version, OS, architecture, and package type.
The source commit, run, attempt, and artifact IDs remain available in the run metadata and job summaries, not the filenames.
Use Intel/x64 or Apple Silicon/arm64 on macOS and the matching processor on Windows/Linux.
The workflow reads the product version and consumer guide from source; it does not set either.
Artifacts require the applicable repository access and expire according to repository retention policy, so they are not permanent anonymous release links.
Earlier runs retain their original two-file bundles and names.
Start with the short [User Guide](docs/user/README.md), also available offline through **Help > User Guide** after installation.

---

## Features

- **Rendered preview** of GitHub-flavored Markdown injected into Typora's `#write`
  container, so Typora themes style it as a page/sheet.
- **Themed source-code editor** (CodeMirror 6) under `#typora-source`, so a selected theme
  styles the editor too, including the grey-bar-free source-mode background.
- **Typora-compatible theming** on three independent axes, **Style** (Fluent, GitHub,
  Microsoft Word), **Appearance** (Light, Dark, System) and **Page width** (Dynamic, A4, US Letter),
  chosen from the **Themes** menu and remembered between launches.
- **Live features** via [markdown-it](https://github.com/markdown-it/markdown-it): tables,
  strikethrough, task lists, footnotes, autolinking, typographic replacements, and emoji.
  Task-list checkboxes are vertically centered beside the first text line, including in PDF exports.
- **Syntax highlighting** of fenced code blocks with
  [highlight.js](https://highlightjs.org/). Each fence carries a **copy button** in its
  top-right corner, revealed on hover (or keyboard focus), that puts the block on the
  clipboard. It is excluded from PDF exports.
- **Math typesetting** with [KaTeX](https://katex.org/): inline `$…$` and display `$$…$$`
  TeX formulas, rendered in the preview and included in PDF exports.
- **Diagrams** with [Mermaid](https://mermaid.js.org/): a ` ```mermaid ` fenced block is
  drawn as a flowchart, sequence, class, state, ER, Gantt, or pie diagram in the preview
  and in PDF exports. Diagram colours follow the current Light/Dark appearance, and a
  diagram that fails to parse falls back to its source plus the parser's message.
- **Document outline** sidebar generated from headings.
- **Folder mode / file explorer**, `File > Open Folder…` shows a browsable tree of the
  Markdown files in a directory. Click a file to render it; click a link between documents
  to follow it in place (a folder link opens the folder's `_index.md`). The explorer stays
  in sync with whatever's rendered, and unsaved changes are guarded before navigating.
- **Back / forward navigation**, `Go > Back` (`Alt+Left`, or `Cmd+[` on macOS) and
  `Go > Forward` (`Alt+Right`, or `Cmd+]`) walk your document history like a browser after
  following links between files.
- **Status bar** (Typora-style) with mode-toggle buttons (Files, Outline, Source/Exit Source)
  and live document stats: word, character and line counts plus an estimated reading time.
- **File handling**: Open, Open Folder, Open Recent, Save, Save As, and **Export to PDF**.
  PDF export uses a document-only page with selectable text, full pagination, theme styling, math, diagrams, and images, without app controls.
  **File > Print…** (`Ctrl/Cmd+P`) opens the system print dialog for the current view:
  the rendered document in preview mode, or the complete literal Markdown in source mode.
  **Export to PDF** always exports rendered content, even from source mode.
  Output uses A4, or US Letter when selected under Themes; Dynamic defaults to A4.
  Pages have 1 in (2.54 cm) margins and a centered "Page N of M" footer.
  Printing and exporting preserve unsaved edits, editor mode, and display zoom; display zoom does not change output scale.
- **Unsaved-changes tracking** with a title-bar indicator and a save prompt on open/close.
- **Multiple documents at once**: `File > New Window` (`Ctrl/Cmd+Shift+N`) opens another
  window with its own document, folder, history and unsaved state. Passing a path to the
  `folio` command (or opening a second file from the desktop) while Folio is already running
  also opens a new window. New windows cascade so they don't hide the one behind them. The
  **Window** menu lists every open window by document title and switches between them.
- **Zoom** in/out/reset, and **cross-platform** (macOS, Linux, Windows).

## How it works, the theming contract

Folio deliberately mirrors Typora's DOM so existing themes render faithfully:

- Rendered Markdown is injected inside an element with **`id="write"`** (themes style
  `#write` as the page).
- The source editor lives under **`#typora-source`** using CodeMirror 6, with a legacy
  `.CodeMirror` compatibility class so `#typora-source .CodeMirror*` theme rules apply.
- The body gets the class **`typora-sourceview-on`** in source mode (themes key the white
  source-mode background off this).
- Themes are composed from a small stack of stylesheets (base foundation → style overlay →
  page-width overlay) swapped via `<link href>`; `@import` chains, `@font-face`, and
  window-width `@media` breakpoints all work because the renderer is Chromium. **Dark mode**
  is applied by flipping Chromium's `prefers-color-scheme` (through Electron's `nativeTheme`),
  which activates the dark palettes the theme stylesheets carry.

---

## How to build & run

**Prerequisites:** [Node.js 24 LTS](https://nodejs.org/) is recommended.
The locked Electron toolchain requires Node 22.12.0 or newer.
Very new, non-LTS Node releases (26+) can trip up Electron's installer, see
[If Electron fails to install correctly](#if-electron-fails-to-install-correctly) below.

```sh
# 1. Install dependencies
npm install

# 2. Run the app (builds the renderer bundle, then launches Electron)
npm start
```

`npm start` bundles the renderer with [esbuild](https://esbuild.github.io/) and launches
Electron. On first launch it opens a bundled `samples/welcome.md` demo document.

Before running a changed checkout, save your work and quit any installed or older running Folio instance.
Development and installed copies share the single-instance lock.
If an older copy is still running, `npm start` hands control to it instead of loading the updated source.
Use **File > Quit**, then run `npm start` again and check **Help > About Folio** for the checkout's version.

Run `node --test tests/task-list-layout.test.js` to check task-list alignment in a hidden Electron window.
Run `node --test tests/printing.test.js` to check document-only pagination, rendered/source printing, and preservation of editor state.
This requires a graphical session, or Xvfb on Linux.
On macOS, run `node --test tests/finder-service.test.js` to validate the generated Finder service workflow and its launch script.

#### If Electron fails to install correctly

On some **bleeding-edge Node.js releases** (e.g. Node 26+), Electron's own
`postinstall` step silently fails to unpack its runtime, the per-platform binary
downloads and is cached, but the bundled `extract-zip` extractor no-ops, leaving
`node_modules/electron` with no `path.txt` and an empty `dist/`. Running the app
then throws:

```
Error: Electron failed to install correctly, please delete node_modules/electron
and try installing again
```

Folio self-heals this automatically. A small helper, `scripts/ensure-electron.js`,
runs on `postinstall` and again before `npm start` / `npm run dist*`. If Electron's
binary is missing it locates the cached download (fetching it via Electron's own
installer if needed) and extracts it with the platform's **native** unzip tool
(`ditto` on macOS, `unzip` on Linux, `Expand-Archive` on Windows), then writes
`path.txt`. When Electron is already installed correctly it's a no-op, so it's safe
on every platform. You can also run it directly:

```sh
npm run ensure:electron
```

> Prefer **Node 24 LTS**, where Electron's normal installer works and the helper
> simply does nothing when the runtime is already installed correctly.

### Packaging

Folio packages with [electron-builder](https://www.electron.build/):

```sh
npm run dist          # package for the current platform
npm run dist:win      # Windows (ZIP + Inno Setup installer)
npm run dist:mac      # macOS (DMG + tar.gz)
npm run dist:linux    # Linux (AppImage + tar.gz + deb)
```

Build artifacts are written to `release/`.

`npm run dist` and the host-specific variant are equivalent.
Use the native host and an explicit `--x64` or `--arm64` flag for a distribution build.
Windows full packaging also requires Inno Setup **6.7.3**.
PowerShell 7 is needed for Windows package verification, CI provisioning, and the optional one-shot script.
Install the compiler from its official release and set `ISCC_PATH` to its `ISCC.exe` if it is not found in a normal installation location.
Local packaging never downloads or installs the compiler automatically; cross-host Inno compilation is not configured.
Compiler validation uses a no-output compilation and checks the engine's reported version, not the launcher's PE file version, which can be `0.0.0.0`.

```sh
npm run dist:mac -- --arm64 --publish never
npm run dist:linux -- AppImage tar.gz --x64 --publish never
npm run dist -- --dir --publish never   # unpacked-only; no Inno compiler needed
node --test tests/packaging.test.js
node scripts/package-metadata.js       # validates source version, lock and guide
```

The product version comes from `package.json`; it is not selected by a workflow or incremented for every packaging invocation.
Each project change set increments it once after the user selects Major (breaking change), Minor (non-breaking feature), or Build/patch (bug fix without a new feature).
An explicitly requested target version already supplies that decision.
See [.github/copilot-instructions.md](.github/copilot-instructions.md) for the project versioning instructions.
Use `npm version 1.3.0 --no-git-tag-version --ignore-scripts` to set it and synchronize both product-version fields in `package-lock.json` without creating a commit or tag.
Names include product version, operating system, and architecture, for example `Folio-1.3.0-macos-arm64.tar.gz`.
Windows ZIPs contain the whole Electron application; keep their companion files together.
macOS archives contain the complete `.app`, and Linux archives contain the `folio` executable and its companion files.
The source consumer guide is copied as ordinary `README.md` resources, together with `LICENSE`, and remains accessible through Help after installation.
Archives also expose `README.md` beside the application so it can be read before launching Folio.
On Windows/Linux it is beside the executable; the Windows installer includes that copy too.
On macOS it is beside `Folio.app` in the tar.gz, while the DMG keeps only the app and Applications shortcut.
The macOS archive hook in `scripts/add-mac-archive-readme.js` adds this copy without changing the signed app bundle.
This packaging change does not alter startup behavior or add an automatic guide-opening step.
Word-style personal TTF fonts are excluded from both the ASAR and external theme copies.

The Windows installer uses the finished electron-builder payload, registers the existing `Folio.Markdown` handler and document icon per user, and does not change PATH or force the user's default app.
If an earlier NSIS installation exists, close Folio and remove that installation in Windows Settings before running the new setup.
Settings and documents are retained.
The macOS builds use ad-hoc integrity signing without Developer ID or notarization; first-launch approval is still needed for downloaded copies.

To inspect the actual produced package pair on its native host:

```sh
node scripts/verify-packages.js --platform macos --arch arm64 --directory release
# Linux qualification additionally requires Docker:
node scripts/verify-packages.js --platform linux --arch x64 --directory release --fedora 44
```

Windows verification performs a temporary silent install/uninstall and refuses an existing Folio installation, handler, or shortcut.
Use a clean disposable account for that check, not your normal installed Folio environment.
The verifier checks native headers, runtime/product versions, archive contents, guide/license bytes, themes and offline assets before staging only the two accepted files.
Fedora containers test extracted runtime loading, not GUI or FUSE mounting.
See the [feature validation guide](specs/012-automate-platform-packaging/quickstart.md) for the separate native desktop acceptance matrix.

#### One-shot rebuild

`scripts/build.ps1` chains the steps of a full rebuild in the right order. It
needs PowerShell 7+ (`pwsh`), which runs on Windows, macOS and Linux:

```sh
pwsh scripts/build.ps1                   # npm run icons, then npm run dist
pwsh scripts/build.ps1 -Clean            # wipe release/ first
pwsh scripts/build.ps1 -Install          # npm install first (after dep changes)
pwsh scripts/build.ps1 -SkipIcons        # skip icon regeneration
pwsh scripts/build.ps1 -Platform linux   # cross-target
pwsh scripts/build.ps1 -?                # full help
```

It's pure orchestration — the npm scripts stay the source of truth and remain
usable on their own. Note that `-Clean` removes the whole `release/` directory,
whereas `npm run dist` only clears `release/*-unpacked` and leaves older
installers in place.

#### Linux packaging prerequisites

On Linux, packaging the `.deb` and running the resulting `.AppImage` need a few
system libraries that aren't always installed by default:

- **`libcrypt.so.1`**, electron-builder's bundled [`fpm`](https://fpm.readthedocs.io/)
  tool (used to build the `.deb`) links against the legacy `libcrypt.so.1`.
  Without it, `npm run dist` fails with
  *`ruby: error while loading shared libraries: libcrypt.so.1`*.
- **`libfuse.so.2`**, AppImages need FUSE 2 to self-mount and run. Without it,
  running the built AppImage prints *`AppImages require FUSE to run`*.

Install them with your distribution's package manager:

```sh
# Fedora / RHEL
sudo dnf install libxcrypt-compat fuse fuse-libs

# Debian / Ubuntu
sudo apt install libxcrypt1 libfuse2
```

If you only want the `.AppImage` and not the `.deb`, you can skip the build with
`electron-builder --linux AppImage` (which needs neither of the above to build,
only `libfuse.so.2` to *run* the result).


#### App & document icons

`build/icons/` holds two editable SVG sources:

- **`icon.svg`** — the app icon (a light rounded tile with a stylized **F** and a
  teal editor caret). Used for the executable, taskbar, and app bundle.
- **`document.svg`** — the *Markdown document* icon (a sheet of paper with a
  folded upper-right corner and the Folio glyph inside). Used for `.md` files in
  Explorer/Finder once Folio is registered as their handler, so associating
  Markdown with Folio doesn't turn every `.md` file into an app-tile icon.

The packaged `.ico` (Windows), `.icns` (macOS), and `.png` (Linux) files are
generated from both SVGs with:

```sh
npm run icons
```

(Requires the dev-only `sharp` and `png2icons` packages, installed by
`npm install`.) The generated files are committed, so this only needs re-running
when an SVG changes.

#### Markdown file associations

The Inno Setup Windows installer registers a `Folio.Markdown` file type for `.md`,
`.markdown`, `.mdown`, `.mkd`, and `.mkdn` (see `build.win.fileAssociations` in
`package.json`, implemented in `build/windows/folio.iss`). That file type carries the ordinary installed `resources/document.ico` as its `DefaultIcon`, so
Markdown files get the document icon — not Folio's app icon — and Explorer shows
them as *Markdown Document* when Folio is the selected handler.
Installation offers Folio as a handler without overriding an existing default application.

If you previously pointed `.md` at Folio yourself via **Open with → Always use
this app**, Windows stored a per-user override that still resolves to the raw
executable icon. Re-run **Open with → Choose another app → Folio → Always** once
after installing a build that has the association baked in; Windows then picks
the registered `Folio.Markdown` type and the document icon appears.

On macOS the same artwork ships as `document.icns` and is referenced from the
`Markdown Document` entry in `CFBundleDocumentTypes`.

#### Windows packaging note

Older electron-builder releases could fail on Windows with *"Cannot create
symbolic link : A required privilege is not held by the client"* while
extracting the `winCodeSign` bundle, which contains macOS symlinks. Folio used
to pre-extract that bundle via a `prepare:wincodesign` step.

That workaround is gone. electron-builder 26 tolerates the symlink failure while
unpacking, downloads its own 7-Zip binary on demand, and only fetches the
`winCodeSign` bundle when signing is actually configured — so an unsigned
Windows build needs neither Administrator rights nor Developer Mode.

#### Windows "Unable to commit changes" (rcedit) note

On Windows, electron-builder stamps version info and the icon into the freshly
built `Folio.exe` with `rcedit`. That step can fail with:

```
⨯ cannot execute  cause=exit status 1
  errorOut=Fatal error: Unable to commit changes  (rcedit-x64.exe …)
```

This is a **file lock**, not a Folio bug, usually antivirus (Windows Defender)
scanning the ~180 MB executable the instant it's written, or a previously
packaged **Folio still running** and holding `release\win-unpacked\Folio.exe`
open. Folio mitigates it automatically:

- `npm run dist` first runs `scripts/clean-release.js`, which deletes the stale
  `*-unpacked` output. If it can't (because a packaged Folio is open) it stops
  with a clear message instead of the cryptic rcedit error, just close Folio
  and re-run.
- Packaging then runs through `scripts/run-electron-builder.js`, which retries
  automatically when it detects the transient rcedit lock (and fails fast on any
  other error).

If it still fails after the retries, close any running Folio and/or add the
project's `release\` folder to your antivirus exclusions, then run the command
again.

---

## How to use

The short [consumer User Guide](docs/user/README.md) comes with installed Folio as `README.md`.
Choose **Help > User Guide** to read it offline.
It opens as an untitled document, so editing it and choosing Save never overwrites the shipped guide.

- **Open a file**, `File > Open…` (`Ctrl/Cmd+O`). Recently opened files appear under
  `File > Open Recent`.
- **Open from the command line**, launch Folio with a file *or folder* path. A file opens as
  a document; a folder opens in file-explorer mode, exactly like `File > Open Folder…`:

  ```sh
  # from a dev checkout
  npm start -- path/to/notes.md
  npm start -- path/to/notes-folder

  # or a packaged build
  Folio path/to/notes.md
  Folio path/to/notes-folder
  ```

  Relative paths are resolved against the directory you ran the command from. If Folio is
  already running, the path opens in a **new window** rather than taking over the current
  one. You can also drop a file onto the app (or `Folio.exe`), or double-click a file
  associated with Folio. When launched with no path, Folio shows the welcome document.

  **The `folio` command on macOS**, a packaged macOS build installs as
  `/Applications/Folio.app`, and a `.app` bundle is a folder rather than a plain
  executable, so it isn't on your `PATH` by default. To get a `folio` command in your
  terminal, use `File > Install 'folio' Command in PATH…`. This writes a small wrapper to
  `/usr/local/bin/folio`, after which you can run:

  ```sh
  folio path/to/notes.md
  folio path/to/notes-folder
  ```

  You may need to open a new terminal (and have `/usr/local/bin` on your `PATH`). If the
  menu command reports it needs elevated permissions, it shows a copy-paste one-liner you
  can run yourself:

  ```sh
  sudo mkdir -p /usr/local/bin && printf '#!/bin/sh\nnohup "/Applications/Folio.app/Contents/MacOS/Folio" "$@" >/dev/null 2>&1 &\n' | sudo tee /usr/local/bin/folio >/dev/null && sudo chmod 0755 /usr/local/bin/folio
  ```

  The wrapper runs the binary inside the bundle directly rather than going through
  `open -a`. That matters: `open` routes arguments through LaunchServices, which delivers
  them as file-open events (never folders) and drops them entirely when the app is already
  running. Executing the binary keeps the argument on `process.argv`, so files and folders
  work the same way whether or not Folio is running.

  With no setup at all, `open -a Folio path/to/notes.md` also launches an installed Folio
  and opens the file — but only for files, and only reliably when Folio isn't already
  running.

  **Open in Folio from Finder**, `File > Install 'Open in Folio' Finder Service…` adds an
  item to the Services menu that Finder shows when you right-click a folder. Electron can't
  receive native macOS Services requests, so instead of declaring the service in Folio's
  own `Info.plist`, Folio writes an Automator workflow to
  `~/Library/Services/Open in Folio.workflow` (generated by `src/finder-service.js`). Its
  shell script runs the bundle binary once per selected folder, the same way the `folio`
  wrapper does, so the folder opens in file-explorer mode whether or not Folio is running.
  Reinstall it after moving the app; delete the workflow to remove it.

  **The `folio` command on Windows**, the installer deliberately does **not** modify your
  `PATH`, so a fresh install isn't reachable from a terminal. Use
  `File > Install 'folio' Command in PATH…` to set it up. This writes a small `folio.cmd`
  launcher into `%LOCALAPPDATA%\Microsoft\WindowsApps`, a folder Windows already keeps on
  your user `PATH`, after which you can run:

  ```powershell
  folio path\to\notes.md
  folio path\to\notes-folder
  ```

  No administrator rights, no `PATH` editing and no sign-out are needed — just open a new
  terminal, since an already-running one won't pick the command up. It works from
  PowerShell and `cmd` alike. The launcher uses `start` so it hands off to the GUI and
  returns to your prompt immediately instead of blocking the terminal.

  On the rare setup where `WindowsApps` isn't on `PATH`, Folio writes the launcher to
  `%LOCALAPPDATA%\Folio\bin` instead and tells you to add that one folder to your `PATH`.
  To uninstall the command, just delete `folio.cmd`.

  **The `folio` command on Linux**, a packaged Linux build ships as an AppImage, which is a
  single executable file that isn't on your `PATH` on its own. Launch Folio from the
  AppImage and use `File > Install 'folio' Command in PATH…` to symlink it into
  `~/.local/bin/folio`, after which you can run:

  ```sh
  folio path/to/notes.md
  folio path/to/notes-folder
  ```

  Unlike macOS this needs no `sudo` — `~/.local/bin` is your own directory and is on `PATH`
  by default on most modern distributions. If the menu item is greyed out or missing, Folio
  wasn't launched from an AppImage (the `APPIMAGE` environment variable isn't set): a `.deb`
  install already puts `folio` on your `PATH`, so there's nothing to do. Otherwise you can
  create the symlink yourself:

  ```sh
  mkdir -p ~/.local/bin && ln -sf /path/to/Folio.AppImage ~/.local/bin/folio
  ```

  You may need to open a new terminal (and have `~/.local/bin` on your `PATH`).

  The wrapper works from any shell that has `/usr/local/bin` on its `PATH`, normally both
  `zsh` and `bash`, and `pwsh` too when it's launched from your terminal. If you run
  PowerShell as a *login* shell and `folio` isn't found, `/usr/local/bin` simply isn't on
  its `PATH` (the same one-time setup pwsh needs for Homebrew and other CLI tools). Add this
  line to your PowerShell **profile file** so it runs on every startup, open it with
  `pwsh -c 'code $PROFILE'` (or edit `~/.config/powershell/Microsoft.PowerShell_profile.ps1`)
  and add:

  ```powershell
  $env:PATH += ':/usr/local/bin'
  ```

  Then open a new PowerShell window (or run `. $PROFILE`) and check with `Get-Command folio`.
  Note: typing that line at the `pwsh` prompt only changes the current session and is lost
  when you close it, it has to live in the profile file to persist. This is PowerShell
  syntax for the PowerShell profile; `zsh`/`bash` need nothing extra.
- **Open a folder**, `File > Open Folder…` (`Ctrl/Cmd+Shift+O`) opens a **file explorer**
  down the left side listing the Markdown files in that directory tree. Click a file to render
  it; the explorer highlights whatever's showing. Clicking a link from one document to another
  follows it in place, and a link that points at a folder opens that folder's `_index.md`
  (falling back to `README.md`). If the current document has unsaved edits you're prompted to
  save or discard first. Toggle the explorer with `View > Toggle File Explorer`
  (`Ctrl/Cmd+Alt+E`) or the **Files** button in the status bar; the last opened folder is
  remembered between launches. Close the folder with `File > Close Folder` (`Ctrl/Cmd+Shift+W`),
  which hides the explorer and returns to the Welcome document.
- **Go back / forward**, `Go > Back` (`Alt+Left`, `Cmd+[` on macOS) and `Go > Forward`
  (`Alt+Right`, `Cmd+]`) retrace the documents you've viewed after following links between
  files, like a browser. Unsaved edits are guarded before moving, and the file explorer keeps
  its selection in sync.
- **Toggle source mode**, `View > Toggle Source Code Mode` (`Ctrl/Cmd+/`), or the
  **`</>` Source** button in the status bar. The themed CodeMirror editor appears; toggle
  back (the button reads **Exit Source**) to re-render the preview.
- **Line numbers**, `View > Show Line Numbers` toggles an optional gutter of line numbers in
  the source editor. The choice is remembered between launches (off by default).
- **Format**, the **Format** menu (and keyboard shortcuts) apply Markdown formatting in
  **source mode**. With text selected the marks wrap the selection; with nothing selected
  the marks are inserted with the caret between them. Pressing the same shortcut on already
  formatted text (or a heading of the same level) toggles it back off.
  - **Bold** `Ctrl/Cmd+B` · **Italic** `Ctrl/Cmd+I` · **Underline** `Ctrl/Cmd+U`
    (inserts `<u>…</u>`) · **Strikethrough** `Ctrl/Cmd+Shift+X` · **Inline Code** `Ctrl/Cmd+E`
    · **Code Block** `Ctrl/Cmd+Shift+E` · **Link** `Ctrl/Cmd+K`.
  - **Inline Math** `Ctrl/Cmd+M` (wraps in `$…$`) · **Math Block** `Ctrl/Cmd+Shift+M`
    (wraps in `$$…$$`). Math is rendered with [KaTeX](https://katex.org/) — write TeX between
    `$…$` for inline formulas or `$$…$$` for display equations.
  - **Headings** `Ctrl/Cmd+1` … `Ctrl/Cmd+6` set the current line(s) to that heading level.
- **Switch themes**, the **Themes** menu offers three independent choices: a **Style**
  (Fluent, GitHub, Microsoft Word), an **Appearance** (Light, Dark, System) and a **Page width**
  (Dynamic, A4, US Letter). Both the preview and the source editor restyle instantly; your
  selection is remembered.
- **Outline**, `View > Toggle Outline` (`Ctrl/Cmd+Alt+O`), or the **Outline** button in
  the status bar, shows a headings sidebar.
- **Save**, `Ctrl/Cmd+S` (Save As: `Ctrl/Cmd+Shift+S`). An unsaved document shows a `•` in
  the title bar and prompts before you close or open another file.
- **Copy file path**, `File > Copy File Path` (`Ctrl/Cmd+Shift+C`) copies the open document's
  full path to the clipboard (handy for sharing or pasting into a terminal). A short toast
  confirms the copy.
- **Export to PDF**, `File > Export to PDF…`. The page size follows the active **Page width**
  (A4 vs US Letter).
- **Zoom**, `Ctrl/Cmd +` / `Ctrl/Cmd -` / `Ctrl/Cmd 0`.
- **New Window**, `Ctrl/Cmd+Shift+N` opens a second window so you can view or edit two
  documents side by side. Each window is independent (its own document, folder, navigation
  history and unsaved state); app-wide preferences such as the theme are shared. Folio runs
  as a single process on every platform, so closing the last window quits the app.
- **Switch windows**, the `Window` menu lists all open windows by document title (a mark shows
  the active one); pick one to bring it to the front. `Select Next / Previous Window`
  (`Cmd+\`` / `Cmd+Shift+\`` on macOS, `Ctrl+Tab` / `Ctrl+Shift+Tab` elsewhere) cycles through
  them, and the menu also offers `Minimize` (plus `Zoom` and `Bring All to Front` on macOS).
- **Find**, `Ctrl/Cmd+F` searches the current document: a find bar appears over the rendered
  preview (highlighting every match, with next/previous), and in source mode it opens
  CodeMirror's search panel.
- **Find in Files**, `Ctrl/Cmd+Shift+F` (needs an open folder) searches every Markdown file in
  the folder. A search box appears at the top of the file-explorer pane; results are grouped by
  file, and clicking a match opens that document with the term highlighted. Press `Esc` (or clear
  the box) to dismiss the search and return to the file tree.

---

## Themes

The **Themes** menu is organised as three independent, one-of choices that combine into the
active look:

| Axis           | Options                              | What it controls                                   |
| -------------- | ----------------------------------- | -------------------------------------------------- |
| **Style**      | Fluent · GitHub · Microsoft Word    | Fonts, colours and heading treatment               |
| **Appearance** | Light · Dark · System               | Light or dark palette (whole app, including chrome); System follows the OS |
| **Page width** | Dynamic · A4 · US Letter            | The writing column: window-filling or a fixed sheet |

That's 3 × 2 × 3 = 18 combinations from a handful of small stylesheets, rather than 18
separate theme files. Your selection is remembered between launches.

**How it's composed.** Folio ships a `themes/` folder laid out symmetrically — a shared
`base.css` foundation plus one folder per **Style** family, each holding its family overlay
(if any) and its three **Page-width** overlays. A look is built at runtime by layering these
as `<link class="folio-theme">` elements (later layers win):

```
themes/
  base.css                     shared foundation (also the Fluent palette)
  fluent/  dynamic.css  a4.css  us-letter.css
  github/  github.css  dynamic.css  a4.css  us-letter.css
  word/    word.css    dynamic.css  a4.css  us-letter.css  fonts/
```

| Selection | Layers loaded (in order) |
| --------- | ------------------------ |
| Fluent    | `base.css` → `fluent/<width>.css` |
| GitHub    | `base.css` → `github/github.css` → `github/<width>.css` |
| Word      | `base.css` → `word/word.css` → `word/<width>.css` |

Fluent needs no family overlay because `base.css` already carries the Fluent palette; GitHub
and Word add a thin overlay that overrides the palette and typography.

**Appearance** is not a file swap: Folio flips Chromium's `prefers-color-scheme` via
Electron's `nativeTheme`, so every layer's `@media (prefers-color-scheme: dark)` block (and
Folio's own chrome + syntax colours) switches to its dark palette together. **System** sets
`nativeTheme.themeSource` to `'system'`, so Folio tracks the OS setting live — including
automatic switches such as macOS's *Auto* appearance or a scheduled light/dark change on
Windows (e.g. via PowerToys) — and re-renders Mermaid diagrams when it flips.

### Add your own Typora themes

Folio honors the Typora DOM contract (`#write`, `#typora-source .CodeMirror`,
`typora-sourceview-on`), so most Typora themes work unchanged. To add one as a new **Style**,
create a `themes/<family>/` folder with the theme's `.css` (and any asset subfolder), then
register it in `src/main.js` (`familyLayers` / the `STYLE_FAMILIES` list) and add a radio
entry in `src/menu.js`. A self-contained Typora theme can be used as its own base — just
return `['<family>/<family>.css']` from `familyLayers` and supply matching `<width>.css`
overlays (or reuse Fluent's). Giving the theme `@media (prefers-color-scheme: dark)` variables
makes it Dark-aware automatically.

### ⚠️ A note about the Aptos fonts (Microsoft Word themes)

The Microsoft Word themes reference **Aptos** fonts. The `.ttf` files are **Microsoft Office
"cloud fonts"** and are **not redistributed** in this repository, they're excluded via
`.gitignore` (`themes/word/fonts/*.ttf`).

To get the full Word look, supply your own Aptos fonts by copying these files into
`themes/word/fonts/`:

```
Aptos-Regular.ttf        Aptos-Bold.ttf
Aptos-Italic.ttf         Aptos-BoldItalic.ttf
AptosDisplay-Regular.ttf AptosDisplay-Bold.ttf
```

On Windows with Office installed they typically live under
`C:\Users\<you>\AppData\Local\Microsoft\FontCache\4\CloudFonts\Aptos\`. Without them, the
Word themes fall back to **Segoe UI / Inter**.

> The **Fluent** themes look best with the free [Inter](https://github.com/rsms/inter) and
> [JetBrains Mono](https://www.jetbrains.com/lp/mono/) fonts installed, but degrade
> gracefully to system fonts.

---

## Project layout

```
src/
  main.js        Electron main process (window, menus, IPC, file I/O, PDF export)
  preload.js     contextBridge IPC surface
  menu.js        native application menu template
  folder.js      folder-mode helpers: explorer tree scan + link/nav resolution
  store.js       settings persistence (JSON in userData)
  renderer/
    index.html   #write (preview) + #typora-source (editor) + file explorer shells
    renderer.js  markdown-it render + CodeMirror 6 + theme swapping (bundled by esbuild)
    app.css      app chrome + CodeMirror→Typora compat + highlight.js token colors
themes/          Typora-compatible themes: base.css + per-family folders (fluent/ github/ word/)
samples/         welcome.md demo document
build/icons/     icon.svg (app) + document.svg (.md files) and their generated .ico/.icns/.png
scripts/         build/packaging helpers (build.ps1, generate-icons.js, …)
build.js         esbuild bundler for the renderer
```

## License

[MIT](LICENSE) © David Pokluda.

## Acknowledgements

- **Typora**, for the theming conventions (`#write`, `#typora-source`,
  `typora-sourceview-on`) this app deliberately mirrors for compatibility.
- **[Electron](https://www.electronjs.org/)**, cross-platform Chromium shell.
- **[CodeMirror 6](https://codemirror.net/)**, the source-code editor.
- **[markdown-it](https://github.com/markdown-it/markdown-it)** and its plugins, Markdown
  rendering.
- **[highlight.js](https://highlightjs.org/)**, fenced-code syntax highlighting.
- **[KaTeX](https://katex.org/)**, math typesetting (via
  [@vscode/markdown-it-katex](https://github.com/microsoft/vscode-markdown-it-katex)).
- **[Mermaid](https://mermaid.js.org/)**, diagrams from ` ```mermaid ` code fences.
- The **[Fluent](https://github.com/li3zhen1/Fluent-Typora)** theme, on which the bundled
  Fluent variants are based.
