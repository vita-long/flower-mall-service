import { doubleCsrf } from 'csrf-csrf';
import { Request } from 'express';

// 创建并导出 CSRF 工具
export const csrfProtection = doubleCsrf({
  getSecret: () => process.env.CSRF_SECRET || 'fallbackSecretForDev',
  getSessionIdentifier: (req: Request & { session?: { id: string } }) =>
    req.session?.id || '',
  cookieName: 'x-csrf-token',
  cookieOptions: {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
  },
  size: 64,
});

// 导出生成和验证方法
export const { generateCsrfToken } = csrfProtection;
export const { doubleCsrfProtection } = csrfProtection;
