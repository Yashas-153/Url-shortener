class RandomStrategy {
  constructor(length = 7) {
    this.length = length;
    this.chars =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  }

  generate() {
    let result = "";

    for (let i = 0; i < this.length; i++) {
      const index = Math.floor(Math.random() * this.chars.length);
      result += this.chars[index];
    }

    return result;
  }
}

module.exports = RandomStrategy;