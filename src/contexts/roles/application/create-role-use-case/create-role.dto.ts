import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class CreateRoleDto {
	@IsString({ message: 'El nombre debe ser una cadena de texto' })
	@IsNotEmpty({ message: 'El nombre es obligatorio' })
	@MaxLength(100, { message: 'El nombre no puede exceder los 100 caracteres' })
	name: string;

	@IsString({ message: 'La descripción debe ser una cadena de texto' })
	@IsOptional()
	description?: string;
}
