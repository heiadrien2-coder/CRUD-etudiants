export interface JwtPayload {
  userId: string;
  email: string;
  role?: string;
}

export interface AuthenticatedRequestUser {
  userId: string;
  email: string;
  role?: string;
}
