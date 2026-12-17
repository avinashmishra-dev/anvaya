import type { CountryCodeOption } from '../types/product';

export const COUNTRY_CODES: CountryCodeOption[] = [
  { code: '+91', label: '+91 (IN)', country: 'India', minDigits: 10, maxDigits: 10 },
  { code: '+1', label: '+1 (US/CA)', country: 'United States / Canada', minDigits: 10, maxDigits: 10 },
  { code: '+44', label: '+44 (UK)', country: 'United Kingdom', minDigits: 10, maxDigits: 10 },
  { code: '+971', label: '+971 (UAE)', country: 'United Arab Emirates', minDigits: 9, maxDigits: 9 },
  { code: '+65', label: '+65 (SG)', country: 'Singapore', minDigits: 8, maxDigits: 8 },
  { code: '+61', label: '+61 (AU)', country: 'Australia', minDigits: 9, maxDigits: 9 },
];

export interface PhoneValidationResult {
  isValid: boolean;
  sanitized: string;
  error?: string;
}

export function validatePhoneNumber(rawInput: string, countryCode: string): PhoneValidationResult {
  const digitsOnly = rawInput.replace(/\D/g, '');
  const option = COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

  if (!digitsOnly) {
    return {
      isValid: false,
      sanitized: '',
      error: 'Please enter your mobile number to continue.',
    };
  }

  if (digitsOnly.length < option.minDigits || digitsOnly.length > option.maxDigits) {
    const expected =
      option.minDigits === option.maxDigits
        ? `${option.minDigits} digits`
        : `${option.minDigits}–${option.maxDigits} digits`;
    return {
      isValid: false,
      sanitized: digitsOnly,
      error: `Please enter a valid ${expected} mobile number for ${option.country}.`,
    };
  }

  if (countryCode === '+91' && !/^[6-9]\d{9}$/.test(digitsOnly)) {
    return {
      isValid: false,
      sanitized: digitsOnly,
      error: 'Indian mobile numbers typically begin with 6, 7, 8, or 9.',
    };
  }

  if (/^(\d)\1+$/.test(digitsOnly)) {
    return {
      isValid: false,
      sanitized: digitsOnly,
      error: 'Please enter a valid mobile number.',
    };
  }

  return {
    isValid: true,
    sanitized: digitsOnly,
  };
}
