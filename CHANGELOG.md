# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [UNRELEASED]

### Changed

- Switch the AWS IAM catalog dependency to `@actsecurity/iam-data`, keeping version `0.22.202611281`.
- Update the README in each release preparation pull request with the release
  version and the number of IAM actions and AWS services in the bundle.

## [2.4.0] - 2026-12-06

### Changed

- Refresh the bundled AWS IAM action catalog to `@cloud-copilot/iam-data@0.22.202611281`.
- Update npm and GitHub Actions dependencies.
- Document workflow dependency lockfiles for consumers and maintainers.
- Use GitHub's runtime lockfile validation and keep the CLI verifier available
  for local checks.

## [2.3.0] - 2026-11-10

### Changed

- Refresh the bundled AWS IAM action catalog to `@cloud-copilot/iam-data@0.21.202610021`
- Update npm and GitHub Actions dependencies
- Use exact semantic version tags for workflow actions with a generated lockfile
  that pins direct and transitive action dependencies, verified in CI
- Show the release preparation PR URL directly above the prompt to continue after merging

## [2.2.0] - 2026-09-22

### Changed

- Update the bundled AWS IAM action catalog
- Replace raw draft-release JSON output in the release command with a friendly status
  and release URL

## [2.1.3] - 2026-09-04

### Fixed

- Move draft release validation to the write-scoped publication job,
  immediately before the release is published

## [2.1.1] - 2026-09-04

### Changed

- Combine release verification and publication into one workflow using
  job-scoped GitHub tokens, removing repository dispatch, cross-workflow run
  polling, and the publication PAT

### Fixed

- Remove unsupported Unicode asterisk normalization so expansion follows AWS
  IAM wildcard syntax

## [2.1.0] - 2026-09-02

### Changed

- Refresh the bundled AWS IAM action catalog
- Reorganize the README around setup, scanning boundaries, troubleshooting,
  version pinning, and release verification

### Fixed

- Detect IAM action patterns that use `?` without `*`, such as
  `sqs:?etQueueAttributes`
- Accept release-specific verification run names while still checking the
  workflow path, event, tag, and commit before publication

### Security

- Keep pull-request content on parsing and GitHub API paths by preventing
  process execution and code-evaluation APIs in the action runtime
- Escape pull-request filenames before writing them to workflow logs
- Record pinned npm install-script approvals for `esbuild@0.28.0` and
  `fsevents@2.3.3`

## [2.0.0] - 2026-08-23

### Fixed

- Link expanded actions to the current AWS Service Authorization Reference pages and native action anchors
- Validate the exact draft-verification workflow run before publishing a release
- Require complete release verification and the approved release-tag signing key

### Changed

- Use one GitHub commit-signature policy across release automation and verification
- Typecheck production, release tooling, and tests with exact optional property types
- Check README input defaults, example inputs, and runtime paths against action metadata
- Build and verify the action bundle through an isolated, deterministic TypeScript driver
- Smoke-test the compiled action without changing the committed runtime bundle
- Generate IAM catalog modules deterministically into an explicit validated directory
- Validate IAM catalog structure, size, documentation mappings, and generated-source behavior parity
- Add a versioned machine marker to generated review comments
- Restrict review comment updates and deletion to safely owned current or legacy comments
- Report analyzed, binary, empty, missing, and failed pull-request diff states
- Recover omitted patches from the full pull-request diff and preserve stale comments if analysis remains incomplete
- Exercise the compiled action lifecycle against a paginated local GitHub API fixture
- Verify comment creation, reruns, updates, cleanup, and reply preservation in a controlled GitHub pull request
- Make release-candidate reruns refresh the existing pull request with an explicit file allowlist
- Require the exact release-candidate merge commit to carry an approved GitHub signature before tagging

## [1.4.0] - 2026-07-21

### Changed

