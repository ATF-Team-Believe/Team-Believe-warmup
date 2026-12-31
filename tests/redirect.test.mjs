import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getNextPath } from '../src/lib/redirect.js';

const query = (path) => '?next=' + encodeURIComponent(path);

test('restores protected route including query/hash', () => {
  assert.equal(getNextPath(query('/lists/abc/items?sort=name#open')), '/lists/abc/items?sort=name#open');
  assert.equal(getNextPath(query('/dashboard')), '/dashboard');
});

test('rejects external and unsupported paths', () => {
  for (const path of ['//evil.test', '/\\evil.test', 'https://evil.test', '/logout', '/signup', '/lists/../login', '/unknown']) {
    assert.equal(getNextPath(query(path)), '/dashboard', path);
  }
  assert.equal(getNextPath(''), '/dashboard');
});
