import { type Request, type Response } from "express";
import { sendRes } from "../../utils/sendRes";
import { tryCatch } from "../../utils/tryCatch";

export const signUp = tryCatch(async (req: Request, res: Response) => {
  console.log(req.body);
});