- Move changelog release preparation into tested TypeScript
- Add tested TypeScript parsing for release command arguments and release names
- Move release orchestration into the TypeScript release entry point
- Add `npm run release -- ...` as the release command entry point
- Split release automation into typed command, Git, GitHub CLI, and orchestration modules with broader failure coverage

## [1.3.0] - 2026-07-06

### Changed

- Refresh bundled IAM action data from AWS

### Fixed

- Accept release-specific verify workflow run names before publishing a verified release
- Add a release script continuation mode for tagging, publishing, verifying, and moving the major tag
- Make the default release script flow wait for PR review and then continue the release
- Finalize changelog headings and compare links during release preparation
- Make changelog finalization the default release script behavior with an opt-out flag

## [1.2.7] - 2026-07-03

### Changed

- Refresh bundled IAM action data from AWS

### Fixed

- Wait for the draft-release verification workflow to finish before publishing the release
- Move the signed major tag only after the release is published, verified, and immutable
- Identify release workflow runs by their release-specific names and propagate workflow failures to the operator
- Tag the exact release preparation PR merge commit instead of whichever commit is latest on `main`
- Add a release preparation script that stops at the manual release PR review gate

## [1.2.6] - 2026-05-14

### Changed

- Refresh bundled IAM action data from AWS

## [1.2.5] - 2026-05-04

### Added

- Add a mocked integration test for the main review comment lifecycle, covering both comment reuse and in-place
  updates through the real `runAction()` flow
- Add workflow linting in CI with `actionlint` and `zizmor`

### Changed

- Refresh bundled IAM action data from AWS
- Strengthen the release flow around `main`, signed tags, draft verification, and publish-after-verification
- Align the GitHub Actions Node runtime and repo engine requirement on Node 24
- Update workflow and npm dependencies

## [1.2.4] - 2026-04-21

### Fixed

- Require the `Verify Draft Release` workflow to run from the same release tag it verifies, so artifact attestations can
  be verified with `--source-ref refs/tags/vX.Y.Z` instead of a commit SHA

## [1.2.3] - 2026-04-20

### Added

- Add OIDC-backed release attestation for the shipped `dist/index.js` action bundle
- Add release verification docs and extend `verify-release.sh` to check artifact attestations when GitHub CLI is
  available
- Add action entrypoint orchestration tests covering pull request handling, comment sync paths, truncation logging, and
  failure reporting

### Changed

- Refresh bundled IAM action data from AWS
- Generate release bundles on Ubuntu through the `Prepare Release` workflow instead of from a local machine
- Include the IAM data generator script in TypeScript checking
- Update npm dependencies

### Fixed

- Validate the `collapse-threshold` input and fail clearly for invalid values instead of accepting partial parses

## [1.2.2] - 2026-04-13

### Changed

- Refresh bundled IAM action data from AWS

## [1.2.1] - 2026-04-09

### Changed

- Refresh bundled IAM action data from AWS

## [1.2.0] - 2026-04-03

### Changed

- Reuse existing review comments when the file and line anchor are unchanged, updating comment bodies in place when
  needed to preserve discussion threads and reduce comment churn
- Simplify review comments to focus on wildcard expansion output instead of duplicate or redundant-action warnings
- Remove the stale `@cloud-copilot/iam-expand` dependency and update docs to describe the generated IAM action list
- Move the action runtime and project workflows to Node 24
- Generate AWS documentation link slugs from IAM service metadata, with overrides only for known AWS docs path exceptions

### Fixed

- Paginate pull request file retrieval so large PRs are scanned completely
- Truncate oversized review comments that would break GitHub, and link full IAM expansions from the PR comment to the
  workflow run logs
- Recreate outdated review comments instead of editing stale threads that no longer map to the current diff
- Preserve outdated bot comments that already have replies instead of deleting their discussion threads

## [1.1.10] - 2026-3-21

### Changed

- New IAM actions
- Dependency updates

## [1.1.9] - 2026-3-9

### Changed

