class IShortenerStrategy {
  generate(longUrl, options = {}) {
    throw new Error("generate() must be implemented");
  }
}

module.exports = IShortenerStrategy;


const StrategyFactory = require("./src/strategies/StrategyFactory");

// 1. Base62
const base62 = StrategyFactory.create("base62");
console.log(base62.generate("https://google.com", { id: 125 }));

// 2. Random
const random = StrategyFactory.create("random");
console.log(random.generate());

// 3. Custom Alias
const custom = StrategyFactory.create("custom");
console.log(custom.generate("https://google.com", { alias: "yashas-link" }));

// 4. Hash
const hash = StrategyFactory.create("hash");
console.log(hash.generate("https://google.com"));