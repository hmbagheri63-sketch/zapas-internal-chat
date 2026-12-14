import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ChatModule } from './chat/chat.module';
import { MessagesModule } from './messages/messages.module';
import { GroupsModule } from './groups/groups.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST || 'localhost',
      port: parseInt(process.env.DATABASE_PORT) || 5432,
      username: process.env.DATABASE_USER || 'zapas_user',
      password: process.env.DATABASE_PASSWORD || 'zapas_pass_2026',
      database: process.env.DATABASE_NAME || 'zapas',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: process.env.NODE_ENV === 'development', // فقط در development
      logging: process.env.NODE_ENV === 'development',
    }),
    AuthModule,
    UsersModule,
    ChatModule,
    MessagesModule,
    GroupsModule,
  ],
})
export class AppModule {}
