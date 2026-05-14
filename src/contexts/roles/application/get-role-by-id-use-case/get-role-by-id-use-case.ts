import { Injectable, NotFoundException } from "@nestjs/common";
import { PrimitiveRole } from "../../domain/role";
import { RoleRepository } from "../../domain/role.repository";

@Injectable()
export class GetRoleByIdUseCase {
	constructor(private readonly roleRepository: RoleRepository) {}

	async execute(id: string): Promise<{ role: PrimitiveRole }> {
		const role = await this.roleRepository.findById(id);
		
		if (!role) {
			throw new NotFoundException(`Role with id ${id} not found`);
		}

		return { role: role.toValueObject() };
	}
}
