import { Response } from 'express';

import { loginUser, refreshUserToken, registerUser } from '../services/authService';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';

export async function register(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;

    const newUser = await registerUser(email, password);

    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
}

export async function login(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;

    const tokens = await loginUser(email, password);

    res.status(200).json(tokens);
  } catch (error) {
    res.status(401).json({ message: (error as Error).message });
  }
}

export function refresh(req: AuthenticatedRequest, res: Response): void {
  try {
    const { refreshToken } = req.body;

    const newAccessToken = refreshUserToken(refreshToken);

    res.status(200).json(newAccessToken);
  } catch (error) {
    res.status(403).json({ message: 'Refresh token invalide ou expire' });
  }
}

export function profile(req: AuthenticatedRequest, res: Response): void {
  res.status(200).json({ user: req.user });
}
