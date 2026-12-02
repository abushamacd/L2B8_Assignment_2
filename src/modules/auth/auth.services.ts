import bcrypt from "bcryptjs";
import type { IUser, IUserRes } from "../../interface/user";
import { checkEmail, createUser, logInRepo } from "./auth.repository";
import type { IAuthSignin, ILoginData } from "./auth.interfaces";
import { AppError } from "../../errorFormating/appError";
import config from "../../config/env";
import jwt, { type JwtPayload } from "jsonwebtoken";

// User sign up
export const signUpService = async (payload: IUser): Promise<IUserRes> => {
  const hasEmail = await checkEmail(payload?.email);

  if (hasEmail?.email === payload?.email) {
    throw new AppError("Email already registered");
  }

  const hashPassword = await bcrypt.hash(payload?.password, 10);
  payload.password = hashPassword;
  const result = await createUser(payload);

  return result;
};

// User login
export const signInService = async (
  payload: IAuthSignin,
): Promise<ILoginData> => {
  // existency check
  const user = await logInRepo(payload);

  if (!user) {
    throw new AppError("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(payload?.password, user.password);
  if (!isMatch) {
    throw new AppError("Invalid email or password");
  }

  const jwtPayload = {
    id: user.id,
    role: user.role,
  };

  const token = jwt.sign(jwtPayload, config.jwt_secret, {
    expiresIn: "7d",
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};
