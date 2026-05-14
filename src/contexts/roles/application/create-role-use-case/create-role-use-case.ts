import { Injectable } from "@nestjs/common";
import { PrimitiveRole, Role } from "../../domain/role";
import { RoleRepository } from "../../domain/role.repository";
import { CreateRoleDto } from "./create-role.dto";

@Injectable()
export class CreateRoleUseCase {
	constructor(private readonly roleRepository: RoleRepository) {}

	async execute(dto: CreateRoleDto): Promise<{ role: PrimitiveRole }> {
		const role = Role.create(dto);
		const savedRole = await this.roleRepository.createRole(role);
		return { role: savedRole.toValueObject() };
	}
}
