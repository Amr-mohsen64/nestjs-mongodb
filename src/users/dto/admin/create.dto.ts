import { IsEmail, IsEnum, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'First name must be a string' })
  @MinLength(2, { message: 'First name must be at least 2 characters long' })
  firstName: string;

  @IsString({ message: 'Last name must be a string' })
  @MaxLength(50, { message: 'Last name must be at most 50 characters long' })
  lastName: string;
  @IsEmail({}, { message: 'Email must be a valid email address' })
  email: string;

  @IsEnum(['admin', 'manager', 'user'], { message: 'Role must be either admin, manager, or user' })
  role: string;
}
