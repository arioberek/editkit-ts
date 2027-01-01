# editkit

## 0.2.1

### Patch Changes

- [`8b78620`](https://github.com/arioberek/editkit-ts/commit/8b7862060bd89a5c8d9fb1803af4aad0fe2855c2) - Insert replacement code literally. Sequences such as `$&`, `$$` and `$'` in a REPLACE body were expanded as `String.replace` patterns and corrupted the result.

- [`4c6c804`](https://github.com/arioberek/editkit-ts/commit/4c6c804cb20184d450aa6b2c7c60a35b475dab25) - Apply multi-line SEARCH/REPLACE blocks that lost their indentation. They failed with `search-not-found` unless a blank line followed the matched code. Re-indented edits also keep a blank first line and the file's final newline.

## 0.2.0

### Minor Changes

- [#4](https://github.com/arioberek/editkit-ts/pull/4) [`ca69323`](https://github.com/arioberek/editkit-ts/commit/ca693232b8f8af8adb23a8e2d606d8f4a6423b5a) Thanks [@arioberek](https://github.com/arioberek)! - Restructured the repository as a Turborepo monorepo with Bun workspaces. No public API
  changes — `editkit` and `editkit/ai-sdk` entry points are unchanged. The published package
  is now built from `packages/editkit/`. Examples are now workspace packages that depend on
  `editkit` via `workspace:*` instead of `file:../..`.

  This release also adds:

  - A Changesets-driven release pipeline (see [.changeset/README.md](./.changeset/README.md)).
  - GitHub Actions CI (typecheck, lint, test, build on PR/push) and release automation
    (publishes to npm with provenance on Version Packages merges).
  - `sideEffects: false` in the package manifest, so bundlers can tree-shake unused exports
    more aggressively.
  - Contribution guide, code of conduct, security policy, and PR/issue templates.
