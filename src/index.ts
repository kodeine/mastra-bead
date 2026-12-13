import type { SandboxProvider } from '@mastra/core/editor';
import { E2BSandbox, type E2BSandboxOptions } from '@mastra/e2b';

export type BeadSandboxOptions = Omit<E2BSandboxOptions, 'accessToken' | 'apiUrl' | 'domain' | 'template'> & {
  template?: string;
};

export function createBeadSandbox({
  apiKey = process.env.BEAD_API_KEY,
  template = 'base',
  ...options
}: BeadSandboxOptions = {}): E2BSandbox {
  if (!apiKey?.trim()) {
    throw new Error('Set BEAD_API_KEY to a bead organization key.');
  }

  if (process.env.E2B_DEBUG?.toLowerCase() === 'true' || process.env.E2B_SANDBOX_URL) {
    throw new Error('Unset E2B_DEBUG and E2B_SANDBOX_URL to connect to bead.');
  }

  return new E2BSandbox({
    ...options,
    apiKey,
    template,
    accessToken: undefined,
    domain: 'bead.run',
    apiUrl: 'https://api.bead.run',
  });
}

type BeadProviderConfig = Pick<BeadSandboxOptions, 'template' | 'timeout'>;

export const beadSandboxProvider: SandboxProvider<BeadProviderConfig> = {
  id: 'bead',
  name: 'bead Sandbox',
  description: 'Run workspace commands and store files in a bead cloud sandbox.',
  configSchema: {
    type: 'object',
    properties: {
      template: { type: 'string', description: 'bead template name or ID', default: 'base' },
      timeout: { type: 'number', description: 'Sandbox lifetime in milliseconds', default: 300000 },
    },
  },
  createSandbox: ({ template, timeout }) => createBeadSandbox({ template, timeout }),
};
