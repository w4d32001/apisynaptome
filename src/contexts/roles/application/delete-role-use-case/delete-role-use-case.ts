import { Injectable, NotFoundException } from "@nestjs/common";
import { RoleRepository } from "../../domain/role.repository";

@Injectable()
export class DeleteRoleUseCase {
	constructor(private readonly roleRepository: RoleRepository) {}

	async execute(id: string): Promise<void> {
		const existingRole = await this.roleRepository.findById(id);
		
		if (!existingRole) {
			throw new NotFoundException(`Role with id ${id} not found`);
		}

		await this.roleRepository.deleteRole(id);
	}
}
