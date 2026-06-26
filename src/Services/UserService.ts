import { CreateUserDto, User } from '../Models/User';
import { IUserRepository } from '../Repositories/IUserRepository';

export class UserService {
  constructor(private userRepository: IUserRepository) {}

  register(dto: CreateUserDto): User {
    const existing = this.userRepository.findByEmail(dto.email);
    if (existing) {
      throw new Error(`Email ${dto.email} already registered`);
    }
    return this.userRepository.create(dto);
  }

  getById(id: string): User | undefined {
    return this.userRepository.findById(id);
  }

  getAll(): User[] {
    return this.userRepository.findAll();
  }
}
