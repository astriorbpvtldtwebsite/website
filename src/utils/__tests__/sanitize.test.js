import { describe, it, expect } from 'vitest';
import { escapeTags, sanitizeEmail } from '../sanitize';
import { mailDraftUrl } from '../mailDraft';

describe('escapeTags', () => {
  it('neutralises HTML tags', () => {
    expect(escapeTags('<script>x</script>')).toBe('&lt;script&gt;x&lt;/script&gt;');
  });

  it('leaves ordinary punctuation exactly as typed', () => {
    const text = 'I\'d like "R&D" and/or pricing: https://example.com';
    expect(escapeTags(text)).toBe(text);
  });

  it('returns an empty string for non-strings', () => {
    expect(escapeTags(null)).toBe('');
    expect(escapeTags(undefined)).toBe('');
  });
});

describe('sanitizeEmail', () => {
  it('normalises valid addresses', () => {
    expect(sanitizeEmail(' USER@Example.COM ')).toBe('user@example.com');
  });

  it('rejects invalid addresses', () => {
    expect(sanitizeEmail('invalid-email')).toBe('');
    expect(sanitizeEmail('@example.com')).toBe('');
    expect(sanitizeEmail(null)).toBe('');
  });
});

describe('mailDraftUrl', () => {
  it('keeps the text intact once decoded', () => {
    const body = "It's 50% off & more?\nLine 2";
    const url = new URL(mailDraftUrl({ to: 'a@example.com', subject: 'Hi & hello', body }));
    expect(url.pathname).toBe('a@example.com');
    expect(url.searchParams.get('subject')).toBe('Hi & hello');
    expect(url.searchParams.get('body')).toBe(body);
  });
});
