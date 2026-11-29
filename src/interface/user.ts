import type { ENUM_USER_ROLE } from "../enums/user";

export interface IUser {
  name: string;
  email: string;
  role: ENUM_USER_ROLE.ATTENDEE | ENUM_USER_ROLE.ORGANIZER;
  password: string;
}

export type IUserRes = Omit<IUser, "password">;
