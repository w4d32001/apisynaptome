import { IsString, IsEmail, IsNotEmpty, MinLength, MaxLength, IsOptional, IsUUID } from 'class-validator';

export class CreateUserDto {
	@IsString({ message: 'El ID de Clerk debe ser una cadena de texto' })
	@IsNotEmpty({ message: 'El ID es obligatorio' })
	id: string;

	@IsString({ message: 'El nombre debe ser una cadena de texto' })
	@IsNotEmpty({ message: 'El nombre es obligatorio' })
	@MaxLength(150, { message: 'El nombre no puede exceder los 150 caracteres' })
	name: string;

	@IsEmail({}, { message: 'El correo electrónico debe ser válido' })
	@IsNotEmpty({ message: 'El correo electrónico es obligatorio' })
	@MaxLength(150, { message: 'El correo electrónico no puede exceder los 150 caracteres' })
	email: string;

	@IsUUID('all', { message: 'El ID del rol debe ser un UUID válido' })
	@IsOptional()
	role_id?: string;
}
