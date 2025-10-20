import { Request, Response, NextFunction } from 'express';
import { doubleCsrfProtection } from '../utils/csrf';

// 创建可配置的CSRF中间件
export const createCsrfMiddleware = () => {
  return (req: Request, res: Response, next: NextFunction) => {
    // 排除不需要CSRF验证的路由
    const excludedPaths = [
      '/csrf/token',
      '/api/user/register',
      '/api/user/login',
    ];

    // 检查当前路径是否在排除列表中
    const isExcluded = excludedPaths.some((path) => {
      if (path.endsWith('*')) {
        const basePath = path.slice(0, -1);
        return req.path.startsWith(basePath);
      }
      return req.path === path;
    });

    if (isExcluded) return next();

    // 应用CSRF保护
    doubleCsrfProtection(req, res, next);
  };
};
