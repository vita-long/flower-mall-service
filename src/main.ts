import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { TransformInterceptor } from './commons/interceptors/transform.interceptor';
import { AllExceptionsFilter } from './commons/filters/exception.filter';
import helmet from 'helmet';
import { ValidationPipe } from '@nestjs/common';
import * as cookieParser from 'cookie-parser';
import { createCsrfMiddleware } from './commons/middleware/csrf.middleware';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: false, // 禁用默认日志
  });

  // 使用 winston 日志
  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));

  // 注册全局拦截器
  app.useGlobalInterceptors(new TransformInterceptor());

  // 注册全局异常过滤器
  app.useGlobalFilters(new AllExceptionsFilter());

  // 启用全局验证管道
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // 安全头
  app.use(helmet());

  app.use(cookieParser());

  // 应用自定义CSRF中间件
  const csrfMiddleware = createCsrfMiddleware();
  app.use(csrfMiddleware);

  // 开启跨域
  app.enableCors();

  // 设置全局前缀
  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
