// src/auth/csrf.service.ts
import { Injectable } from '@nestjs/common';
import { Request, Response } from 'express';
import { generateCsrfToken } from '../../commons/utils/csrf';

@Injectable()
export class CsrfService {
  /**
   * 生成新的CSRF token
   */
  generateToken(req: Request, res: Response): string {
    return generateCsrfToken(req, res);
  }
}
