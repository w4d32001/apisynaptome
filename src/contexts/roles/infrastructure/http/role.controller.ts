import { Controller, Post, Body, Get, Param, Put, Delete, HttpCode, HttpStatus, Query } from "@nestjs/common";
import { CreateRoleUseCase } from "../../application/create-role-use-case/create-role-use-case";
import { GetAllRolesUseCase } from "../../application/get-all-roles-use-case/get-all-roles-use-case";
import { GetRoleByIdUseCase } from "../../application/get-role-by-id-use-case/get-role-by-id-use-case";
import { UpdateRoleUseCase } from "../../application/update-role-use-case/update-role-use-case";
import { DeleteRoleUseCase } from "../../application/delete-role-use-case/delete-role-use-case";
import { CreateRoleDto } from "../../application/create-role-use-case/create-role.dto";
import { UpdateRoleDto } from "../../application/update-role-use-case/update-role-use-case";
import { RoleFilterDto } from "../../application/get-all-roles-use-case/role-filter.dto";

@Controller("roles")
export class RoleController {
	constructor(
		private readonly createRoleUseCase: CreateRoleUseCase,
		private readonly getAllRolesUseCase: GetAllRolesUseCase,
		private readonly getRoleByIdUseCase: GetRoleByIdUseCase,
		private readonly updateRoleUseCase: UpdateRoleUseCase,
		private readonly deleteRoleUseCase: DeleteRoleUseCase,
	) {}

	@Post()
	async create(@Body() dto: CreateRoleDto) {
		return this.createRoleUseCase.execute(dto);
	}

	@Get()
	async findAll(@Query() filter: RoleFilterDto) {
		return this.getAllRolesUseCase.execute(filter);
	}

	@Get(":id")
	async findOne(@Param("id") id: string) {
		return this.getRoleByIdUseCase.execute(id);
	}

	@Put(":id")
	async update(@Param("id") id: string, @Body() dto: UpdateRoleDto) {
		return this.updateRoleUseCase.execute(id, dto);
	}

	@Delete(":id")
	@HttpCode(HttpStatus.NO_CONTENT)
	async remove(@Param("id") id: string) {
		await this.deleteRoleUseCase.execute(id);
	}
}
