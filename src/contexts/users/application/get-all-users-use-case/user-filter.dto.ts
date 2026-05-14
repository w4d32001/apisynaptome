import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../shared/application/pagination.dto';

export class UserFilterDto extends PaginationDto {
	@IsOptional()
	@IsString()
	name?: string;

	@IsOptional()
	@IsString()
	email?: string;

	@IsOptional()
	@IsString()
	role_id?: string;
}
