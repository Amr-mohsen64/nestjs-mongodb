import { IsNumber, IsString } from 'class-validator';

export class CreateOrderDto {
  @IsNumber({}, { message: 'Price must be a number' })
  price: number;
  @IsString({ message: 'Description must be a string' })
  description: string;
  @IsString({ message: 'User ID must be a string' })
  user_id: string;
  @IsString({ message: 'URL Success must be a string' })
  urlSuccess: string;
  @IsString({ message: 'URL Cancel must be a string' })
  urlCancel: string;
  @IsString({ message: 'Email must be a string' })
  email: string;
  @IsString({ message: 'Logo must be a string' })
  logo: string;
}
