const crypto = require("crypto");

class HashStrategy {
  generate(longUrl) {
    if (!longUrl) {
      throw new Error("Long URL required");
    }

    return crypto
      .createHash("sha256")
      .update(longUrl)
      .digest("hex")
      .substring(0, 7);
  }
}

module.exports = HashStrategy;