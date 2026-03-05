import { IsEmail, IsNotEmpty, Matches, MinLength } from "class-validator";

export class RegisterUserDto {
  @IsEmail({}, { message: "Некорректный формат e-mail" })
  @IsNotEmpty({ message: "E-mail обязателен" })
  email!: string;

  @IsNotEmpty({ message: "Имя обязательно" })
  name!: string;

  @IsNotEmpty({ message: "Пароль обязателен" })
  @MinLength(6, { message: "Пароль должен быть не короче 6 символов" })
  @Matches(/^[A-Za-z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]+$/, {
    message: "Пароль должен содержать только латинские символы"
  })
  password!: string;
}

