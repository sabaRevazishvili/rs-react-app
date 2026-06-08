export const getPasswordStrength = (password: string) => {
  return {
    hasNumber: /\d/.test(password),
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasSpecial: /[^a-zA-Z0-9]/.test(password),
  };
};
