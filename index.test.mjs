import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveLanguage, withLanguage } from './index.mjs';

test('a valid URL preference overrides the cookie and persists', () => {
  const document = { cookie: 'tore319_language=es' };
  const location = new URL(withLanguage('https://example.com/app', 'en'));
  assert.equal(resolveLanguage({ document, location }), 'en');
  assert.match(document.cookie, /^tore319_language=en;/);
  assert.match(document.cookie, /; Secure$/);
  assert.equal(resolveLanguage({ document, location: new URL('https://example.com/app?lang=fr') }), 'en');
});
