import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './pages/user/user.module';
import { CsrfModule } from './pages/csrf/csrf.module';
import { DatabaseModule } from './commons/database/database.module';
import { LoggerModule } from './logger/logger.module';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LoggingInterceptor } from './logger/logging.interceptor';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // 启用全局配置
    DatabaseModule,
    CsrfModule,
    UserModule,
    LoggerModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}
