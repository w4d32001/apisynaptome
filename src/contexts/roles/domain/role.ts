export interface PrimitiveRole {
	id?: string;
	name: string;
	description?: string;
}

export class Role {
	constructor(private readonly primitive: PrimitiveRole) {}

	static create(primitive: PrimitiveRole): Role {
		return new Role(primitive);
	}

	toValueObject(): PrimitiveRole {
		return this.primitive;
	}
}
