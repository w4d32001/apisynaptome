import { Injectable, NotFoundException } from "@nestjs/common";
import { PrimitiveUser } from "../../domain/user";
import { UserRepository } from "../../domain/user.repository";

@Injectable()
export class GetUserByIdUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(id: string): Promise<{ user: PrimitiveUser }> {
		const user = await this.userRepository.findUserById(id);
		
		if (!user) {
			throw new NotFoundException(`User with id ${id} not found`);
		}

		return { user: user.toValueObject() };
	}
}
