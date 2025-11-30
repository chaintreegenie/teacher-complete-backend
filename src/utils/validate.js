const { body, validationResult } = require("express-validator");
const AppError = require("./AppError");

exports.signupValidator = [
  body("email")
    .isEmail()
    .withMessage("이메일 형식이 잘못되었습니다"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("비밀번호는 6자 이상 입력해주세요"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {

      const first = errors.array()[0];

      let code = "VALIDATION_ERROR";

      // ★ message가 아니라 'path'(필드명) 기준으로 에러코드 판단
      switch (first.path) {
        case "email":
          code = "EMAIL_INVALID";
          break;
        case "password":
          code = "PASSWORD_TOO_SHORT";
          break;
      }

      throw new AppError(first.msg, 400, code);
    }

    next();
  }
];
