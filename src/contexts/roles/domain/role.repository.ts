import { Role } from "./role";
import { PaginatedResult } from "../../shared/domain/paginated-result";

export interface RoleFilter {
	page?: number;
	limit?: number;
	name?: string;
}

export abstract class RoleRepository {
	abstract createRole(role: Role): Promise<Role>;
	abstract findAll(filter?: RoleFilter): Promise<PaginatedResult<Role>>;
	abstract findById(id: string): Promise<Role | null>;
	abstract updateRole(id: string, role: Role): Promise<Role>;
	abstract deleteRole(id: string): Promise<void>;
}
