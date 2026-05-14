import { Role } from "./role";

export abstract class RoleRepository {
	abstract createRole(role: Role): Promise<Role>;
	abstract findAll(): Promise<Role[]>;
	abstract findById(id: string): Promise<Role | null>;
	abstract updateRole(id: string, role: Role): Promise<Role>;
	abstract deleteRole(id: string): Promise<void>;
}
