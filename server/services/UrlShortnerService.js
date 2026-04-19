const Base62Strategy = require('../strategies/Base62Strategy');
const HashStrategy = require('../strategies/HashStrategy');
const CustomAliasStrategy = require('../strategies/CustomAliasStrategy');

class UrlShortenerService {
  constructor(strategy) {
    this.strategy = strategy;
  }

  shorten(longUrl, options = {}) {
    return this.strategy.generate(longUrl, options);
  }
}


module.exports = UrlShortenerService;