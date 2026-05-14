import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../shared/application/pagination.dto';

export class RoleFilterDto extends PaginationDto {
	@IsOptional()
	@IsString()
	name?: string;
}
