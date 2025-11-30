module.exports = {
  findUserByEmail: "SELECT * FROM users WHERE email = ?",
  createUser: "INSERT INTO users (email, password) VALUES (?, ?)"
};