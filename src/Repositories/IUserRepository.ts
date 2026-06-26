import { User, CreateUserDto } from '../Models/User';

export interface IUserRepository {
  create(dto: CreateUserDto): User;
  findById(id: string): User | undefined;
  findByEmail(email: string): User | undefined;
  findAll(): User[];
  update(id: string, data: Partial<User>): User | undefined;
  delete(id: string): boolean;
}
