import crypto from 'crypto';

export function generateVerificationCode(length = 6): string {
  const code = crypto.randomInt(0, 10 ** length).toString().padStart(length, '0');
  return code;
}