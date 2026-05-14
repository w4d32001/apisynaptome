import { Injectable } from "@nestjs/common";
import { PrimitiveUser, User } from "../../domain/user";
import { UserRepository } from "../../domain/user.repository";
import { CreateUserDto } from "./create-user.dto";

@Injectable()
export class CreateUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(dto: CreateUserDto): Promise<{ user: PrimitiveUser}> {
		
		const user = User.create(dto);

		const savedUser = await this.userRepository.createUser(user);

		return { user: savedUser.toValueObject() };
	}
}