// validation.js - each function returns an error message, or '' if the value is fine.
export function validateName(name) {
  if (name.trim().length < 2) return 'Please enter your name (at least 2 letters).';
  return '';
}

export function validateEmail(email) {
  const simpleEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!simpleEmailPattern.test(email.trim())) return 'Please enter a valid email address.';
  return '';
}

export function validatePassword(password) {
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return '';
}
