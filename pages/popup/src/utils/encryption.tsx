import CryptoJS from 'crypto-js';

const ENCRYPTION_KEY = 'asdfghjklqwyuiopzxcvbnm1234567890123456'; // Must be 32 characters for AES-256

// Encrypt text
export function encryptText(text: string): string {
  return CryptoJS.AES.encrypt(text, ENCRYPTION_KEY).toString();
}

// Decrypt text
export function decryptText(ciphertext: string): string {
  const bytes = CryptoJS.AES.decrypt(ciphertext, ENCRYPTION_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
}
