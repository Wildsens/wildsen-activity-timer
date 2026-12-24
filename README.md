# Wildsen Activity Timer

Track your time right inside Obsidian. Start a timer, pause or resume it, and save the session into your daily note.

![Activity Timer illustrated interface preview (demo data)](images/preview.svg)

## Quick start

1. Install the plugin and enable it in Settings → Community plugins. The three install files are `main.js`, `manifest.json`, and `styles.css`.
2. Open the **Activity Timer** ribbon icon (or use the command palette and run **Open Activity Timer**).
3. Type an activity or choose a recent one, click **START**, then **SAVE** when finished. Select **FOCUS / FULL SCREEN** to hide the controls; tap the clock to return.

![Illustrated timer controls](images/quick-start.svg)

The plugin writes only its own timer state and activity-session lines in your vault. It creates the state file `All/systems/Activity Timer State.md` if needed. Daily note naming and folders are read from Daily Notes settings; if none are configured it uses YYYY-MM-DD.md. Saved entries use ordinary Markdown and a unique session marker. Back up notes before deleting any session.

## Sync and privacy

No account, network access, ads, telemetry, or third-party dependencies are required. If you separately synchronize your vault with Obsidian Sync or another tool, the timer state and logs can sync as ordinary Markdown. Wait until synchronization completes before switching devices; concurrent editing or sync conflicts may still require manual resolution. Wildsen Today is an optional separate Android app and not required.

## Install manually

Download the three files from the release, place them together in `.obsidian/plugins/wildsen-activity-timer/` in your vault, and enable the plugin. Enable the built-in Daily Notes core plugin if you use a custom daily note folder or format. Review the source before enabling any manually installed plugin.

## License

MIT. Copyright (c) 2026 Wildsen.
