// src/utils/generator.js
const crypto = require('crypto');
const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const ALPHABET_LEN = ALPHABET.length;

function randomShortId(length = 7) {
  const bytes = crypto.randomBytes(length);
  let id = '';
  for (let i = 0; i < bytes.length; i++) id += ALPHABET[bytes[i] % ALPHABET_LEN];
  return id;
}
module.exports = { randomShortId };
