export type IApiRes<T> = {
  success: boolean;
  message?: string | null;
  data?: T | null;
};
