import { describe, expect, it } from 'vitest';
import { buildMailto } from '../../src/lib/mailto';

describe('buildMailto', () => {
  it('T06: encodes user input so it cannot add extra mailto parameters', () => {
    const url = buildMailto('me@example.com', 'Hi&cc=evil@example.com', 'Сәлем\n&bcc=x@y.z');
    const params = new URLSearchParams(url.split('?')[1]);

    expect([...params.keys()]).toEqual(['subject', 'body']);
    expect(params.get('subject')).toBe('Hi&cc=evil@example.com');
    expect(params.get('body')).toBe('Сәлем\n&bcc=x@y.z');
    expect(url).not.toMatch(/&cc=|&bcc=/);
  });
});