- Refactor AWS documentation links, remove section from URL
- Refactor per-patch parsing in diff processing
- Update all dependencies
- Group all NPM dependabot updates into one pull request. Having development dependencies in a separate PR had little
  value and lead to merge conflicts in `package-lock.json`

## [1.1.8] - 2026-1-31

### Fixed

- Dependency updates, mainly to update [undici](https://www.npmjs.com/package/undici) due to [CVE-2026-22036](https://nvd.nist.gov/vuln/detail/CVE-2026-22036)
  TIL: Undici means eleven in Italian, the package name is a _Stranger Things_ reference.

## [1.1.7] - 2026-1-30

### Changed

- Change IAM action casing to use the action name from the data object rather than the object key
  `dynamodb:DescribeBackup`, rather than `dynamodb:describebackup`

## [1.1.6] - 2026-01-28

### Changed

- Update IAM action data with new services/actions from AWS
- Track @cloud-copilot/iam-data directly to allow dependabot to update it
- Explicitly update @cloud-copilot/iam-data in the update-iam-data workflow
- Update contributor documentation for markdown linting. Thank you, @russellsanborn
- Dependency updates

## [1.1.5] - 2026-01-10

### Changed

- Update Node to 20.19.0
- Improve logging for the scheduled IAM data update workflow
- Replace @types/minimatch with minimatch
- Dependency updates

### Fixed

- Markdown linting issues
- README cleanup and screenshot updates

## [1.1.4] - 2025-12-14

### Added

- Markdown linting with CI enforcement
- Add code of conduct
- Add test for the unknown service edge case

### Changed

- Refactor action logic out of index.ts into action.ts
- Exclude `types.ts` from coverage reporting
- Add code coverage badge to impress everyone

## [1.1.3] - 2025-12-13

### Changed

- Update GitHub Action text and description length for Marketplace
- Change file-patterns handling to use minimatch globs, trim and ignore empty entries, and skip scanning with a clear
  message when no files match

## [1.1.2] - 2025-12-13

### Added

- Add Issue templates for bugs and feature requests

### Changed

- Expanded actions list is now ordered
- Remove security issue type from issue templates (`SECURITY.md` directs those issues be sent via email)

## [1.1.1] - 2025-12-13

### Added

- Add CONTRIBUTING guide
- Add security policy
- Add Dependabot for npm and GitHub Actions
- Add CI for tests and linting

### Changed

- Link expanded actions to AWS documentation
- README badges and formatting updates

## [1.1.0] - 2025-12-12

### Added

- Add collapse-threshold input to configure when expanded actions render in a collapsible details block versus inline list

## [1.0.1] - 2025-12-12

### Changed

- Make github-token optional with a default
- Add Terraform only example

## [1.0.0] - 2025-12-12

### Added

- Add initial release

<!-- markdownlint-disable-next-line MD053 -->
[Unreleased]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v2.4.0...HEAD
[2.4.0]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v2.3.0...v2.4.0
[2.3.0]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v2.1.3...v2.2.0
[2.1.3]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v2.1.1...v2.1.3
[2.1.1]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.4.0...v2.0.0
[1.4.0]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.2.7...v1.3.0
[1.2.7]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.2.6...v1.2.7
[1.2.6]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.2.5...v1.2.6
[1.2.5]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.2.4...v1.2.5
[1.2.4]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.2.3...v1.2.4
[1.2.3]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.2.2...v1.2.3
[1.2.2]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.2.1...v1.2.2
[1.2.1]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.10...v1.2.0
[1.1.10]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.9...v1.1.10
[1.1.9]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.8...v1.1.9
[1.1.8]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.7...v1.1.8
[1.1.7]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.6...v1.1.7
[1.1.6]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.5...v1.1.6
[1.1.5]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.4...v1.1.5
[1.1.4]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.3...v1.1.4
[1.1.3]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.2...v1.1.3
[1.1.2]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/thekbb/expand-aws-iam-wildcards/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/thekbb/expand-aws-iam-wildcards/releases/tag/v1.0.0
