import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./user.entity";
import { RegisterUserDto } from "./dto/register-user.dto";
import { hash } from "bcryptjs";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>
  ) {}

  async registerUser(dto: RegisterUserDto): Promise<Pick<User, "id" | "email" | "name" | "createdAt">> {
    const existing = await this.usersRepository.findOne({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException({
        errors: { email: "Пользователь с таким e-mail уже существует" }
      });
    }

    const passwordHash = await hash(dto.password, 10);

    const user = this.usersRepository.create({
      email: dto.email,
      name: dto.name,
      passwordHash
    });

    const saved = await this.usersRepository.save(user);
    const { id, email, name, createdAt } = saved;
    return { id, email, name, createdAt };
  }

  async getUsers(): Promise<Pick<User, "id" | "email" | "name" | "createdAt">[]> {
    const users = await this.usersRepository.find({
      order: { createdAt: "DESC" }
    });
    return users.map((u) => ({
      id: u.id,
      email: u.email,
      name: u.name,
      createdAt: u.createdAt
    }));
  }

  async deleteUser(id: number): Promise<boolean> {
    const result = await this.usersRepository.delete(id);
    return !!result.affected && result.affected > 0;
  }
}

