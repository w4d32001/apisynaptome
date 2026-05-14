import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { RoleEntity } from "../../../../roles/infrastructure/database/entities/role.entity";

@Entity("users")
export class UserEntity {
	@PrimaryGeneratedColumn("uuid")
	id: string;

	@Column({ type: "varchar", length: 150 })
	name: string;

	@Column({ type: "varchar", length: 150, unique: true })
	email: string;

	@Column({ type: "varchar", length: 255 })
	password: string;

	@Column({ type: "uuid", nullable: true })
	role_id: string;

	@ManyToOne(() => RoleEntity, role => role.users, { nullable: true, onDelete: 'SET NULL' })
	@JoinColumn({ name: "role_id" })
	role: RoleEntity;
}
