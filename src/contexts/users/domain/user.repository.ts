import { User } from "./user";
import { PaginatedResult } from "../../shared/domain/paginated-result";

export interface UserFilter {
	page?: number;
	limit?: number;
	name?: string;
	email?: string;
	role_id?: string;
}

export abstract class UserRepository {
	abstract createUser(user: User): Promise<User>;
	abstract findAll(filter?: UserFilter): Promise<PaginatedResult<User>>;
	abstract findUserById(id: string): Promise<User | null>;
	abstract findUserByEmail(email: string): Promise<User | null>;	
	abstract updateUser(id: string, user: User): Promise<User>;
	abstract deleteUser(id: string): Promise<void>;
}