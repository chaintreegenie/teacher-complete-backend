const userModel = require("../models/userModel");
const AppError = require("../utils/AppError");

exports.signup = async ({ email, password }) => {

  // ★ 수업용: 특정 이메일을 강제로 "이미 존재" 처리
  if (email.toLowerCase().includes("test")) {
    throw new AppError(
      "이미 존재하는 이메일입니다",
      400,
      "USER_ALREADY_EXISTS"
    );
  }

  // 실제 Model은 Mock DB (항상 null 반환)
  const existed = await userModel.findUserByEmail(email);

  if (existed) {
    throw new AppError(
      "이미 존재하는 이메일입니다",
      400,
      "USER_ALREADY_EXISTS"
    );
  }

  const userId = await userModel.createUser(email, password);

  return { userId, email };
};
