# Copilot Instructions for maker.js

## Files to Never Commit

When working on this repository, **NEVER** commit the following types of files:

### Build Artifacts
- `docs/target/` directory and its contents (e.g., `docs/target/js/browser.maker.js`)
- `packages/*/gen.js` - Generated JavaScript files from TypeScript
- `*.map` files - Source map files

### Other Generated Files
- Any `.log` files

## Lock Files

Do not commit incidental changes to `package-lock.json` in the root or any subdirectory when making code-only changes.

Lockfile changes **are allowed** for dependency updates, security fixes, and dependency management or maintenance. Keep the root workspace lockfile in sync with affected package manifests so that `npm ci` succeeds. The root `package-lock.json` is the only workspace lockfile; do not add nested workspace lockfiles.

## Important Note

**DO NOT add build artifacts, lockfiles, or logs to `.gitignore`**. Users need to see these files locally for development and building. Build artifacts and logs should not be committed; lockfiles should be committed only for the dependency-related work described above.

## Before Committing

Always:
1. Review the files being committed with `git status` or `git diff --cached`
2. Ensure only source code, tests, documentation, and intentional dependency-related files are included
3. Check that no build artifacts, logs, or incidental lockfile changes are being staged for commit
4. If any appear, use `git restore --staged <file>` to unstage them without deleting local files

## Why These Rules?

- **Build artifacts** should be generated during the build process, not stored in version control
- **Incidental lockfile changes** can cause unnecessary conflicts in a monorepo with workspaces; intentional dependency updates keep installs reproducible
- Users need these files locally for development, so they should not be in `.gitignore`
- Committing build artifacts and logs increases repository size and causes unnecessary merge conflicts

