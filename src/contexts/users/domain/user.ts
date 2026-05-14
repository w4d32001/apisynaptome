import { PrimitiveRole } from "../../roles/domain/role";

export interface PrimitiveUser {
	id?: string;
	name: string;
	email: string;
	password: string;
	role_id?: string;
}

export class User {
	constructor(private readonly primitive: PrimitiveUser) {}

	static create(primitive: PrimitiveUser): User {
		return new User(primitive);
	}

	toValueObject(): PrimitiveUser {
		return this.primitive;
	}
}