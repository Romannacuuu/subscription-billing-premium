import { Request, Response } from 'express';
import { UserService } from '../Services/UserService';
import { CreateUserDto } from '../Models/User';
import { paramId } from '../Utils/paramId';

export class UserController {
  constructor(private userService: UserService) {}

  register = (req: Request, res: Response): void => {
    try {
      const dto: CreateUserDto = req.body;
      if (!dto.name || !dto.email) {
        res.status(400).json({ error: 'name and email are required' });
        return;
      }
      const user = this.userService.register(dto);
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  getById = (req: Request, res: Response): void => {
    const user = this.userService.getById(paramId(req.params.id));
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json(user);
  };

  getAll = (_req: Request, res: Response): void => {
    res.json(this.userService.getAll());
  };
}
