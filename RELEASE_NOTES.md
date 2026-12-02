# Synced Trash 1.0.2

This maintenance release fixes clean-environment build verification by separating the source entry point from the generated bundle name.

## Changes

- Renames the development entry point from `src/main.js` to `src/plugin.js` so build verifiers can remove generated `main.js` files without also removing the source.
- Rebuilds the root `main.js` entirely from `src/plugin.js`.
- Makes CI and the release workflow delete `main.js` before building, proving that the bundle is reproducible from a clean checkout.

## Upgrade notes

No migration or configuration changes are required. Existing trash entries and retention settings remain fully compatible.
