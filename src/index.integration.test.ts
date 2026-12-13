import { randomUUID } from 'node:crypto';
import { createWorkspaceTools, Workspace, WORKSPACE_TOOLS } from '@mastra/core/workspace';
import { expect, it } from 'vitest';
import { createBeadSandbox } from 'mastra-bead';

it('runs a Mastra workspace tool and round-trips a file on bead', async () => {
  const sandbox = createBeadSandbox({
    timeout: 120_000,
    lifecycle: { onTimeout: 'kill' },
    metadata: { lane: process.env.BEAD_TEST_LANE ?? 'mastra-bead' },
  });
  const workspace = new Workspace({ sandbox, filesystem: sandbox.filesystem });
  const value = randomUUID();
  const path = '/workspace/mastra-bead.txt';

  try {
    await workspace.init();
    console.log('sandbox ID', sandbox.sandboxId);
    if (!sandbox.executeCommand) throw new Error('Workspace sandbox does not expose command execution');
    const result = await sandbox.executeCommand('printf', ['%s', value]);
    expect(result.exitCode).toBe(0);
    expect(result.stdout).toBe(value);

    await sandbox.filesystem.writeFile(path, value);
    expect(await sandbox.filesystem.readFile(path, { encoding: 'utf-8' })).toBe(value);

    const tools = await createWorkspaceTools(workspace);
    const executeCommand = tools[WORKSPACE_TOOLS.SANDBOX.EXECUTE_COMMAND];
    expect(await executeCommand.execute({ command: `cat ${path}` }, { workspace })).toContain(value);
  } finally {
    await workspace.destroy();
  }
}, 90_000);
