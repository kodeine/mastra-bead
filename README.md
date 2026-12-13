# mastra-bead

Run Mastra workspace commands and store files in a [bead](https://bead.run) cloud sandbox. The provider uses Mastra's E2B adapter with bead's E2B-compatible API.

## Installation

Use Node.js 22.19.0 or later.

```bash
npm install @mastra/core mastra-bead
```

## Usage

Add your bead organization key to your application's environment as `BEAD_API_KEY`. You can also pass it as the `apiKey` option to `createBeadSandbox`.

```typescript
import { Workspace } from '@mastra/core/workspace';
import { createBeadSandbox } from 'mastra-bead';

const sandbox = createBeadSandbox({ timeout: 60_000 });
const workspace = new Workspace({ sandbox, filesystem: sandbox.filesystem });

try {
  await workspace.init();
  if (!sandbox.executeCommand) throw new Error('Sandbox command execution is unavailable');
  const result = await sandbox.executeCommand('echo', ['Hello from bead']);
  console.log(result.stdout.trim());
} finally {
  await workspace.destroy();
}
```

The example prints `Hello from bead` and deletes the sandbox. Use `template` to select an existing bead template. The default is `base`. If you use local E2B development, unset `E2B_DEBUG` and `E2B_SANDBOX_URL` in the bead application process.

For MastraEditor, import `beadSandboxProvider` and register it under its ID in `MastraEditorConfig.sandboxes`. In a stored workspace, select the provider ID `bead`. The editor reads `BEAD_API_KEY` from its server environment.

- [Mastra sandbox provider reference](https://mastra.ai/reference/editor/sandbox-provider)
- [bead E2B compatibility](https://docs.bead.run/e2b-compatibility)

## License

Apache-2.0.
