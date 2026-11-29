import { type Request, type Response } from "express";
import { sendRes } from "../../utils/sendRes";
import { tryCatch } from "../../utils/tryCatch";
import { signUpService } from "./auth.services";
import type { IUser, IUserRes } from "../../interface/user";

// sign up controller
export const signUp = tryCatch(async (req: Request, res: Response) => {
  const result = await signUpService(req.body);
  sendRes<IUserRes>(res, {
    success: true,
    message: `Sign up successfully`,
    data: result,
  });
});
