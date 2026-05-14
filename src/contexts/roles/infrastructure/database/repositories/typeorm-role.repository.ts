import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { RoleRepository } from "../../../domain/role.repository";
import { Role } from "../../../domain/role";
import { RoleEntity } from "../entities/role.entity";

@Injectable()
export class TypeOrmRoleRepository implements RoleRepository {
	constructor(
		@InjectRepository(RoleEntity)
		private readonly repository: Repository<RoleEntity>
	) {}

	private toDomain(entity: RoleEntity): Role {
		return Role.create({
			id: entity.id,
			name: entity.name,
			description: entity.description,
		});
	}

	private toEntity(role: Role): RoleEntity {
		const entity = new RoleEntity();
		const primitive = role.toValueObject();
		if (primitive.id) {
			entity.id = primitive.id;
		}
		entity.name = primitive.name;
		entity.description = primitive.description;
		return entity;
	}

	async createRole(role: Role): Promise<Role> {
		const entity = this.toEntity(role);
		const savedEntity = await this.repository.save(entity);
		return this.toDomain(savedEntity);
	}

	async findAll(): Promise<Role[]> {
		const entities = await this.repository.find();
		return entities.map(this.toDomain);
	}

	async findById(id: string): Promise<Role | null> {
		const entity = await this.repository.findOne({ where: { id } });
		if (!entity) return null;
		return this.toDomain(entity);
	}

	async updateRole(id: string, role: Role): Promise<Role> {
		const entity = this.toEntity(role);
		entity.id = id;
		const updatedEntity = await this.repository.save(entity);
		return this.toDomain(updatedEntity);
	}

	async deleteRole(id: string): Promise<void> {
		await this.repository.delete(id);
	}
}
