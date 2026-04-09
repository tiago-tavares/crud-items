import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './database/prisma.module.js';
import { ItemsModule } from './items/items.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [PrismaModule, ItemsModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
