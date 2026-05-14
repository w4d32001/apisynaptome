import { Injectable } from "@nestjs/common";
import { PrimitiveUser } from "../../domain/user";
import { UserRepository } from "../../domain/user.repository";
import { UserFilterDto } from "./user-filter.dto";
import { PaginatedResult } from "../../../shared/domain/paginated-result";

@Injectable()
export class GetAllUsersUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(filter?: UserFilterDto): Promise<PaginatedResult<PrimitiveUser>> {
		const result = await this.userRepository.findAll(filter);
		return {
			...result,
			items: result.items.map(user => user.toValueObject()),
		};
	}
}
