const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getEmailError(value: string): string | undefined {
  const email = value.trim();
  if (!email) return "Enter your work email";
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address";
  return undefined;
}