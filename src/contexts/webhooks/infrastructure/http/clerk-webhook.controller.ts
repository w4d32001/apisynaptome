import {
	Controller,
	Post,
	Headers,
	Req,
	BadRequestException,
	InternalServerErrorException,
	Logger,
} from '@nestjs/common';
import { Webhook } from 'svix';
import type { Request } from 'express';
import { CreateUserUseCase } from '../../../users/application/create-user-use-case/create-user-use-case';
import { UpdateUserUseCase } from '../../../users/application/update-user-use-case/update-user-use-case';
import { DeleteUserUseCase } from '../../../users/application/delete-user-use-case/delete-user-use-case';
import { Public } from '../../../shared/infrastructure/http/decorators/public.decorator';

interface ClerkEmailAddress {
	email_address: string;
	id: string;
}

interface ClerkUserPayload {
	id: string;
	first_name: string | null;
	last_name: string | null;
	email_addresses: ClerkEmailAddress[];
	primary_email_address_id: string;
}

@Controller('webhooks')
export class ClerkWebhookController {
	private readonly logger = new Logger(ClerkWebhookController.name);

	constructor(
		private readonly createUserUseCase: CreateUserUseCase,
		private readonly updateUserUseCase: UpdateUserUseCase,
		private readonly deleteUserUseCase: DeleteUserUseCase,
	) {}

	@Public()
	@Post('clerk')
	async handleClerkWebhook(
		@Headers('svix-id') svixId: string,
		@Headers('svix-timestamp') svixTimestamp: string,
		@Headers('svix-signature') svixSignature: string,
		@Req() req: Request,
	) {
		const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

		if (!webhookSecret) {
			this.logger.error('CLERK_WEBHOOK_SECRET no está configurado');
			throw new InternalServerErrorException('Webhook secret no configurado');
		}

		if (!svixId || !svixTimestamp || !svixSignature) {
			throw new BadRequestException('Faltan cabeceras de Svix');
		}

		const rawBody: Buffer = (req as any).rawBody;
		if (!rawBody) {
			throw new BadRequestException('No se pudo obtener el body crudo');
		}

		const wh = new Webhook(webhookSecret);

		let event: { type: string; data: ClerkUserPayload };
		try {
			event = wh.verify(rawBody.toString('utf8'), {
				'svix-id': svixId,
				'svix-timestamp': svixTimestamp,
				'svix-signature': svixSignature,
			}) as { type: string; data: ClerkUserPayload };
		} catch (err) {
			this.logger.warn('Firma de webhook inválida', err);
			throw new BadRequestException('Firma de webhook inválida');
		}

		const { type, data } = event;
		this.logger.log(`Evento Clerk recibido: ${type}`);

		switch (type) {
			case 'user.created':
				await this.handleUserCreated(data);
				break;
			case 'user.updated':
				await this.handleUserUpdated(data);
				break;
			case 'user.deleted':
				await this.handleUserDeleted(data);
				break;
			default:
				this.logger.log(`Evento no manejado: ${type}`);
		}

		return { received: true };
	}

	private getPrimaryEmail(data: ClerkUserPayload): string {
		const primary = data.email_addresses.find(
			(e) => e.id === data.primary_email_address_id,
		);
		return primary?.email_address ?? data.email_addresses[0]?.email_address ?? '';
	}

	private getFullName(data: ClerkUserPayload): string {
		const parts = [data.first_name, data.last_name].filter(Boolean);
		return parts.join(' ') || 'Usuario';
	}

	private async handleUserCreated(data: ClerkUserPayload): Promise<void> {
		const email = this.getPrimaryEmail(data);
		const name = this.getFullName(data);

		this.logger.log(`Creando usuario: ${email} (${data.id})`);
		await this.createUserUseCase.execute({ id: data.id, name, email });
	}

	private async handleUserUpdated(data: ClerkUserPayload): Promise<void> {
		const email = this.getPrimaryEmail(data);
		const name = this.getFullName(data);

		this.logger.log(`Actualizando usuario: ${data.id}`);
		await this.updateUserUseCase.execute(data.id, { name, email });
	}

	private async handleUserDeleted(data: ClerkUserPayload): Promise<void> {
		this.logger.log(`Eliminando usuario: ${data.id}`);
		await this.deleteUserUseCase.execute(data.id);
	}
}
