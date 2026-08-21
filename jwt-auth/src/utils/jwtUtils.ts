import jwt from 'jsonwebtoken';

import { appConfig } from '../config/env';
import { JwtPayload } from '../types/jwtPayload';

export function generateAccessToken(payload: JwtPayload): string {
  const options: jwt.SignOptions = {
    expiresIn: appConfig.jwtAccessExpiresIn as jwt.SignOptions['expiresIn'],
  };

  return jwt.sign(payload, appConfig.jwtAccessSecret, options);
}

export function generateRefreshToken(payload: JwtPayload): string {
  const options: jwt.SignOptions = {
    expiresIn: appConfig.jwtRefreshExpiresIn as jwt.SignOptions['expiresIn'],
  };

  return jwt.sign(payload, appConfig.jwtRefreshSecret, options);
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, appConfig.jwtAccessSecret) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, appConfig.jwtRefreshSecret) as JwtPayload;
}

export function decodeToken(token: string): JwtPayload | null {
  const decoded = jwt.decode(token);

  if (!decoded || typeof decoded === 'string') {
    return null;
  }

  return decoded as JwtPayload;
}
