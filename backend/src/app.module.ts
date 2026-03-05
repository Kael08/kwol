import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersModule } from "./users/users.module";
import { User } from "./users/user.entity";

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: "postgres",
        host: process.env.DB_HOST || "db",
        port: Number(process.env.DB_PORT) || 5432,
        username: process.env.DB_USER || "kwol",
        password: process.env.DB_PASSWORD || "kwol",
        database: process.env.DB_NAME || "kwol",
        entities: [User],
        synchronize: process.env.NODE_ENV !== "production"
      })
    }),
    UsersModule
  ]
})
export class AppModule {}

