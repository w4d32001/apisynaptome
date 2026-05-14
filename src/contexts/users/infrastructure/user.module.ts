import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "./database/entities/user.entity";
import { TypeOrmUserRepository } from "./database/repositories/typeorm-user.repository";
import { UserRepository } from "../domain/user.repository";
import { CreateUserUseCase } from "../application/create-user-use-case/create-user-use-case";
import { GetAllUsersUseCase } from "../application/get-all-users-use-case/get-all-users-use-case";
import { GetUserByIdUseCase } from "../application/get-user-by-id-use-case/get-user-by-id-use-case";
import { UpdateUserUseCase } from "../application/update-user-use-case/update-user-use-case";
import { DeleteUserUseCase } from "../application/delete-user-use-case/delete-user-use-case";
import { SyncUserUseCase } from "../application/sync-user-use-case/sync-user-use-case";
import { UserController } from "./http/user.controller";

@Module({
	imports: [TypeOrmModule.forFeature([UserEntity])],
	controllers: [UserController],
	providers: [
		{
			provide: UserRepository,
			useClass: TypeOrmUserRepository,
		},
		CreateUserUseCase,
		GetAllUsersUseCase,
		GetUserByIdUseCase,
		UpdateUserUseCase,
		DeleteUserUseCase,
		SyncUserUseCase,
	],
	exports: [UserRepository],
})
export class UserModule {}
