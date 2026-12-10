# Synced Trash 1.0.3

This release removes empty folders left behind by synchronization, restoration or deletion in the shared trash.

## Changes

- Checks for empty leftover folders once every 24 hours, independently of file retention settings.
- Catches missed checks after startup, sleep or returning to the app, and remembers successful checks across restarts.
- Removes empty orphaned folder trees while preserving files, the Trash root and recoverable entries, including intentionally deleted empty folders.
- Uses non-recursive removal so files arriving during synchronization survive; coordinates with local trash operations and retries failed checks.
- Keeps the schedule local to the device on Obsidian 1.8.7 and newer, with a plugin-settings fallback for older supported versions.

## Upgrade notes

No configuration changes are required. Existing trash entries and retention settings remain compatible. The first check runs when the vault is ready after enabling the update. Install the update on each device that accumulates empty folders.
