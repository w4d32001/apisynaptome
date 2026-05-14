import { Injectable, NotFoundException } from "@nestjs/common";
import { UserRepository } from "../../domain/user.repository";

@Injectable()
export class DeleteUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(id: string): Promise<void> {
		const existingUser = await this.userRepository.findUserById(id);
		
		if (!existingUser) {
			throw new NotFoundException(`User with id ${id} not found`);
		}

		await this.userRepository.deleteUser(id);
	}
}
