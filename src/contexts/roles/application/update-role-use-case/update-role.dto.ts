import { IsString, IsOptional, MaxLength } from 'class-validator';

export class UpdateRoleDto {
	@IsString({ message: 'El nombre debe ser una cadena de texto' })
	@IsOptional()
	@MaxLength(100, { message: 'El nombre no puede exceder los 100 caracteres' })
	name?: string;

	@IsString({ message: 'La descripción debe ser una cadena de texto' })
	@IsOptional()
	description?: string;
}
