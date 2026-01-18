// Centralized email validation helpers
// Use these across ALL forms for consistent validation

export const EMAIL_ERROR_REQUIRED = "Vyplňte e-mail.";
export const EMAIL_ERROR_INVALID = "Zadejte prosím platnou e-mailovou adresu (např. jmeno@domena.cz).";

// Regex that requires:
// - at least one character before @
// - at least one character after @ before the dot
// - at least 2 characters in the TLD
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidEmail = (value: string): boolean => {
  if (!value || value.trim() === "") return false;
  return EMAIL_REGEX.test(value.trim());
};

// Zod-compatible refinement for email
export const emailValidation = {
  required: EMAIL_ERROR_REQUIRED,
  invalid: EMAIL_ERROR_INVALID,
  regex: EMAIL_REGEX,
  validate: isValidEmail,
};
