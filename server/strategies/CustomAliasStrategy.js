class CustomAliasStrategy {
  generate(longUrl, options = {}) {
    const { alias } = options;

    if (!alias) {
      throw new Error("Custom alias is required");
    }

    return alias
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-_]/g, "");
  }
}

module.exports = CustomAliasStrategy;