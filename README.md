# Synced Trash

**Delete a note on one device. Restore it on another.**

Synced Trash is a recoverable recycle bin for Obsidian that works with your existing vault synchronization service. It keeps deleted notes, attachments and folders in a regular `Trash/` folder, allowing them to travel between your devices along with the rest of your vault.

Unlike Obsidian's hidden `.trash` folder, this folder can be included in ordinary file synchronization. Synced Trash does not require a separate account, a Dropbox token or a new sync service.

## What you can do

- Restore deleted notes, images, attachments and folders to their original locations.
- Access the same trash from multiple devices after synchronization.
- Delete files normally in Obsidian, or use the dedicated **Move to Synced Trash** action.
- Keep deleted items indefinitely or automatically remove them after 30, 60 or 90 days.
- Automatically clear empty leftover folders from Trash once every 24 hours.
- Import items from your existing Obsidian trash.

Designed for Obsidian on desktop and mobile. Tested on Windows and iOS; Android and other desktop platforms have not been independently verified. Requires Obsidian 1.6.6 or later.

## Installation

1. Open **Settings → Community plugins** in Obsidian and enable community plugins if necessary.
2. Select **Browse**, search for **Synced Trash**, then select **Install** and **Enable**.
3. Install and enable the plugin on every device where you want deletions to go into the shared trash.

[View Synced Trash in the community plugin directory](https://community.obsidian.md/plugins/synced-trash)

If you prefer manual installation, download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/NetGraniz/SyncedTrash/releases/latest), place them in `<vault>/.obsidian/plugins/synced-trash/`, reload Obsidian and enable the plugin.

## Getting started

Open **Settings → Synced Trash**. Leave **Capture standard Delete** enabled and automatic cleanup disabled while you try the plugin.

In **Settings → Files and links → Deleted files**, select **Move to Obsidian trash**. This provides a safer fallback if Synced Trash is disabled or an action bypasses it.

Make sure your existing sync service includes the ordinary `Trash/` folder. Synced Trash manages deleted files; it does not synchronize them by itself. It works with [Synced Vault](https://github.com/NetGraniz/SyncedVault) or a compatible file-based sync service such as Remotely Save.

### Delete a file

Use Obsidian's usual Delete action. With **Capture standard Delete** enabled, supported deletion actions are redirected to Synced Trash.

You can also right-click a file or folder (long-press on mobile) and select **Move to Synced Trash**, or run **Move current note to synced trash** from the Command palette. The dedicated action is the most reliable way to ensure the item goes into Synced Trash.

### Restore a file

1. Open Synced Trash using the trash icon or the **Open synced trash** command.
2. Find the deleted item and select **Restore**.
3. The item returns to its original location, whenever possible. If a file already occupies that location, the restored file receives a new name, such as `Note (restored).md`. Your existing file is not overwritten.

Links in other notes are not intentionally redirected into the trash. Restoring an item to its original location allows existing links to work again.

### Example: restore a note on your phone

Delete a test note on your computer, synchronize the vault there, then synchronize on your phone. Open Synced Trash on the phone and select **Restore**. Synchronize on the phone and then on the computer to bring the restored note back to both devices.

If you see **Waiting for file to sync…**, the trash entry has arrived but its contents have not. Wait for synchronization to finish before restoring or removing it. Incomplete entries are not automatically cleaned up.

## Settings

| Setting | What it does |
| --- | --- |
| **Capture standard Delete** | Redirects supported Obsidian Delete actions to Synced Trash. Enabled by default. |
| **Automatically delete old items** | Keeps items indefinitely by default. Optionally permanently deletes known entries after 30, 60 or 90 days while Obsidian is open. |
| **Open trash** | Opens the trash panel. |
| **Import old Obsidian trash** | Moves existing items from this device's hidden `.trash` folder into the shared trash. |

### Daily empty-folder cleanup

Synced Trash checks for empty leftover folders inside `Trash/` once every 24 hours, even when **Automatically delete old items** is disabled. Empty nested folders are removed from the bottom up; the `Trash/` root and files are kept.

If Obsidian was closed, asleep or in the background when a check was due, the plugin runs it after the vault is ready or when the app returns to the foreground. A short background due-time check also catches delayed timers. Failed checks remain overdue and retry instead of waiting another day.

Folders belonging to entries with recovery metadata are preserved, including intentionally trashed empty folders and entries still waiting for synchronization. Cleanup uses non-recursive folder removal, so a file arriving during synchronization prevents that folder from being deleted.

The last successful check is remembered across restarts. Obsidian 1.8.7 and newer keep this timestamp in device-local, vault-specific storage; older supported versions store it with the plugin settings. The cleanup runs locally on every device with the plugin enabled, because empty folders may not be transferred by your sync service.

## Importing your old trash

If you previously used Obsidian's built-in trash, go to **Settings → Synced Trash → Import from .trash…** and review the confirmation.

Back up your vault first and close Obsidian on your other devices. The import is local to the current device; repeat separately on another device if it has different deleted files.

Obsidian's old trash does not reliably retain original paths or deletion dates. Imported items restore into `Recovered from Trash/`, and their retention period starts on the import date. Items that cannot be moved successfully remain in the old trash. Some files or folders with names starting with `.` or `_` may also be left there because they could be excluded by sync services.

## Important things to know

> [!WARNING]
> **Delete permanently** cannot be undone through Synced Trash. **Empty trash** removes everything inside `Trash/`, including incomplete entries, unrecognized files and anything you placed there manually. These deletions can propagate to other devices. Check the contents, complete synchronization and keep a backup before emptying the trash.

- **The shared trash is not a backup.** Keep independent backups of important notes.
- The `Trash/` folder is visible in the vault. Its contents may appear in search or other plugins. Do not store unrelated files in it or manually rearrange its internal folders.
- Synced Trash can only capture supported deletion actions made through Obsidian. Files deleted outside Obsidian, direct deletions made by other plugins or remote deletions may bypass it. If standard Delete does not work, use **Move to Synced Trash**. Disable other trash-replacement plugins to avoid conflicts.
- Synchronization is not instantaneous. Avoid deleting, restoring or emptying the same trash on multiple devices before their changes have synchronized.
- The **Remove pending entry** action removes recovery information for an incomplete entry; the file itself may still exist on another device or in remote storage. Prefer waiting for sync to finish.

## Troubleshooting

**A deleted note is missing on my other device.** Check that Synced Trash is enabled on both devices, that `Trash/` is included in synchronization and that both syncs finished successfully. Select **Refresh** in the trash panel. If the note was deleted without Synced Trash, check Obsidian's local trash on the original device.

**Old trash items reappear after emptying.** Check your synchronization service for errors or unfinished transfers before trying again. An out-of-date device may still contain old files.

**Do I need Synced Vault?** No. Synced Trash works locally by itself and can share its trash using a compatible file synchronization service. Synced Vault is an optional companion plugin for Dropbox synchronization.

## Privacy

Synced Trash does not send files or information to external servers. Deleted content remains inside your vault until it is restored or permanently deleted. Your chosen sync service controls how that content is transferred and stored remotely.

## Feedback and support

If you find a bug or have an idea, [open an issue on GitHub](https://github.com/NetGraniz/SyncedTrash/issues). Please include your Obsidian version, device and operating system, plugin version, sync service and steps to reproduce the issue. Do not share private notes or sensitive information.

[Release notes](https://github.com/NetGraniz/SyncedTrash/releases) · [License](LICENSE) · [Synced Vault](https://github.com/NetGraniz/SyncedVault)
