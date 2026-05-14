import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserRepository } from "../../../domain/user.repository";
import { User } from "../../../domain/user";
import { UserEntity } from "../entities/user.entity";

@Injectable()
export class TypeOrmUserRepository implements UserRepository {
	constructor(
		@InjectRepository(UserEntity)
		private readonly repository: Repository<UserEntity>
	) {}

	private toDomain(entity: UserEntity): User {
		return User.create({
			id: entity.id,
			name: entity.name,
			email: entity.email,
			password: entity.password,
			role_id: entity.role_id,
		});
	}

	private toEntity(user: User): UserEntity {
		const entity = new UserEntity();
		const primitive = user.toValueObject();
		if (primitive.id) {
			entity.id = primitive.id;
		}
		entity.name = primitive.name;
		entity.email = primitive.email;
		entity.password = primitive.password;
		if (primitive.role_id !== undefined) {
			entity.role_id = primitive.role_id;
		}
		return entity;
	}

	async createUser(user: User): Promise<User> {
		const entity = this.toEntity(user);
		const savedEntity = await this.repository.save(entity);
		return this.toDomain(savedEntity);
	}

	async findAll(): Promise<User[]> {
		const entities = await this.repository.find();
		return entities.map(this.toDomain);
	}

	async findUserById(id: string): Promise<User | null> {
		const entity = await this.repository.findOne({ where: { id } });
		if (!entity) return null;
		return this.toDomain(entity);
	}

	async findUserByEmail(email: string): Promise<User | null> {
		const entity = await this.repository.findOne({ where: { email } });
		if (!entity) return null;
		return this.toDomain(entity);
	}

	async updateUser(id: string, user: User): Promise<User> {
		const entity = this.toEntity(user);
		entity.id = id;
		const updatedEntity = await this.repository.save(entity);
		return this.toDomain(updatedEntity);
	}

	async deleteUser(id: string): Promise<void> {
		await this.repository.delete(id);
	}
}
