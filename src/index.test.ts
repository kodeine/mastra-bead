import { afterEach, describe, expect, it, vi } from 'vitest';
import { beadSandboxProvider, createBeadSandbox } from './index.js';

afterEach(() => vi.unstubAllEnvs());

describe('bead credential configuration', () => {
  it('rejects a missing bead key even when an E2B key is configured', () => {
    vi.stubEnv('BEAD_API_KEY', undefined);
    vi.stubEnv('E2B_API_KEY', 'unused-e2b-key');

    expect(() => createBeadSandbox()).toThrow('Set BEAD_API_KEY');
    expect(() => beadSandboxProvider.createSandbox({})).toThrow('Set BEAD_API_KEY');
  });

  it('rejects a blank bead key before initializing a workspace', () => {
    vi.stubEnv('BEAD_API_KEY', ' ');

    expect(() => createBeadSandbox()).toThrow('Set BEAD_API_KEY');
  });

  it.each([
    ['E2B_DEBUG', 'TRUE'],
    ['E2B_SANDBOX_URL', 'http://localhost:49983'],
  ])('refuses the E2B %s environment override', (variable, value) => {
    vi.stubEnv('BEAD_API_KEY', 'unused-bead-key');
    vi.stubEnv(variable, value);

    expect(() => createBeadSandbox()).toThrow('Unset E2B_DEBUG and E2B_SANDBOX_URL');
  });
});
