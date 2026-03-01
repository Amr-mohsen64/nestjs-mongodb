import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { UsersService } from '../../services/admin/users.service';
import { User } from '../../interfaces/user.model';
import { UpdateUserDto } from '../../dto/admin/updateUser.dto';
import { Roles } from '../../guards/roles.decorator';
import { UserGuard } from 'src/users/guards/user.guards';
import { CreateUserDto } from 'src/users/dto/admin/create.dto';

@UseGuards(UserGuard)
@Controller('user')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  //@desc get all users
  // @route GET /users
  // @access [admin,manager]
  @Roles(['admin', 'manager'])
  @Get()
  findAll(): Promise<User[]> {
    return this.usersService.getAllUsers();
  }

  @Roles(['admin', 'manager'])
  @Get(':id')
  findOne(@Param('id') id: string): Promise<User> {
    return this.usersService.getUserById(id) as Promise<User>;
  }

  @Roles(['admin'])
  @Post()
  create(
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    createUserDto: CreateUserDto,
  ): Promise<User> {
    return this.usersService.create(createUserDto);
  }

  @Roles(['admin', 'manager'])
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    updateUserDto: UpdateUserDto,
  ): Promise<User> {
    return this.usersService.update(id, updateUserDto);
  }
}
