import { Controller, Post, Body, Get, Param, Put, Delete, HttpCode, HttpStatus, Query } from "@nestjs/common";
import { CreateUserUseCase } from "../../application/create-user-use-case/create-user-use-case";
import { GetAllUsersUseCase } from "../../application/get-all-users-use-case/get-all-users-use-case";
import { GetUserByIdUseCase } from "../../application/get-user-by-id-use-case/get-user-by-id-use-case";
import { UpdateUserUseCase } from "../../application/update-user-use-case/update-user-use-case";
import { DeleteUserUseCase } from "../../application/delete-user-use-case/delete-user-use-case";
import { CreateUserDto } from "../../application/create-user-use-case/create-user.dto";
import { UpdateUserDto } from "../../application/update-user-use-case/update-user.dto";
import { UserFilterDto } from "../../application/get-all-users-use-case/user-filter.dto";

@Controller("users")
export class UserController {
	constructor(
		private readonly createUserUseCase: CreateUserUseCase,
		private readonly getAllUsersUseCase: GetAllUsersUseCase,
		private readonly getUserByIdUseCase: GetUserByIdUseCase,
		private readonly updateUserUseCase: UpdateUserUseCase,
		private readonly deleteUserUseCase: DeleteUserUseCase,
	) {}

	@Post()
	async create(@Body() dto: CreateUserDto) {
		return this.createUserUseCase.execute(dto);
	}

	@Get()
	async findAll(@Query() filter: UserFilterDto) {
		return this.getAllUsersUseCase.execute(filter);
	}

	@Get(":id")
	async findOne(@Param("id") id: string) {
		return this.getUserByIdUseCase.execute(id);
	}

	@Put(":id")
	async update(@Param("id") id: string, @Body() dto: UpdateUserDto) {
		return this.updateUserUseCase.execute(id, dto);
	}

	@Delete(":id")
	@HttpCode(HttpStatus.NO_CONTENT)
	async remove(@Param("id") id: string) {
		await this.deleteUserUseCase.execute(id);
	}
}
