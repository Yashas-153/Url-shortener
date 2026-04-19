const Base62Strategy = require('../strategies/Base62Strategy');
const HashStrategy = require('../strategies/HashStrategy');
const CustomAliasStrategy = require('../strategies/CustomAliasStrategy');

const currentStrategy =  new Base62Strategy(); // change this to switch strategies

module.exports = currentStrategy;

