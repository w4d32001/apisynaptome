import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from "typeorm";
import { RoleEntity } from "../../../../roles/infrastructure/database/entities/role.entity";

@Entity("users")
export class UserEntity {
	@PrimaryColumn({ type: "varchar", length: 150 })
	id: string;

	@Column({ type: "varchar", length: 150 })
	name: string;

	@Column({ type: "varchar", length: 150, unique: true })
	email: string;

	@Column({ type: "uuid", nullable: true })
	role_id: string;

	@ManyToOne(() => RoleEntity, role => role.users, { nullable: true, onDelete: 'SET NULL' })
	@JoinColumn({ name: "role_id" })
	role: RoleEntity;
}
