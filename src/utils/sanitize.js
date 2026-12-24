/**
 * Neutralise HTML tags in text that goes into an email template. Everything else,
 * including apostrophes, ampersands and slashes, is left as typed so messages stay readable.
 * @param {string} input
 * @returns {string}
 */
export const escapeTags = (input) =>
  typeof input === 'string' ? input.replace(/</g, '&lt;').replace(/>/g, '&gt;') : '';

/**
 * Sanitize email to ensure it's valid format
 * @param {string} email - The email to validate
 * @returns {string} - Sanitized email
 */
export const sanitizeEmail = (email) => {
  if (typeof email !== 'string') return '';
  
  const sanitized = email.toLowerCase().trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  return emailRegex.test(sanitized) ? sanitized : '';
};
