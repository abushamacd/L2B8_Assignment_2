import { ZodError } from "zod";
import { type IErrorMessage } from "../interface/error";
import { type IErrorResponse } from "../interface/common";

export const handleZodError = (err: ZodError): IErrorResponse => {
  const errors: IErrorMessage[] = err.issues.map((issue) => {
    return {
      path: issue?.path[issue.path.length - 1],
      message: issue?.message,
    };
  });
  return {
    statusCode: 500,
    message: "Zod Validation Error",
    errorMessage: errors,
  };
};
