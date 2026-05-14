import { IsString, IsEmail, MinLength, MaxLength, IsOptional, IsUUID } from 'class-validator';

export class UpdateUserDto {
	@IsString({ message: 'El nombre debe ser una cadena de texto' })
	@IsOptional()
	@MaxLength(150, { message: 'El nombre no puede exceder los 150 caracteres' })
	name?: string;

	@IsEmail({}, { message: 'El correo electrónico debe ser válido' })
	@IsOptional()
	@MaxLength(150, { message: 'El correo electrónico no puede exceder los 150 caracteres' })
	email?: string;

	@IsUUID('all', { message: 'El ID del rol debe ser un UUID válido' })
	@IsOptional()
	role_id?: string;
}
