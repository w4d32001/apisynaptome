import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { UserEntity } from "../../../../users/infrastructure/database/entities/user.entity";

@Entity("roles")
export class RoleEntity {
	@PrimaryGeneratedColumn("uuid")
	id: string;

	@Column({ type: "varchar", length: 100, unique: true })
	name: string;

	@Column({ type: "text", nullable: true })
	description?: string;

	@OneToMany(() => UserEntity, user => user.role)
	users: UserEntity[];
}
