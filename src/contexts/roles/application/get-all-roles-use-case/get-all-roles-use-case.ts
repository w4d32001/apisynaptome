import { Injectable } from "@nestjs/common";
import { PrimitiveRole } from "../../domain/role";
import { RoleRepository } from "../../domain/role.repository";

@Injectable()
export class GetAllRolesUseCase {
	constructor(private readonly roleRepository: RoleRepository) {}

	async execute(): Promise<{ roles: PrimitiveRole[] }> {
		const roles = await this.roleRepository.findAll();
		return { roles: roles.map(role => role.toValueObject()) };
	}
}
