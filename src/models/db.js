const config = require("../config/default");
console.log("DB Config Loaded:", config.db);

module.exports = {
  query: async (sql, params) => {
    console.log("[MOCK QUERY 실행]", sql, params);
    return [[ ], {}];
  }
};