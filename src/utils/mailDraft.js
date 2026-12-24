/** Build a mailto: link. Values are plain text; encoding happens here. */
export const mailDraftUrl = ({ to, subject, body }) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Open the visitor's email app with a pre-filled draft. Nothing is sent until they press send. */
export const openMailDraft = (draft) => {
  window.location.href = mailDraftUrl(draft);
};
