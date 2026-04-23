import { BullModule } from '@nestjs/bull';
import { Module } from '@nestjs/common';
import { QUEUES } from '../common/queues';
import { AdminController } from './admin.controller';

@Module({
  imports: [BullModule.registerQueue({ name: QUEUES.INGESTION })],
  controllers: [AdminController],
})
export class AdminModule {}
