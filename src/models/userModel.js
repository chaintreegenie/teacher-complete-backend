const db = require("./db");
const queries = require("../queries/userQuery");

exports.findUserByEmail = async (email) => {
  await db.query(queries.findUserByEmail, [email]);
  return null;
};

exports.createUser = async (email, password) => {
  await db.query(queries.createUser, [email, password]);
  return 1;
};