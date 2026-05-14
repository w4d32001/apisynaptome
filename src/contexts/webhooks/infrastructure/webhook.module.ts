import { Module } from '@nestjs/common';
import { ClerkWebhookController } from './http/clerk-webhook.controller';
import { UserModule } from '../../users/infrastructure/user.module';
import { CreateUserUseCase } from '../../users/application/create-user-use-case/create-user-use-case';
import { UpdateUserUseCase } from '../../users/application/update-user-use-case/update-user-use-case';
import { DeleteUserUseCase } from '../../users/application/delete-user-use-case/delete-user-use-case';

@Module({
	imports: [UserModule],
	controllers: [ClerkWebhookController],
	providers: [CreateUserUseCase, UpdateUserUseCase, DeleteUserUseCase],
})
export class WebhookModule {}
