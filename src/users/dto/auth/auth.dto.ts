import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class SignInDto {
  @IsString({ message: 'email must be a string' })
  @IsEmail({}, { message: 'email must be a valid email address' })
  email: string;

  @IsString({ message: 'password must be a string' })
  @MinLength(6, { message: 'password must be at least 6 characters long' })
  @MaxLength(20, { message: 'password must be at most 20 characters long' })
  password: string;
}

export class SignUpDto {
  @IsString({ message: 'email must be a string' })
  @IsEmail({}, { message: 'email must be a valid email address' })
  email: string;

  @IsString({ message: 'password must be a string' })
  @MinLength(6, { message: 'password must be at least 6 characters long' })
  @MaxLength(20, { message: 'password must be at most 20 characters long' })
  password: string;

  @IsString({ message: 'firstName must be a string' })
  firstName: string;
  @IsString({ message: 'lastName must be a string' })
  lastName: string;

  @IsString({ message: 'role must be a string' })
  role: string;
}
