import bcrypt from 'bcrypt';

import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwtUtils';

interface StoredUser {
  userId: string;
  email: string;
  passwordHash: string;
  role: string;
}

const userStore: StoredUser[] = [];

let nextUserId = 1;

export async function registerUser(email: string, password: string) {
  const existingUser = userStore.find((user) => user.email === email);

  if (existingUser) {
    throw new Error('Un utilisateur avec cet email existe deja');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const newUser: StoredUser = {
    userId: String(nextUserId++),
    email,
    passwordHash,
    role: 'user',
  };

  userStore.push(newUser);

  return { userId: newUser.userId, email: newUser.email };
}

export async function loginUser(email: string, password: string) {
  const user = userStore.find((existing) => existing.email === email);

  if (!user) {
    throw new Error('Identifiants invalides');
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new Error('Identifiants invalides');
  }

  const payload = { userId: user.userId, email: user.email, role: user.role };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  return { accessToken, refreshToken };
}

export function refreshUserToken(refreshToken: string) {
  const payload = verifyRefreshToken(refreshToken);

  const newAccessToken = generateAccessToken({
    userId: payload.userId,
    email: payload.email,
    role: payload.role,
  });

  return { accessToken: newAccessToken };
}
