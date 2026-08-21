import { NextFunction, Request, Response } from 'express';

import { verifyAccessToken } from '../utils/jwtUtils';
import { AuthenticatedRequestUser } from '../types/jwtPayload';

export interface AuthenticatedRequest extends Request {
  user?: AuthenticatedRequestUser;
}

export function authenticateRequest(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Token manquant ou mal forme' });
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verifyAccessToken(token);

    req.user = {
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    };

    next();
  } catch (error) {
    res.status(403).json({ message: 'Token invalide ou expire' });
  }
}
