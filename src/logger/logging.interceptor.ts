import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request } from 'express';
import { LoggerService } from './logger.service';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: LoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();
    const httpContext = context.switchToHttp();
    const request = httpContext.getRequest<Request>();

    // 记录请求开始
    this.logger.http('Request started', request, context.getClass().name);

    return next.handle().pipe(
      tap({
        next: () => {
          // 请求成功完成
          const responseTime = Date.now() - now;
          const response = httpContext.getResponse();

          this.logger.log(
            `Request completed: ${response.statusCode} | ${responseTime}ms`,
            context.getClass().name,
          );

          this.logger.http(
            'Request completed',
            request,
            context.getClass().name,
          );
        },
        error: (error) => {
          // 请求出错
          const responseTime = Date.now() - now;

          this.logger.error(
            `Request failed: ${error.message} | ${responseTime}ms`,
            error.stack,
            context.getClass().name,
          );

          this.logger.http('Request failed', request, context.getClass().name);
        },
      }),
    );
  }
}
