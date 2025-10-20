import { Injectable, LoggerService as LoggerServiceBase } from '@nestjs/common';
import * as winston from 'winston';
import { Request } from 'express';
import { loggerConfig } from './logger.config';

@Injectable()
export class LoggerService implements LoggerServiceBase {
  private readonly logger: winston.Logger;

  constructor() {
    this.logger = winston.createLogger(loggerConfig);
  }

  log(message: string, context?: string) {
    this.logger.info(message, { context });
  }

  error(message: string, trace: string, context?: string) {
    this.logger.error(message, { trace, context });
  }

  warn(message: string, context?: string) {
    this.logger.warn(message, { context });
  }

  debug(message: string, context?: string) {
    this.logger.debug(message, { context });
  }

  verbose(message: string, context?: string) {
    this.logger.verbose(message, { context });
  }

  http(message: string, req: Request, context?: string) {
    const meta = {
      context,
      method: req.method,
      url: req.originalUrl,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      userId: (req as any).user?.id || null,
    };
    this.logger.http(message, meta);
  }

  logWithMeta(level: string, message: string, meta: any) {
    this.logger.log(level, message, meta);
  }
}
