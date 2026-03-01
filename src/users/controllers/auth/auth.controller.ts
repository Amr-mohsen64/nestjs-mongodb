import { Body, Controller, Post, ValidationPipe } from '@nestjs/common';
import { SignInDto, SignUpDto } from 'src/users/dto/auth/auth.dto';
import { AuthService } from 'src/users/services/auth/auth.service';

@Controller('sign-in')
export class AuthSignInController {
  constructor(private authService: AuthService) {}

  // @desc sign in user
  // @route POST /sign-in
  // @access [admin,manager,user]

  @Post()
  signIn(
    @Body(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    )
    body: SignInDto,
  ) {
    return this.authService.signIn(body);
  }
}

@Controller('sign-up')
export class AuthSignUpController {
  constructor(private authService: AuthService) {}

  // @desc sign up user
  // @route POST /sign-up
  // @access [admin,manager,user]
  @Post()
  signUp(
    @Body(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    )
    body: SignUpDto,
  ) {
    return this.authService.signUp(body);
  }
}
