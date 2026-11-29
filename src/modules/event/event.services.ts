import bcrypt from "bcryptjs";
import type { IUser, IUserRes } from "../../interface/user";
import { signInRepo, signUpRepo } from "./event.repository";
import type { IAuthSignin, ILoginData } from "./event.interfaces";
import { AppError } from "../../errorFormating/appError";
import config from "../../config/env";
import jwt, { type JwtPayload } from "jsonwebtoken";

// sign up service
export const signUpService = async (payload: IUser): Promise<IUserRes> => {
  const hashPassword = await bcrypt.hash(payload?.password, 10);
  payload.password = hashPassword;
  const result = await signUpRepo(payload);

  return result;
};

// sign in service
export const signInService = async (
  payload: IAuthSignin,
): Promise<ILoginData> => {
  // existency check
  const user = await signInRepo(payload);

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
    expiresIn: "1h",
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
