import { Injectable } from "@nestjs/common";
import { PrimitiveUser } from "../../domain/user";
import { UserRepository } from "../../domain/user.repository";

@Injectable()
export class GetAllUsersUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(): Promise<{ users: PrimitiveUser[] }> {
		const users = await this.userRepository.findAll();
		return { users: users.map(user => user.toValueObject()) };
	}
}
