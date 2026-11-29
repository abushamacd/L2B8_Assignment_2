import bcrypt from "bcryptjs";
import type { IUser, IUserRes } from "../../interface/user";
import { signUpRepo } from "./auth.repository";

// sign up service
export const signUpService = async (payload: IUser) => {
  const hashPassword = await bcrypt.hash(payload?.password, 10);
  payload.password = hashPassword;
  const result = await signUpRepo(payload);

  return result;
};
