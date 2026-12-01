/** Same rule as the design's consultation form: something@domain.tld (2+ char TLD). */
export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isBlank(value: string): boolean {
  return value.trim().length === 0;
}
