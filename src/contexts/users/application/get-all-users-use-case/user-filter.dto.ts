import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../shared/application/pagination.dto';

export class UserFilterDto extends PaginationDto {
	@IsOptional()
	@IsString({ message: 'El filtro de nombre debe ser una cadena de texto' })
	name?: string;

	@IsOptional()
	@IsString({ message: 'El filtro de correo debe ser una cadena de texto' })
	email?: string;

	@IsOptional()
	@IsString({ message: 'El filtro de ID del rol debe ser una cadena de texto' })
	role_id?: string;
}
