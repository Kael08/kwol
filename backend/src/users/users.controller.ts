import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post } from "@nestjs/common";
import { UsersService } from "./users.service";
import { RegisterUserDto } from "./dto/register-user.dto";

@Controller("api")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post("register")
  async register(@Body() body: RegisterUserDto) {
    return this.usersService.registerUser(body);
  }

  @Get("users")
  async list() {
    return this.usersService.getUsers();
  }

  @Delete("users/:id")
  async delete(@Param("id") idParam: string) {
    const id = Number(idParam);
    if (Number.isNaN(id)) {
      throw new HttpException("Некорректный идентификатор пользователя", HttpStatus.BAD_REQUEST);
    }

    const deleted = await this.usersService.deleteUser(id);
    if (!deleted) {
      throw new HttpException("Пользователь не найден", HttpStatus.NOT_FOUND);
    }
    return { success: true };
  }
}

