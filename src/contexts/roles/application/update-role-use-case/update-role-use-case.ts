import { Injectable, NotFoundException } from "@nestjs/common";
import { PrimitiveRole, Role } from "../../domain/role";
import { RoleRepository } from "../../domain/role.repository";

export class UpdateRoleDto {
	name?: string;
	description?: string;
}

@Injectable()
export class UpdateRoleUseCase {
	constructor(private readonly roleRepository: RoleRepository) {}

	async execute(id: string, dto: UpdateRoleDto): Promise<{ role: PrimitiveRole }> {
		const existingRole = await this.roleRepository.findById(id);
		
		if (!existingRole) {
			throw new NotFoundException(`Role with id ${id} not found`);
		}

		const primitive = existingRole.toValueObject();
		const updatedRole = Role.create({
			id: primitive.id,
			name: dto.name ?? primitive.name,
			description: dto.description ?? primitive.description,
		});

		const savedRole = await this.roleRepository.updateRole(id, updatedRole);
		return { role: savedRole.toValueObject() };
	}
}
