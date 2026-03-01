import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { SignInDto, SignUpDto } from 'src/users/dto/auth/auth.dto';
import { User } from 'src/users/interfaces/user.model';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @Inject('USER_MODEL') private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  async signIn(body: SignInDto): Promise<any> {
    const { email, password } = body;
    const user = await this.userModel.findOne({ email }).exec();
    if (!user) throw new NotFoundException('Invalid email or password');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      throw new NotFoundException('Invalid email or password');

    const payload = { email: user.email, role: user.role };
    const token = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET,
    });
    return {
      data: user,
      token,
    };
  }

  async signUp(body: SignUpDto): Promise<any> {
    const payload = {
      ...body,
      role: 'user',
    };
    payload.password = await this.hashPassword(payload.password);
    const user = await this.userModel.create(payload);

    const token = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET,
    });
    return {
      data: user,
      token,
    };
  }

  async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    password = await bcrypt.hash(password, saltRounds);
    return password;
  }
}
