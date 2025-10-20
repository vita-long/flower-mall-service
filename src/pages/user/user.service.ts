import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { plainToClass } from 'class-transformer';
import { User } from '../../commons/entities/user.entity';
import { CreateUserDto, UserResponseDto, UserJwtTokenDto } from './user.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UserLogoutResponseDto } from './user.dto';
import { setKey } from '../../commons/utils/redis';
import { REDIS_JWTTOKEN_KEY } from 'src/commons/constants';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}
  // 查询所有用户
  async findAll(): Promise<UserResponseDto[]> {
    return this.userRepository.find();
  }
  // 创建新用户/注册
  async create(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    // 检查用户名是否已存在
    const existingUser = await this.userRepository.findOne({
      where: [{ username: createUserDto.username }],
    });

    if (existingUser) {
      throw new ConflictException('用户名或邮箱已被注册');
    }

    const user = this.userRepository.create(createUserDto);
    const savedUser = await this.userRepository.save(user);

    return plainToClass(UserResponseDto, savedUser, {
      excludeExtraneousValues: true,
    });
  }

  // 验证用户
  async validateUser(
    username: string,
    password: string,
  ): Promise<UserJwtTokenDto> {
    const user = await this.userRepository.findOne({
      where: [{ username }],
      select: ['id', 'username', 'password'],
    });
    if (!user) {
      throw new Error('用户不存在');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('密码错误');
    }

    const payload = { username: user.username, sub: user.id };

    const accessToken = this.jwtService.sign(payload);
    // 存储到redis中
    await setKey(REDIS_JWTTOKEN_KEY, accessToken, 60 * 60);

    return {
      access_token: accessToken,
    };
  }
  // 退出登录
  async logout(token: string): Promise<UserLogoutResponseDto> {
    try {
      // 验证并解析token
      const decoded = this.jwtService.verify(token);
      const userId = decoded.sub;

      // 更新用户登录状态
      await this.userRepository.update(userId, { loginStatus: 0 });

      return {
        isLogout: true,
      };
    } catch (error) {
      throw new UnauthorizedException('无效的token或token已过期');
    }
  }
}
