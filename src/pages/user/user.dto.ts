import { IsString, MinLength, MaxLength, IsNotEmpty } from 'class-validator';
import { Expose } from 'class-transformer';

export class CreateUserDto {
  @IsString()
  @MinLength(4, { message: '用户名不能少于4个字符' })
  @MaxLength(10, { message: '用户名不能超过10个字符' })
  @IsNotEmpty({ message: '用户名不能为空' })
  username: string;

  @IsString()
  @MinLength(8, { message: '密码不能少于8个字符' })
  @MaxLength(20, { message: '密码不能超过20个字符' })
  @IsNotEmpty({ message: '密码不能为空' })
  password: string;
}

export class UserResponseDto {
  @Expose()
  id: number;

  @Expose()
  username: string;

  @Expose()
  email?: string;

  @Expose()
  gender?: number;

  @Expose()
  age?: number;

  @Expose()
  avatar?: string;

  @Expose()
  mobile?: string;

  @Expose()
  loginStatus?: number;

  @Expose()
  createdAt?: Date;

  @Expose()
  updatedAt?: Date;

  @Expose()
  role?: number;
}

export class UserJwtTokenDto {
  @Expose()
  access_token: string;
}

export class UserLogoutResponseDto {
  @Expose()
  isLogout: boolean;
}
