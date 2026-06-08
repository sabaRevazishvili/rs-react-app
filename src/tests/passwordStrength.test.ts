import { describe, it, expect } from 'vitest';
import { getPasswordStrength } from '../utils/passwordStrength';

describe('getPasswordStrength', () => {
  it('detects number', () => {
    expect(getPasswordStrength('abc1').hasNumber).toBe(true);
    expect(getPasswordStrength('abc').hasNumber).toBe(false);
  });

  it('detects uppercase', () => {
    expect(getPasswordStrength('Abc').hasUppercase).toBe(true);
    expect(getPasswordStrength('abc').hasUppercase).toBe(false);
  });

  it('detects lowercase', () => {
    expect(getPasswordStrength('ABC').hasLowercase).toBe(false);
    expect(getPasswordStrength('Abc').hasLowercase).toBe(true);
  });

  it('detects special character', () => {
    expect(getPasswordStrength('abc!').hasSpecial).toBe(true);
    expect(getPasswordStrength('abc').hasSpecial).toBe(false);
  });

  it('returns all false for empty string', () => {
    expect(getPasswordStrength('')).toEqual({
      hasNumber: false,
      hasUppercase: false,
      hasLowercase: false,
      hasSpecial: false,
    });
  });
});
