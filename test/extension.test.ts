import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isSilentSessionFile, parseCommand } from '../src/extension.ts';

test('command name is case-insensitive and the template keeps its case', () => {
  assert.deepEqual(parseCommand(' Command ~/.local/bin/Voice "%s" '), {
    name: 'command',
    rest: '~/.local/bin/Voice "%s"',
  });
});

test('bare command has empty rest', () => {
  assert.deepEqual(parseCommand('command'), {
    name: 'command',
    rest: '',
  });
});

test('empty input falls back to the status branch', () => {
  assert.deepEqual(parseCommand('   '), {
    name: '',
    rest: '',
  });
});

test('automated and subagent sessions stay silent', () => {
  assert.equal(isSilentSessionFile(undefined), true); // prompt suggestions and background generation
  assert.equal(isSilentSessionFile('/sessions/--repo--/subagents/2026-01-01_session.jsonl'), true);
  assert.equal(isSilentSessionFile('/sessions/--repo--/2026-01-01_session.jsonl'), false);
});
