import { Injectable } from '@nestjs/common';
import { UserRepository } from '../../domain/user.repository';
import { User, PrimitiveUser } from '../../domain/user';

export interface SyncUserInput {
	id: string;
	name: string;
	email: string;
}

@Injectable()
export class SyncUserUseCase {
	constructor(private readonly userRepository: UserRepository) { }

	async execute(input: SyncUserInput): Promise<{ user: PrimitiveUser }> {
		const existing = await this.userRepository.findUserById(input.id);

		if (existing) {
			const current = existing.toValueObject();
			const changed =
				current.name !== input.name || current.email !== input.email;

			if (changed) {
				const updated = await this.userRepository.updateUser(
					input.id,
					User.create({ ...current, name: input.name, email: input.email }),
				);
				return { user: updated.toValueObject() };
			}

			return { user: current };
		}

		const newUser = User.create(input);
		const saved = await this.userRepository.createUser(newUser);
		return { user: saved.toValueObject() };
	}
}
