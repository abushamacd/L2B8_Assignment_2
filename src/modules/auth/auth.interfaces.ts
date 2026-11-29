import type { Role } from "../../enums/user";

export type IAuthSignin = {
  email: string;
  password: string;
};

export interface IAuthUser {
  id: number;
  name: string;
  email: string;
  role: "attendee" | "organizer";
}

export interface ILoginData {
  token: string;
  user: IAuthUser;
}

export interface AuthUser {
  id: number;
  role: Role;
}
