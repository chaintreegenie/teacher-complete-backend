const userService = require("../services/userService");

exports.signup = async (req, res, next) => {
  try {
    const data = await userService.signup(req.body);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};