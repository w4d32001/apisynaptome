import { Injectable } from "@nestjs/common";
import { PrimitiveRole } from "../../domain/role";
import { RoleRepository } from "../../domain/role.repository";
import { RoleFilterDto } from "./role-filter.dto";
import { PaginatedResult } from "../../../shared/domain/paginated-result";

@Injectable()
export class GetAllRolesUseCase {
	constructor(private readonly roleRepository: RoleRepository) {}

	async execute(filter?: RoleFilterDto): Promise<PaginatedResult<PrimitiveRole>> {
		const result = await this.roleRepository.findAll(filter);
		return {
			...result,
			items: result.items.map(role => role.toValueObject()),
		};
	}
}
