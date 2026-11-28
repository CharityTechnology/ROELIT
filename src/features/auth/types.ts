export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResult = {
  ok: boolean;
  message?: string;
};
const passwordRules = [
  { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  { label: "One number", test: (v: string) => /\d/.test(v) },
  { label: "One symbol (! @ # ?)", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

export function getPasswordRequirements(value: string) {
  return passwordRules.map(({ label, test }) => ({ label, met: test(value) }));
}

export function isPasswordValid(value: string) {
  return passwordRules.every(({ test }) => test(value));
}