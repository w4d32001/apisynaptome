import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserRepository, UserFilter } from "../../../domain/user.repository";
import { User } from "../../../domain/user";
import { UserEntity } from "../entities/user.entity";
import { PaginatedResult } from "../../../../shared/domain/paginated-result";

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

	async findAll(filter?: UserFilter): Promise<PaginatedResult<User>> {
		const page = filter?.page || 1;
		const limit = filter?.limit || 10;
		const skip = (page - 1) * limit;

		const queryBuilder = this.repository.createQueryBuilder("user");

		if (filter?.name) {
			queryBuilder.andWhere("user.name ILIKE :name", { name: `%${filter.name}%` });
		}
		if (filter?.email) {
			queryBuilder.andWhere("user.email ILIKE :email", { email: `%${filter.email}%` });
		}
		if (filter?.role_id) {
			queryBuilder.andWhere("user.role_id = :role_id", { role_id: filter.role_id });
		}

		queryBuilder.skip(skip).take(limit);

		const [entities, total] = await queryBuilder.getManyAndCount();

		return {
			items: entities.map(entity => this.toDomain(entity)),
			total,
			page,
			limit,
			totalPages: Math.ceil(total / limit),
		};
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
