/**
 * Truncate a string to a max length and append ellipsis
 */
export function truncate(str, maxLength = 40) {
  if (!str) return '';
  return str.length > maxLength ? str.slice(0, maxLength) + '…' : str;
}
