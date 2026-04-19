class Base62Strategy {
  constructor() {
    this.chars =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  }

  encode(num) {
    if (num === 0) return this.chars[0];

    let result = "";
    const base = 62;

    while (num > 0) {
      result = this.chars[num % base] + result;
      num = Math.floor(num / base);
    }

    return result;
  }

  generate(longUrl, options = {}) {
    const { id } = options;

    if (id === undefined || id === null) {
      console.log("Base62Strategy requires numeric id");
      throw new Error("Base62Strategy requires numeric id");
    }

    return this.encode(id);
  }
}

module.exports = Base62Strategy;