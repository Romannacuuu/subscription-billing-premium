import { v4 as uuidv4 } from 'uuid';
import { User, CreateUserDto } from '../Models/User';
import { IUserRepository } from './IUserRepository';
import { DatabaseConnection } from '../Config/DatabaseConnection';

export class UserRepository implements IUserRepository {
  private db = DatabaseConnection.getInstance();

  create(dto: CreateUserDto): User {
    const user: User = {
      id: uuidv4(),
      name: dto.name,
      email: dto.email,
      notificationPreference: dto.notificationPreference ?? 'email',
      isPremium: false,
      createdAt: new Date(),
    };
    this.db.getStore().users.set(user.id, user);
    return user;
  }

  findById(id: string): User | undefined {
    return this.db.getStore().users.get(id);
  }

  findByEmail(email: string): User | undefined {
    return Array.from(this.db.getStore().users.values()).find(
      (u) => u.email === email
    );
  }

  findAll(): User[] {
    return Array.from(this.db.getStore().users.values());
  }

  update(id: string, data: Partial<User>): User | undefined {
    const user = this.findById(id);
    if (!user) return undefined;
    const updated = { ...user, ...data, id: user.id };
    this.db.getStore().users.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.db.getStore().users.delete(id);
  }
}
