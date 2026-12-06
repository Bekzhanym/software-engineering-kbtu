import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CSP } from '../../csp';

const htaccess = readFileSync(resolve(__dirname, '../../public/.htaccess'), 'utf8');

describe('.htaccess', () => {
  it('T16: uses the same CSP as local preview, without unsafe-inline', () => {
    expect(htaccess).toContain(`Content-Security-Policy "${CSP}"`);
    expect(CSP).not.toContain('unsafe-inline');
  });

  it('T17: security headers are sent with every response, incl. 404 and redirects (regression for review #2)', () => {
    for (const h of ['Strict-Transport-Security', 'X-Content-Type-Options', 'X-Frame-Options', 'Content-Security-Policy']) {
      expect(htaccess).toMatch(new RegExp(`Header always set ${h} `));
    }
    expect(htaccess).toMatch(/AddDefaultCharset UTF-8/);
    expect(htaccess).toMatch(/ErrorDocument 404 \/404\.html/);
  });

  it('T18: "immutable" cache only for hashed file names (regression for review #3)', () => {
    const immutableRule = htaccess.match(/<FilesMatch "([^"]+)">\s*Header set Cache-Control "[^"]*immutable/);
    expect(immutableRule).not.toBeNull();
    const re = new RegExp(immutableRule![1]);
    expect(re.test('index-C6cg0Luh.js')).toBe(true);
    expect(re.test('photo-DSHRVmNE.webp')).toBe(true);
    expect(re.test('404.css')).toBe(false);
    expect(re.test('favicon.svg')).toBe(false);
  });
});
