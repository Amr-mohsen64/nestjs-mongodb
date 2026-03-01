import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { UsersController } from './controllers/admin/users.controller';
import { usersProviders } from './providers/user.provider';
import { UsersService } from './services/admin/users.service';
import { JwtModule } from '@nestjs/jwt';
import {
  AuthSignInController,
  AuthSignUpController,
} from './controllers/auth/auth.controller';
import { AuthService } from './services/auth/auth.service';

@Module({
  imports: [
    DatabaseModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [UsersController, AuthSignInController, AuthSignUpController],
  providers: [UsersService, AuthService, ...usersProviders],
  exports: [UsersService, AuthService, ...usersProviders],
})
export class UsersModule {}
