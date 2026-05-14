import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../shared/application/pagination.dto';

export class RoleFilterDto extends PaginationDto {
	@IsOptional()
	@IsString({ message: 'El filtro de nombre debe ser una cadena de texto' })
	name?: string;
}
