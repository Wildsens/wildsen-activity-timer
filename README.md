# Wildsen Activity Timer

Track your time right inside Obsidian. Start a timer, pause or resume it, and save the session into your daily note.

![Activity Timer illustrated interface preview (demo data)](images/preview.svg)

**Current public manual release:** [1.5.0](https://github.com/Wildsens/wildsen-activity-timer/releases/tag/1.5.0) · Obsidian 1.5.0+. The manifest does not require desktop-only mode; physical handset testing remains unverified. [English](https://github.com/Wildsens/wildsen-today/blob/main/docs/guide.en.md) · [Українська](https://github.com/Wildsens/wildsen-today/blob/main/docs/guide.uk.md) · [Русский](https://github.com/Wildsens/wildsen-today/blob/main/docs/guide.ru.md) unified setup guides.

## Quick start

1. Install using the manual steps below in a disposable test vault, enable Daily Notes and create today’s note. Enable the plugin in Settings → Community plugins. The three install files are `main.js`, `manifest.json`, and `styles.css`.
2. Open the **Activity Timer** ribbon icon (or use the command palette and run **Open Activity Timer**).
3. Type an activity or choose a recent one, click **START**, then **SAVE** when finished. Select **FOCUS / FULL SCREEN** to hide the controls; tap the clock to return.

![Illustrated timer controls](images/quick-start.svg)

The plugin writes only its own timer state and activity-session lines in your vault. It creates the state file `All/systems/Activity Timer State.md` if needed. Daily note naming and folders are read from Daily Notes settings; if none are configured it uses YYYY-MM-DD.md. Saved entries use ordinary Markdown and a unique session marker. Back up notes before deleting any session.

## Sync and privacy

No account, network access, ads, telemetry, or third-party dependencies are required. If you separately synchronize your vault with Obsidian Sync or another tool, the timer state and logs can sync as ordinary Markdown. Wait until synchronization completes before switching devices; concurrent editing or sync conflicts may still require manual resolution. Wildsen Today is an optional separate Android app and not required.

## Install manually

1. Download [main.js](https://github.com/Wildsens/wildsen-activity-timer/releases/download/1.5.0/main.js), [manifest.json](https://github.com/Wildsens/wildsen-activity-timer/releases/download/1.5.0/manifest.json), [styles.css](https://github.com/Wildsens/wildsen-activity-timer/releases/download/1.5.0/styles.css) from release Assets.
2. Place the three files directly in `.obsidian/plugins/wildsen-activity-timer/` inside your vault (use your custom config folder if different). Do not put them in an extra nested folder.
3. Review the source before enabling any manually installed plugin. If you trust it, disable Restricted Mode in Obsidian Settings → Community plugins, reload if necessary and enable Wildsen Activity Timer. Enable the built-in Daily Notes core plugin if you use a custom daily note folder or format.
4. Save a short test session in the disposable vault and confirm the actual Markdown entry.

## Updating, removal and related projects

Back up your vault before changes. Disable the plugin, replace the three files from one release and re-enable to update. Save or stop an active session before uninstalling. Disable the plugin and remove only its installation files if desired; preserve the timer state and log files.

The [Android Today app](https://github.com/Wildsens/wildsen-today) is independent, as are [Wallpaper Sync](https://github.com/Wildsens/wildsen-wallpaper-sync) and [Daily HUD](https://steamcommunity.com/sharedfiles/filedetails/?id=3861554113). Do not run simultaneous timers against the same synced state file. No cross-device sync is built into this plugin; separately configured sync can conflict.

[Report issues](https://github.com/Wildsens/wildsen-activity-timer/issues) using synthetic tests and redacted logs, not real notes or personal files. [Obsidian plugin security](https://obsidian.md/help/plugin-security).

## License

MIT. Copyright (c) 2026 Wildsen.
