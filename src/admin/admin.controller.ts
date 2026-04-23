import { InjectQueue } from '@nestjs/bull';
import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Queue } from 'bull';
import * as crypto from 'crypto';
import * as fs from 'fs/promises';
import * as path from 'path';
import { isIngestedFormat } from '../common/guards/ingestedFormat.guard';
import { QUEUES } from '../common/queues';
import { LoggerService } from '../logger/logger.service';

const BOOKS_RAW_DIR = path.resolve(process.cwd(), 'books/raw');

@Controller('admin')
export class AdminController {
  constructor(
    @InjectQueue(QUEUES.INGESTION) private readonly ingestionQueue: Queue,
    private readonly logger: LoggerService,
  ) {
    this.logger.setContext(AdminController.name);
  }

  @Post('books')
  @UseInterceptors(FileInterceptor('file'))
  async uploadBook(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file uploaded');

    const ext = file.originalname.split('.').pop()?.toLowerCase();
    if (!isIngestedFormat(ext)) {
      throw new BadRequestException('Only PDF and TXT files are supported');
    }

    await fs.mkdir(BOOKS_RAW_DIR, { recursive: true });

    const filename = `${crypto.randomUUID()}.${ext}`;
    const filepath = path.join(BOOKS_RAW_DIR, filename);
    await fs.writeFile(filepath, file.buffer);

    await this.ingestionQueue.add(QUEUES.INGESTION, {
      filepath,
      originalName: file.originalname,
      format: ext,
    });

    return { accepted: true, filepath };
  }
}
