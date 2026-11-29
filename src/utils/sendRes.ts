import { type Response } from "express";

type IApiRes<T> = {
  statusCode: number;
  success: boolean;
  message?: string | null;
  data?: T | null;
};

export const sendRes = <T>(res: Response, data: IApiRes<T>): void => {
  const resData: IApiRes<T> = {
    statusCode: data.statusCode,
    success: data.success,
    message: data.message || null,
    data: data.data || null,
  };
  res.status(data.statusCode).send(resData);
};
