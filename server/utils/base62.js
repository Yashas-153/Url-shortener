const BASE62_CHARS =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function encodeBase62(num) {
  if (num === 0) return BASE62_CHARS[0];

  let result = "";
  const base = 62;

  while (num > 0) {
    result = BASE62_CHARS[num % base] + result;
    num = Math.floor(num / base);
  }

  return result;
}

module.exports = { encodeBase62 };