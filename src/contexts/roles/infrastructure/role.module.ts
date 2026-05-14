import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RoleEntity } from "./database/entities/role.entity";
import { TypeOrmRoleRepository } from "./database/repositories/typeorm-role.repository";
import { RoleRepository } from "../domain/role.repository";
import { CreateRoleUseCase } from "../application/create-role-use-case/create-role-use-case";
import { GetAllRolesUseCase } from "../application/get-all-roles-use-case/get-all-roles-use-case";
import { GetRoleByIdUseCase } from "../application/get-role-by-id-use-case/get-role-by-id-use-case";
import { UpdateRoleUseCase } from "../application/update-role-use-case/update-role-use-case";
import { DeleteRoleUseCase } from "../application/delete-role-use-case/delete-role-use-case";
import { RoleController } from "./http/role.controller";

@Module({
	imports: [TypeOrmModule.forFeature([RoleEntity])],
	controllers: [RoleController],
	providers: [
		{
			provide: RoleRepository,
			useClass: TypeOrmRoleRepository,
		},
		CreateRoleUseCase,
		GetAllRolesUseCase,
		GetRoleByIdUseCase,
		UpdateRoleUseCase,
		DeleteRoleUseCase,
	],
	exports: [RoleRepository],
})
export class RoleModule {}
