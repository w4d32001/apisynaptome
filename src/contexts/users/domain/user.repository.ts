import { User } from "./user";

export abstract class UserRepository {
	abstract createUser(user: User): Promise<User>;
	abstract findAll(): Promise<User[]>;
	abstract findUserById(id: string): Promise<User | null>;
	abstract findUserByEmail(email: string): Promise<User | null>;	
	abstract updateUser(id: string, user: User): Promise<User>;
	abstract deleteUser(id: string): Promise<void>;
}