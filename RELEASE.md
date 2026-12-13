# Release checklist

## Verify the package

- From the versioned commit, run `npm ci`, `npm run build`, `npx --no-install tsc --noEmit`, `npm test`, and `npm pack --dry-run`. The archive should contain the built entry points, declarations, package metadata, README and Apache-2.0 license.
- With a bead key in `BEAD_API_KEY`, run `npm run test:live` and verify deletion of the sandbox printed by the test. The test creates a billable sandbox.
- Install the packed tarball into a clean project and run `npm audit --omit=dev`. The tested E2B SDK resolves `tar@7.5.24`, which has high-severity advisories. Update the dependency to a fixed release and repeat the build and live checks before publishing.

## Configure npm Trusted Publishing

Use the npm account that owns the unscoped `mastra-bead` package. npm exposes the Trusted Publisher settings on the package page after the initial package registration. If the name is still unpublished, the account owner can publish the first version from the verified package with `npm publish --access public` after approving the initial release.

In the package's npm settings, select GitHub Actions and enter these values.

| Field | Value |
| --- | --- |
| Organization or user | `kodeine` |
| Repository | `mastra-bead` |
| Workflow filename | `publish.yml` |
| Environment name | `npm` |
| Allowed actions | Allow `npm publish` |

Complete the first successful Trusted Publishing run within two days of saving the configuration. [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)

## Publish an update

- Verify that the tag matches the package version, such as `v0.1.1` for version `0.1.1`.
- Publish the GitHub release for that tag. The workflow builds on bead and publishes the archive on a GitHub-hosted runner using `npm publish npm-release/*.tgz --provenance --access public --registry=https://registry.npmjs.org`.
- Verify the version and provenance on npm and install that version in a clean project.
