import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Model } from 'mongoose';
import { Types } from 'mongoose';
import { User } from '../../interfaces/user.model';

@Injectable()
export class UsersService {
  constructor(
    @Inject('USER_MODEL')
    private userModel: Model<User>,
  ) {}

  async getAllUsers(): Promise<User[]> {
    return await this.userModel.find().select('-__v').exec();
  }

  async getUserById(id: string): Promise<User | null> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid user id format: ${id}`);
    }
    const user = await this.userModel.findById(id).select('-__v').exec();
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  async create(createUserDto: any): Promise<User> {
    const createdUser = new this.userModel(createUserDto);
    return await createdUser.save();
  }

  async update(id: string, updateUserDto: any): Promise<User> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid user id format: ${id}`);
    }
    const updatedUser = await this.userModel
      .findByIdAndUpdate(id, updateUserDto, { new: true })
      .select('-__v')
      .exec();
    if (!updatedUser) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return updatedUser;
  }
}
