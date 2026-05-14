import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './contexts/users/infrastructure/user.module';
import { RoleModule } from './contexts/roles/infrastructure/role.module';
import { UserEntity } from './contexts/users/infrastructure/database/entities/user.entity';
import { RoleEntity } from './contexts/roles/infrastructure/database/entities/role.entity';
import { APP_GUARD } from '@nestjs/core';
import { ClerkAuthGuard } from './contexts/shared/infrastructure/http/guards/clerk-auth.guard';
import { WebhookModule } from './contexts/webhooks/infrastructure/webhook.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        schema: configService.get<string>('DB_SCHEMA'),
        entities: [UserEntity, RoleEntity],
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    RoleModule,
    UserModule,
    WebhookModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ClerkAuthGuard,
    },
  ],
})
export class AppModule {}
