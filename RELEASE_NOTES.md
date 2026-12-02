# Synced Trash 1.0.1

This maintenance release fixes clean-environment build verification.

## Changes

- Allows the release build check to validate the prebuilt `main.js` when source files are unavailable.
- Preserves the existing source-to-release build behavior when `src/main.js` is present.

## Upgrade notes

No migration or configuration changes are required when upgrading from 1.0.0. Existing trash entries and retention settings remain fully compatible.
