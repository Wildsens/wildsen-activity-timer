# Changelog

## 1.5.1

- Fix recent activity suggestions for custom Daily Notes date formats, including dates stored in nested folders.
- Sort activity suggestions chronologically and retain suggestions from older ISO-named notes when Daily Notes settings change.
- Preserve existing Markdown session storage, timer behavior, and minimum Obsidian version.

Verified with six automated regressions and desktop Obsidian 1.16.2 in two disposable test vaults: custom `DD-MM-YYYY` notes and ISO `YYYY-MM-DD` notes. Existing ISO suggestions and newly saved activities remained visible after reopening the timer panel.
