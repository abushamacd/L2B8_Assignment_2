import {
  type ErrorRequestHandler,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import config from "../config/env";
import { ZodError } from "zod";
import type { IErrorMessage } from "../interface/error";
import { handleZodError } from "../errorFormating/handleZodError";
import { AppError } from "../errorFormating/appError";

export const globalErrorHandler: ErrorRequestHandler = (
  error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode = 400;
  let message = "Something went wrong";
  let errorMessage: IErrorMessage[] = [];

  // Check
  if (error instanceof ZodError) {
    const simplifiedError = handleZodError(error);
    statusCode = simplifiedError.statusCode;
    message = simplifiedError.message;
    errorMessage = simplifiedError.errorMessage;
  } else if (error instanceof AppError) {
    statusCode = error?.statusCode;
    message = error?.message;
    errorMessage = error?.message
      ? [
          {
            path: "",
            message: error?.message,
          },
        ]
      : [];
  } else if (error instanceof Error) {
    message = error?.message;
    errorMessage = error?.message
      ? [
          {
            path: "",
            message: error?.message,
          },
        ]
      : [];
  }

  // Return Response
  res.status(statusCode).send({
    success: false,
    message,
    errorMessage,
  });
};
