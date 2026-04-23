import { BullModule } from '@nestjs/bull';
import { Module } from '@nestjs/common';
import { AdminModule } from './admin/admin.module';
import { LoggerModule } from './logger/logger.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { QUEUES } from './common/queues';
import { IngestionModule } from './ingestion/ingestion.module';

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST ?? 'localhost',
        port: parseInt(process.env.REDIS_PORT ?? '6379'),
      },
    }),
    BullModule.registerQueue(
      { name: QUEUES.INGESTION },
      { name: QUEUES.EXTRACTION },
      { name: QUEUES.GEOCODE },
    ),
    LoggerModule,
    AdminModule,
    IngestionModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
