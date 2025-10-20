import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  BeforeInsert,
  BeforeUpdate,
  CreateDateColumn,
} from 'typeorm';
import { hash } from 'bcrypt';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, select: false, nullable: true, default: null })
  openid: string;

  @Column({ length: 50, unique: true })
  username: string;

  // 最大20位
  // select: false 查询时默认不返回密码
  @Column({ length: 100, select: false, nullable: false })
  password: string;

  // 插入前自动加密密码
  // 修复方法绑定 - 使用箭头函数保留 this 上下文
  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    // 检查密码是否存在
    if (!this.password) return;

    try {
      if (!hash) {
        throw new Error('bcrypt is not properly initialized');
      }

      const saltRounds = 10;
      this.password = await hash(this.password, saltRounds);
      console.log('Password hashed successfully');
    } catch (error) {
      console.error('Password hashing failed:', error);
      throw new Error('Password hashing failed');
    }
  }

  @Column({ length: 100, unique: true, nullable: true, default: null })
  email: string;

  // 性别 枚举：0-未知，1-男，2-女
  @Column({ default: 0 })
  gender: number;

  // 年龄
  @Column({ default: 0 })
  age: number;

  // 头像
  @Column({ length: 255, nullable: true, default: null })
  avatar: string;

  // 手机号
  @Column({ length: 11, nullable: true, default: null })
  mobile: string;

  // 角色 0-普通角色
  @Column({ default: 0 })
  role: number;

  // 登录状态 0-未登录，1-已登录
  @Column({ default: 0, name: 'login_status' })
  loginStatus: number;

  // 注册时间
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP(6)',
    name: 'created_at', // 数据库列名使用蛇形命名
  })
  createdAt: Date;

  // 更新时间
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP(6)',
    name: 'updated_at', // 数据库列名使用蛇形命名
  })
  updatedAt: Date;
}
