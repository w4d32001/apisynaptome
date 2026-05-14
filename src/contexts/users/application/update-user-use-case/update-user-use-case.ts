import { Injectable, NotFoundException } from "@nestjs/common";
import { PrimitiveUser, User } from "../../domain/user";
import { UserRepository } from "../../domain/user.repository";
import { UpdateUserDto } from "./update-user.dto";

@Injectable()
export class UpdateUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(id: string, dto: UpdateUserDto): Promise<{ user: PrimitiveUser }> {
		const existingUser = await this.userRepository.findUserById(id);
		
		if (!existingUser) {
			throw new NotFoundException(`User with id ${id} not found`);
		}

		const primitive = existingUser.toValueObject();
		const updatedUser = User.create({
			id: primitive.id,
			name: dto.name ?? primitive.name,
			email: dto.email ?? primitive.email,
			password: dto.password ?? primitive.password,
			role_id: dto.role_id !== undefined ? dto.role_id : primitive.role_id,
		});

		const savedUser = await this.userRepository.updateUser(id, updatedUser);

		return { user: savedUser.toValueObject() };
	}
}
