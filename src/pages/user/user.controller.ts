import {
  Controller,
  Post,
  Body,
  UseGuards,
  Headers,
  UnauthorizedException,
} from '@nestjs/common';
import { UserService } from './user.service';
import {
  CreateUserDto,
  UserResponseDto,
  UserJwtTokenDto,
  UserLogoutResponseDto,
} from './user.dto';
import { AuthGuard } from 'src/commons/guards/jwt-auth.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(AuthGuard)
  @Post('info')
  getUserInfo(): Promise<UserResponseDto[]> {
    return this.userService.findAll();
  }

  @Post('register')
  async register(@Body() createUser: CreateUserDto): Promise<UserResponseDto> {
    return this.userService.create(createUser);
  }

  @Post('login')
  async login(@Body() loginInfo: CreateUserDto): Promise<UserJwtTokenDto> {
    return this.userService.validateUser(
      loginInfo.username,
      loginInfo.password,
    );
  }

  @Post('logout')
  @UseGuards(AuthGuard)
  async logout(
    @Headers('authorization') authHeader: string,
  ): Promise<UserLogoutResponseDto> {
    // 从header获取token
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('未提供有效的token');
    }

    const token = authHeader.split(' ')[1];

    // 调用service层的logout方法
    const response = await this.userService.logout(token);

    return response;
  }
}
